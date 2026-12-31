from sqlalchemy import Column, Integer, String, ForeignKey, Numeric, DateTime
from sqlalchemy.sql import func

from app.database import Base


class Utility(Base):

    __tablename__ = "utilities"

    id = Column(Integer, primary_key=True, index=True)

    landlord_id = Column(
        Integer,
        ForeignKey("landlords.id"),
        nullable=False,
        index=True
    )

    tenant_id = Column(
        Integer,
        ForeignKey("tenants.id"),
        nullable=False
    )

    utility_type = Column(String(50), nullable=False)

    description = Column(String(250), nullable=True)

    amount = Column(Numeric(12, 2), nullable=False)

    previous_meter_reading = Column(Numeric(12, 2), nullable=True)

    current_meter_reading = Column(Numeric(12, 2), nullable=True)

    billing_month = Column(String(20), nullable=False)

    created_at = Column(DateTime(timezone=True), server_default=func.now())