from decimal import Decimal
from pydantic import BaseModel, Field

class UtilityCreate(BaseModel):
    tenant_id: int
    utility_type: str = Field(min_length=2, max_length=50)
    description: str | None = None
    amount: Decimal = Field(ge=0)
    previous_meter_reading: Decimal | None = None
    current_meter_reading: Decimal | None = None
    billing_month: str = Field(min_length=6, max_length=20)

class UtilityPublic(UtilityCreate):
    id: int
    class Config:
        from_attributes = True
