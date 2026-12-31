from datetime import datetime
from decimal import Decimal
from pydantic import BaseModel, Field

class PaymentCreate(BaseModel):
    tenant_id: int
    invoice_id: int | None = None
    amount: Decimal = Field(gt=0)
    payment_method: str = "manual"
    phone_number: str | None = None

class PaymentPublic(BaseModel):
    id: int
    tenant_id: int
    invoice_id: int | None
    amount: Decimal
    payment_method: str
    mpesa_receipt: str | None
    phone_number: str | None
    transaction_date: datetime
    status: str
    class Config:
        from_attributes = True
