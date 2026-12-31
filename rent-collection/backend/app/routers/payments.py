from decimal import Decimal
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.database import get_db
from app.core.dependencies import get_current_landlord
from app.models.invoice import Invoice
from app.models.payment import Payment
from app.models.tenant import Tenant
from app.schemas.payment import PaymentCreate, PaymentPublic

router = APIRouter()

def apply_payment(db: Session, landlord_id: int, tenant_id: int, amount: Decimal, invoice_id=None,
                  payment_method="manual", receipt=None, phone_number=None):
    tenant = db.query(Tenant).filter(Tenant.id == tenant_id, Tenant.landlord_id == landlord_id).first()
    if not tenant: raise HTTPException(404, "Tenant not found")
    invoice = None
    if invoice_id is not None:
        invoice = db.query(Invoice).filter(Invoice.id == invoice_id, Invoice.landlord_id == landlord_id,
                                           Invoice.tenant_id == tenant_id).with_for_update().first()
        if not invoice: raise HTTPException(404, "Invoice not found for this tenant")
    payment = Payment(landlord_id=landlord_id, tenant_id=tenant_id, invoice_id=invoice_id,
                      amount=amount, payment_method=payment_method, mpesa_receipt=receipt,
                      phone_number=phone_number, status="completed")
    db.add(payment)
    if invoice:
        invoice.amount_paid = (invoice.amount_paid or Decimal("0")) + amount
        invoice.balance = max(Decimal("0"), invoice.total_amount - invoice.amount_paid)
        invoice.status = "paid" if invoice.balance == 0 else "partially_paid"
    db.commit(); db.refresh(payment)
    return payment

@router.post("/", response_model=PaymentPublic, status_code=201)
def create_payment(data: PaymentCreate, db: Session = Depends(get_db), landlord=Depends(get_current_landlord)):
    return apply_payment(db, landlord.id, data.tenant_id, data.amount, data.invoice_id, data.payment_method, None, data.phone_number)

@router.get("/", response_model=list[PaymentPublic])
def list_payments(db: Session = Depends(get_db), landlord=Depends(get_current_landlord)):
    return db.query(Payment).filter(Payment.landlord_id == landlord.id).order_by(Payment.id.desc()).all()
