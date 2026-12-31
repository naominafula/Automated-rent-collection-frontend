from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.core.dependencies import get_current_landlord
from app.models.house import House
from app.models.property import Property
from app.schemas.house import HouseCreate, HouseFloorUpdate, HousePublic

router = APIRouter()

@router.post("/", response_model=HousePublic, status_code=201)
def create_house(data: HouseCreate, db: Session = Depends(get_db), landlord=Depends(get_current_landlord)):
    prop = db.query(Property).filter(Property.id == data.property_id, Property.landlord_id == landlord.id).first()
    if not prop: raise HTTPException(404, "Property not found")
    item = House(**data.model_dump(), landlord_id=landlord.id)
    db.add(item); db.commit(); db.refresh(item)
    return item

@router.get("/", response_model=list[HousePublic])
def list_houses(db: Session = Depends(get_db), landlord=Depends(get_current_landlord)):
    return db.query(House).filter(House.landlord_id == landlord.id).all()

@router.patch("/{house_id}/floor", response_model=HousePublic)
def update_house_floor(house_id: int, data: HouseFloorUpdate, db: Session = Depends(get_db), landlord=Depends(get_current_landlord)):
    item = db.query(House).filter(House.id == house_id, House.landlord_id == landlord.id).first()
    if not item:
        raise HTTPException(404, "House not found")
    item.floor = data.floor.strip()
    db.commit()
    db.refresh(item)
    return item
