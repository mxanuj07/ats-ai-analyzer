from openai import OpenAI
import os
from dotenv import load_dotenv

# 🔥 FORCE LOAD ENV FILE
load_dotenv(dotenv_path=".env")

api_key = os.getenv("OPENAI_API_KEY")

print("API KEY:", api_key)  # debug

client = OpenAI(api_key=api_key)

response = client.chat.completions.create(
    model="gpt-4.1",
    messages=[{"role": "user", "content": "Say hello"}]
)

print(response.choices[0].message.content)