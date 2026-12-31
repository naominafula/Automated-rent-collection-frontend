from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.landlord import Landlord
from app.schemas.auth import LandlordRegister, LandlordPublic, Token
from app.core.security import hash_password, verify_password, create_access_token
from app.core.dependencies import get_current_landlord

router = APIRouter()

@router.post("/register", response_model=LandlordPublic, status_code=201)
def register(data: LandlordRegister, db: Session = Depends(get_db)):
    email = data.email.lower()
    if db.query(Landlord).filter(Landlord.email == email).first():
        raise HTTPException(status_code=409, detail="Email is already registered")
    landlord = Landlord(
        full_name=data.full_name,
        email=email,
        phone_number=data.phone_number,
        hashed_password=hash_password(data.password),
    )
    db.add(landlord)
    db.commit()
    db.refresh(landlord)
    return landlord

@router.post("/login", response_model=Token)
def login(form: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    landlord = db.query(Landlord).filter(Landlord.email == form.username.lower()).first()
    if not landlord or not verify_password(form.password, landlord.hashed_password):
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Incorrect email or password")
    if not landlord.is_active:
        raise HTTPException(status_code=403, detail="Account is inactive")
    return {"access_token": create_access_token(str(landlord.id)), "token_type": "bearer"}

@router.get("/me", response_model=LandlordPublic)
def me(current=Depends(get_current_landlord)):
    return current
