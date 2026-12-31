from decimal import Decimal, InvalidOperation
from fastapi import APIRouter, Depends, HTTPException, Request
from sqlalchemy.orm import Session
from app.database import get_db
from app.models.house import House
from app.models.landlord import Landlord
from app.models.tenant import Tenant
from app.models.payment import Payment
from app.routers.payments import apply_payment

router = APIRouter()

# Development callback shape. Production must use per-landlord callback credentials,
# HTTPS, current Daraja schema verification and request authenticity controls.

@router.post("/c2b/{landlord_id}/validation")
async def c2b_validation(landlord_id: int, request: Request, db: Session = Depends(get_db)):
    payload = await request.json()
    account = str(payload.get("BillRefNumber", "")).strip().upper()
    house = db.query(House).filter(House.landlord_id == landlord_id,
                                   House.house_number == account).first()
    landlord = db.query(Landlord).filter(Landlord.id == landlord_id, Landlord.is_active.is_(True)).first()
    if not landlord or not house:
        return {"ResultCode": "C2B00012", "ResultDesc": "Invalid account number"}
    return {"ResultCode": "0", "ResultDesc": "Accepted"}

@router.post("/c2b/{landlord_id}/confirmation")
async def c2b_confirmation(landlord_id: int, request: Request, db: Session = Depends(get_db)):
    payload = await request.json()
    receipt = str(payload.get("TransID", "")).strip()
    account = str(payload.get("BillRefNumber", "")).strip().upper()
    phone = str(payload.get("MSISDN", "")).strip()
    try:
        amount = Decimal(str(payload.get("TransAmount", "0")))
    except InvalidOperation:
        raise HTTPException(400, "Invalid transaction amount")
    if not receipt or amount <= 0:
        raise HTTPException(400, "Missing receipt or invalid amount")
    if db.query(Payment).filter(Payment.mpesa_receipt == receipt).first():
        return {"ResultCode": "0", "ResultDesc": "Duplicate transaction already recorded"}

    house = db.query(House).filter(House.landlord_id == landlord_id,
                                   House.house_number == account).first()
    if not house:
        # In production, persist unmatched payments for reconciliation rather than discard.
        return {"ResultCode": "0", "ResultDesc": "Payment received; account requires reconciliation"}

    tenant = db.query(Tenant).filter(Tenant.landlord_id == landlord_id,
                                     Tenant.house_id == house.id,
                                     Tenant.is_active.is_(True)).first()
    if not tenant:
        return {"ResultCode": "0", "ResultDesc": "Payment received; no active tenant to allocate"}
    apply_payment(db, landlord_id, tenant.id, amount, None, "mpesa", receipt, phone)
    return {"ResultCode": "0", "ResultDesc": "Accepted"}
