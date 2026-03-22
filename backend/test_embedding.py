from app.services.embedding_service import get_embedding

text = "I am a Python developer"

embedding = get_embedding(text)

print("Embedding length:", len(embedding))
print("Sample:", embedding[:5])