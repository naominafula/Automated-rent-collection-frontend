from datetime import date
from decimal import Decimal
from pydantic import BaseModel, Field

class InvoiceCreate(BaseModel):
    tenant_id: int
    invoice_number: str = Field(min_length=3, max_length=60)
    rent_amount: Decimal = Field(ge=0)
    utility_amount: Decimal = Field(default=Decimal("0"), ge=0)
    due_date: date

class InvoicePublic(BaseModel):
    id: int
    tenant_id: int
    invoice_number: str
    rent_amount: Decimal
    utility_amount: Decimal
    total_amount: Decimal
    amount_paid: Decimal
    balance: Decimal
    due_date: date
    status: str
    class Config:
        from_attributes = True
