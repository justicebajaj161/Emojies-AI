from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime

class TextInput(BaseModel):
    text: str = Field(..., min_length=1, max_length=5000, description="Text to analyze for emoji generation")

class EmojiResponse(BaseModel):
    text: str
    emojis: List[str]
    message: str = "Success"

class HistoryEntry(BaseModel):
    text: str
    emojis: List[str]
    timestamp: str

class HistoryResponse(BaseModel):
    history: List[dict]
    total_count: int