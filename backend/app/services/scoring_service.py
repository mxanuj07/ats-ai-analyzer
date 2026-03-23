from sklearn.metrics.pairwise import cosine_similarity
from app.services.embedding_service import get_embeddings_pair

def calculate_similarity(resume_text: str, jd_text: str):
    resume_emb, jd_emb = get_embeddings_pair(resume_text, jd_text)
    score = cosine_similarity([resume_emb], [jd_emb])[0][0]
    return float(score)