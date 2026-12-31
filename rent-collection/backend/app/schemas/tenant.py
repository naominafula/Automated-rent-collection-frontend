from pydantic import BaseModel, EmailStr, Field

class TenantCreate(BaseModel):
    house_id: int
    full_name: str = Field(min_length=2, max_length=150)
    phone_number: str = Field(min_length=7, max_length=20)
    email: EmailStr | None = None

class TenantPublic(TenantCreate):
    id: int
    is_active: bool
    class Config:
        from_attributes = True
