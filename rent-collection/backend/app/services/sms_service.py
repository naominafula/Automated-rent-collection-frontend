import httpx
from app.core.config import settings

async def send_sms(to: str, message: str):
    """Optional Africa's Talking SMS helper. Configure credentials before use."""
    if not settings.AFRICASTALKING_API_KEY:
        raise RuntimeError("Africa's Talking API key is not configured")
    url = "https://api.africastalking.com/version1/messaging"
    headers = {
        "apiKey": settings.AFRICASTALKING_API_KEY,
        "Accept": "application/json",
        "Content-Type": "application/x-www-form-urlencoded",
    }
    data = {"username": settings.AFRICASTALKING_USERNAME, "to": to, "message": message}
    async with httpx.AsyncClient(timeout=20) as client:
        response = await client.post(url, headers=headers, data=data)
        response.raise_for_status()
        return response.json()
