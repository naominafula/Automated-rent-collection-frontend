from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.core.dependencies import get_current_landlord
from app.models.tenant import Tenant
from app.models.utility import Utility
from app.schemas.utility import UtilityCreate, UtilityPublic

router = APIRouter()

@router.post("/", response_model=UtilityPublic, status_code=201)
def create_utility(data: UtilityCreate, db: Session = Depends(get_db), landlord=Depends(get_current_landlord)):
    tenant = db.query(Tenant).filter(Tenant.id == data.tenant_id, Tenant.landlord_id == landlord.id).first()
    if not tenant: raise HTTPException(404, "Tenant not found")
    item = Utility(**data.model_dump(), landlord_id=landlord.id)
    db.add(item); db.commit(); db.refresh(item)
    return item

@router.get("/", response_model=list[UtilityPublic])
def list_utilities(db: Session = Depends(get_db), landlord=Depends(get_current_landlord)):
    return db.query(Utility).filter(Utility.landlord_id == landlord.id).order_by(Utility.id.desc()).all()
