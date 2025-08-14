from fastapi import APIRouter, HTTPException
from models.schemas import TextInput, EmojiResponse, HistoryResponse
from services.emoji_generator import EmojiGenerator
from typing import List, Optional
import os
from dotenv import load_dotenv

# Ensure environment variables are loaded
load_dotenv()

router = APIRouter()

# Lazy initialization - will be initialized on first use
emoji_generator: Optional[EmojiGenerator] = None
generation_history: List[dict] = []

def get_emoji_generator() -> EmojiGenerator:
    """Get or create the emoji generator instance"""
    global emoji_generator
    if emoji_generator is None:
        try:
            emoji_generator = EmojiGenerator()
        except ValueError as e:
            raise HTTPException(
                status_code=503, 
                detail=f"AI service unavailable: {str(e)}"
            )
    return emoji_generator

@router.post("/generate-emoji", response_model=EmojiResponse)
async def generate_emoji(text_input: TextInput):
    try:
        # Get or create the generator instance
        generator = get_emoji_generator()
        
        # Generate emojis
        emojis = await generator.generate(text_input.text)
        
        history_entry = {
            "text": text_input.text,
            "emojis": emojis,
            "timestamp": generator.get_timestamp()
        }
        generation_history.append(history_entry)
        
        return EmojiResponse(
            text=text_input.text,
            emojis=emojis,
            message="Emojis generated successfully"
        )
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@router.get("/history", response_model=HistoryResponse)
async def get_history():
    return HistoryResponse(
        history=generation_history[0:],
        total_count=len(generation_history)
    )