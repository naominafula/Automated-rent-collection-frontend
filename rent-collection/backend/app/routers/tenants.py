from fastapi import APIRouter, Depends, HTTPException, Response, status
from sqlalchemy.orm import Session
from app.database import get_db
from app.core.dependencies import get_current_landlord
from app.models.house import House
from app.models.invoice import Invoice
from app.models.payment import Payment
from app.models.tenant import Tenant
from app.models.utility import Utility
from app.schemas.tenant import TenantCreate, TenantPublic

router = APIRouter()

@router.post("/", response_model=TenantPublic, status_code=201)
def create_tenant(data: TenantCreate, db: Session = Depends(get_db), landlord=Depends(get_current_landlord)):
    house = db.query(House).filter(House.id == data.house_id, House.landlord_id == landlord.id).first()
    if not house: raise HTTPException(404, "House not found")
    if house.is_occupied: raise HTTPException(409, "House is already occupied")
    item = Tenant(**data.model_dump(), landlord_id=landlord.id)
    house.is_occupied = True
    db.add(item); db.commit(); db.refresh(item)
    return item

@router.get("/", response_model=list[TenantPublic])
def list_tenants(db: Session = Depends(get_db), landlord=Depends(get_current_landlord)):
    return db.query(Tenant).filter(Tenant.landlord_id == landlord.id).all()

@router.patch("/{tenant_id}/deactivate", response_model=TenantPublic)
def deactivate_tenant(tenant_id: int, db: Session = Depends(get_db), landlord=Depends(get_current_landlord)):
    item = db.query(Tenant).filter(Tenant.id == tenant_id, Tenant.landlord_id == landlord.id).first()
    if not item: raise HTTPException(404, "Tenant not found")
    item.is_active = False
    house = db.query(House).filter(House.id == item.house_id, House.landlord_id == landlord.id).first()
    if house: house.is_occupied = False
    db.commit(); db.refresh(item)
    return item

@router.delete("/{tenant_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_tenant(tenant_id: int, db: Session = Depends(get_db), landlord=Depends(get_current_landlord)):
    item = db.query(Tenant).filter(Tenant.id == tenant_id, Tenant.landlord_id == landlord.id).first()
    if not item:
        raise HTTPException(404, "Tenant not found")

    has_history = any((
        db.query(Payment.id).filter(Payment.tenant_id == tenant_id).first(),
        db.query(Invoice.id).filter(Invoice.tenant_id == tenant_id).first(),
        db.query(Utility.id).filter(Utility.tenant_id == tenant_id).first(),
    ))
    if has_history:
        raise HTTPException(
            status_code=409,
            detail="This tenant has payment, invoice, or utility history and cannot be permanently deleted. Mark the tenant as vacated to keep those records.",
        )

    house = db.query(House).filter(House.id == item.house_id, House.landlord_id == landlord.id).first()
    if house:
        house.is_occupied = False
    db.delete(item)
    db.commit()
    return Response(status_code=status.HTTP_204_NO_CONTENT)
