from sqlalchemy import Column, Integer, String, ForeignKey, Numeric, Date, DateTime
from sqlalchemy.sql import func

from app.database import Base


class Invoice(Base):

    __tablename__ = "invoices"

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

    invoice_number = Column(String(50), unique=True, nullable=False)

    rent_amount = Column(Numeric(12, 2), nullable=False)

    utility_amount = Column(Numeric(12, 2), default=0)

    total_amount = Column(Numeric(12, 2), nullable=False)

    amount_paid = Column(Numeric(12, 2), default=0)

    balance = Column(Numeric(12, 2), nullable=False)

    due_date = Column(Date, nullable=False)

    status = Column(String(30), default="unpaid")

    created_at = Column(DateTime(timezone=True), server_default=func.now())