from dotenv import load_dotenv
import os

# 🔥 absolute path (CHANGE username if needed)
load_dotenv(dotenv_path="C:/Users/ANUJ HIWARKAR/Documents/ats-ai-analyzer/backend/.env")

class Settings:
    OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")

settings = Settings()