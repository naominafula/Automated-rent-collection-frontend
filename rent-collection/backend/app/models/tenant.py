from sqlalchemy import Column, Integer, String, ForeignKey, Boolean, DateTime
from sqlalchemy.sql import func

from app.database import Base


class Tenant(Base):

    __tablename__ = "tenants"

    id = Column(Integer, primary_key=True, index=True)

    landlord_id = Column(
        Integer,
        ForeignKey("landlords.id"),
        nullable=False,
        index=True
    )

    house_id = Column(
        Integer,
        ForeignKey("houses.id"),
        nullable=False
    )

    full_name = Column(String(150), nullable=False)

    phone_number = Column(String(20), nullable=False)

    email = Column(String(150), nullable=True)

    is_active = Column(Boolean, default=True)

    created_at = Column(DateTime(timezone=True), server_default=func.now())