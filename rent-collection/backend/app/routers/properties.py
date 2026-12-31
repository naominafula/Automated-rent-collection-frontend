from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.core.dependencies import get_current_landlord
from app.models.property import Property
from app.schemas.property import PropertyCreate, PropertyPublic

router = APIRouter()

@router.post("/", response_model=PropertyPublic, status_code=201)
def create_property(data: PropertyCreate, db: Session = Depends(get_db), landlord=Depends(get_current_landlord)):
    item = Property(**data.model_dump(), landlord_id=landlord.id)
    db.add(item); db.commit(); db.refresh(item)
    return item

@router.get("/", response_model=list[PropertyPublic])
def list_properties(db: Session = Depends(get_db), landlord=Depends(get_current_landlord)):
    return db.query(Property).filter(Property.landlord_id == landlord.id).all()

@router.get("/{property_id}", response_model=PropertyPublic)
def get_property(property_id: int, db: Session = Depends(get_db), landlord=Depends(get_current_landlord)):
    item = db.query(Property).filter(Property.id == property_id, Property.landlord_id == landlord.id).first()
    if not item: raise HTTPException(404, "Property not found")
    return item

@router.delete("/{property_id}", status_code=204)
def delete_property(property_id: int, db: Session = Depends(get_db), landlord=Depends(get_current_landlord)):
    item = db.query(Property).filter(Property.id == property_id, Property.landlord_id == landlord.id).first()
    if not item: raise HTTPException(404, "Property not found")
    db.delete(item); db.commit()
