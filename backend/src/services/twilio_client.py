import logging
from twilio.rest import Client
from src.core.config import settings

logger = logging.getLogger(__name__)

def get_twilio_client():
    if not settings.TWILIO_ACCOUNT_SID or not settings.TWILIO_AUTH_TOKEN:
        return None
    return Client(settings.TWILIO_ACCOUNT_SID, settings.TWILIO_AUTH_TOKEN)

def dispatch_sos_alert(contact_phone: str, message: str) -> bool:
    """
    Dispatches an SOS SMS alert to a contact.
    Falls back to simply logging if Twilio is not configured.
    """
    client = get_twilio_client()
    
    if client is None or not settings.TWILIO_FROM_NUMBER:
        logger.warning(f"Twilio is not configured. MOCK DISPATCH SOS to {contact_phone}: {message}")
        return True
        
    try:
        msg = client.messages.create(
            body=message,
            from_=settings.TWILIO_FROM_NUMBER,
            to=contact_phone
        )
        logger.info(f"Dispatched SOS alert to {contact_phone}. Message SID: {msg.sid}")
        return True
    except Exception as e:
        logger.error(f"Failed to dispatch SOS alert to {contact_phone}: {str(e)}")
        return False
