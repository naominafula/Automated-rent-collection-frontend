from jose import JWTError, jwt
from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy.orm import Session
from app.core.config import settings
from app.database import get_db
from app.models.landlord import Landlord

oauth2_scheme = OAuth2PasswordBearer(tokenUrl="/api/auth/login")

def get_current_landlord(token: str = Depends(oauth2_scheme), db: Session = Depends(get_db)):
    credentials_error = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    try:
        payload = jwt.decode(token, settings.SECRET_KEY, algorithms=["HS256"])
        subject = payload.get("sub")
        if not subject:
            raise credentials_error
        landlord_id = int(subject)
    except (JWTError, ValueError, TypeError):
        raise credentials_error

    landlord = db.query(Landlord).filter(Landlord.id == landlord_id, Landlord.is_active.is_(True)).first()
    if landlord is None:
        raise credentials_error
    return landlord
