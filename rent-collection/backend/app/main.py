import os

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import inspect, text
from app.core.config import settings
from app.database import Base, engine
from app import models  # noqa: F401 - imports model classes so metadata is registered
from app.routers import auth, properties, houses, tenants, invoices, payments, mpesa, utilities

app = FastAPI(
    title=settings.APP_NAME,
    description="Multi-landlord rent and utility collection API",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        origin.strip().rstrip("/")
        for origin in os.getenv("FRONTEND_ORIGINS", "").split(",")
        if origin.strip()
    ],
    allow_origin_regex=r"https?://(localhost|127\.0\.0\.1)(:\d+)?",
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Development convenience only. Use Alembic migrations in production.
Base.metadata.create_all(bind=engine)

# Add newly introduced optional house metadata to existing development databases.
if "floor" not in {column["name"] for column in inspect(engine).get_columns("houses") }:
    with engine.begin() as connection:
        connection.execute(
            text("ALTER TABLE houses ADD COLUMN floor VARCHAR(40) NOT NULL DEFAULT 'Not specified'")
        )

app.include_router(auth.router, prefix="/api/auth", tags=["Authentication"])
app.include_router(properties.router, prefix="/api/properties", tags=["Properties"])
app.include_router(houses.router, prefix="/api/houses", tags=["Houses"])
app.include_router(tenants.router, prefix="/api/tenants", tags=["Tenants"])
app.include_router(invoices.router, prefix="/api/invoices", tags=["Invoices"])
app.include_router(payments.router, prefix="/api/payments", tags=["Payments"])
app.include_router(utilities.router, prefix="/api/utilities", tags=["Utilities"])
app.include_router(mpesa.router, prefix="/api/mpesa", tags=["M-Pesa C2B"])

@app.get("/")
def home():
    return {"message": "Rent & Utility Collection API is running"}

@app.get("/health")
def health():
    try:
        with engine.connect() as connection:
            connection.exec_driver_sql("SELECT 1")
        return {"status": "healthy", "database": "connected"}
    except Exception:
        return {"status": "unhealthy", "database": "disconnected"}
