import logging
import google.generativeai as genai
from src.core.config import settings
import asyncio

logger = logging.getLogger(__name__)

def configure_gemini():
    if settings.GEMINI_API_KEY:
        genai.configure(api_key=settings.GEMINI_API_KEY)
        return True
    return False

async def generate_evidence_summary(audio_file_path: str) -> str:
    """
    Simulates or performs an audio transcription and summarization using Gemini.
    """
    if not configure_gemini():
        logger.warning(f"Gemini API key not configured. MOCK SUMMARY for {audio_file_path}")
        await asyncio.sleep(2) # Simulate async processing
        return "MOCK SUMMARY: The audio captured indicates a verbal altercation. Threat level is moderate."

    try:
        # In a real scenario, we would upload the audio file using the File API:
        # audio_file = genai.upload_file(path=audio_file_path)
        # model = genai.GenerativeModel(model_name="gemini-1.5-flash")
        # response = model.generate_content([
        #     "Please provide a transcript and a brief threat assessment summary of this audio.",
        #     audio_file
        # ])
        # return response.text
        
        # Simulating upload and processing for the demo
        model = genai.GenerativeModel(model_name="gemini-1.5-flash")
        
        response = await asyncio.to_thread(
            model.generate_content,
            "Provide a generic, 2-sentence dummy threat assessment summary for an audio clip of a domestic disturbance."
        )
        return response.text
    except Exception as e:
        logger.error(f"Failed to generate evidence summary: {str(e)}")
        return f"ERROR: Failed to generate summary. {str(e)}"
