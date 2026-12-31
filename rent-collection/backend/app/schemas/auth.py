from pydantic import BaseModel, EmailStr, Field

class LandlordRegister(BaseModel):
    full_name: str = Field(min_length=2, max_length=150)
    email: EmailStr
    phone_number: str = Field(min_length=7, max_length=20)
    password: str = Field(min_length=8, max_length=72)

class LandlordPublic(BaseModel):
    id: int
    full_name: str
    email: EmailStr
    phone_number: str
    is_active: bool
    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"
