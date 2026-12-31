from decimal import Decimal
from pydantic import BaseModel, Field

class HouseCreate(BaseModel):
    property_id: int
    house_number: str = Field(min_length=1, max_length=30)
    floor: str = Field(default="Not specified", min_length=1, max_length=40)
    monthly_rent: Decimal = Field(gt=0)

class HousePublic(HouseCreate):
    id: int
    is_occupied: bool
    class Config:
        from_attributes = True

class HouseFloorUpdate(BaseModel):
    floor: str = Field(min_length=1, max_length=40)
