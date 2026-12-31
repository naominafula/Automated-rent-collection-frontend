from sqlalchemy import Column, Integer, String, ForeignKey, Numeric, Boolean

from app.database import Base


class House(Base):

    __tablename__ = "houses"

    id = Column(Integer, primary_key=True, index=True)

    landlord_id = Column(
        Integer,
        ForeignKey("landlords.id"),
        nullable=False,
        index=True
    )

    property_id = Column(
        Integer,
        ForeignKey("properties.id"),
        nullable=False
    )

    house_number = Column(String(30), nullable=False)

    floor = Column(String(40), nullable=False, default="Not specified")

    monthly_rent = Column(Numeric(12, 2), nullable=False)

    is_occupied = Column(Boolean, default=False)