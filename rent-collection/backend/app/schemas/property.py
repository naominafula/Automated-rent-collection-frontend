from pydantic import BaseModel, Field

class PropertyCreate(BaseModel):
    property_name: str = Field(min_length=2, max_length=150)
    location: str = Field(min_length=2, max_length=200)
    description: str | None = None

class PropertyPublic(PropertyCreate):
    id: int
    class Config:
        from_attributes = True
