"""Daraja integration placeholder.

Do not send live transactions from this starter. Add OAuth token retrieval,
C2B register URL, and callback verification using current Safaricom documentation
and credentials for each landlord's Paybill/Till.
"""
from app.core.config import settings

def daraja_configuration_status():
    return {
        "environment": settings.DARAJA_ENV,
        "configured": bool(settings.DARAJA_CONSUMER_KEY and settings.DARAJA_CONSUMER_SECRET),
        "note": "C2B registration and live callback security still need implementation and sandbox testing."
    }
