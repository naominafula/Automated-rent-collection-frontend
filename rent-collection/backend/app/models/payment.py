from sqlalchemy import Column, Integer, String, ForeignKey, Numeric, DateTime
from sqlalchemy.sql import func

from app.database import Base


class Payment(Base):

    __tablename__ = "payments"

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

    invoice_id = Column(
        Integer,
        ForeignKey("invoices.id"),
        nullable=True
    )

    amount = Column(Numeric(12, 2), nullable=False)

    payment_method = Column(String(30), default="mpesa")

    mpesa_receipt = Column(String(50), unique=True, nullable=True)

    phone_number = Column(String(20), nullable=True)

    transaction_date = Column(DateTime(timezone=True), server_default=func.now())

    status = Column(String(30), default="completed")