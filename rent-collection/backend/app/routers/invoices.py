from decimal import Decimal
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.core.dependencies import get_current_landlord
from app.models.invoice import Invoice
from app.models.tenant import Tenant
from app.schemas.invoice import InvoiceCreate, InvoicePublic

router = APIRouter()

@router.post("/", response_model=InvoicePublic, status_code=201)
def create_invoice(data: InvoiceCreate, db: Session = Depends(get_db), landlord=Depends(get_current_landlord)):
    tenant = db.query(Tenant).filter(Tenant.id == data.tenant_id, Tenant.landlord_id == landlord.id, Tenant.is_active.is_(True)).first()
    if not tenant: raise HTTPException(404, "Active tenant not found")
    if db.query(Invoice).filter(Invoice.invoice_number == data.invoice_number).first():
        raise HTTPException(409, "Invoice number already exists")
    total = data.rent_amount + data.utility_amount
    item = Invoice(**data.model_dump(), landlord_id=landlord.id, total_amount=total, amount_paid=Decimal("0"), balance=total)
    db.add(item); db.commit(); db.refresh(item)
    return item

@router.get("/", response_model=list[InvoicePublic])
def list_invoices(db: Session = Depends(get_db), landlord=Depends(get_current_landlord)):
    return db.query(Invoice).filter(Invoice.landlord_id == landlord.id).order_by(Invoice.id.desc()).all()
