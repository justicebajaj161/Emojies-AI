import os
from datetime import datetime
from typing import List
from openai import OpenAI

class EmojiGenerator:
    def __init__(self):
        self.api_key = os.getenv("OPENAI_API_KEY")
        if not self.api_key:
            raise ValueError("OpenAI API key is required. Please set OPENAI_API_KEY in your .env file")
        
        self.client = OpenAI(api_key=self.api_key)
    
    async def generate(self, text: str) -> List[str]:
        """
        Generate emojis using OpenAI's GPT model with advanced prompting
        """
        try:
            response = self.client.chat.completions.create(
                model="gpt-4.1-mini",
                messages=[
                    {
                        "role": "system", 
                        "content": """You are an expert emoji curator with deep understanding of:
                        - Emotional nuances and context
                        - Cultural significance of emojis
                        - Tone detection (professional, casual, sarcastic, humorous)
                        - Multi-layered meanings in text
                        
                        Your task is to analyze the given text and return 3-5 emojis that PERFECTLY capture:
                        1. The primary emotion or mood
                        2. The context or activity mentioned
                        3. Any subtle undertones or implications
                        4. The overall vibe of the message
                        
                        Be creative and thoughtful. Don't just match keywords - understand the deeper meaning.
                        Return ONLY emojis, no text explanation. Make each emoji count."""
                    },
                    {
                        "role": "user", 
                        "content": f"Analyze this text and generate the most fitting emojis:\n\n{text}"
                    }
                ],
                max_tokens=50,
                temperature=0.7,  # Balanced creativity
                presence_penalty=0.3,  # Encourage diverse emoji selection
                frequency_penalty=0.3  # Avoid repetition
            )
            
            emoji_response = response.choices[0].message.content.strip()
            
            # Split emojis by spaces or extract individual emojis
            emojis = emoji_response.replace(" ", "")
            emoji_list = [char for char in emojis if self._is_emoji(char)]
            
            if not emoji_list:
                raise ValueError("No emojis generated from AI response")
            
            return emoji_list[:5]  # Return max 5 emojis
            
        except Exception as e:
            print(f"AI generation error: {e}")
            raise Exception(f"Failed to generate emojis: {str(e)}")
    
    def _is_emoji(self, char: str) -> bool:
        """Check if a character is an emoji"""
        # Common emoji Unicode ranges
        return any([
            '\U0001F300' <= char <= '\U0001F9FF',  # Emoticons, symbols
            '\U00002600' <= char <= '\U000027BF',  # Miscellaneous symbols
            '\U0001F900' <= char <= '\U0001F9FF',  # Supplemental symbols
            '\U0001FA70' <= char <= '\U0001FAFF',  # Symbols and pictographs extended
            '\U00002300' <= char <= '\U000023FF',  # Miscellaneous technical
            char in '❤️💕🔥✨⭐️☀️🌙⚡️☁️❄️'  # Common emojis with variation selectors
        ])
    
    def get_timestamp(self) -> str:
        return datetime.now().isoformat()