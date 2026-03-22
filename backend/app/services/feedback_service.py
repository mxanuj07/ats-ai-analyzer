from app.services.embedding_service import get_embedding
from sklearn.metrics.pairwise import cosine_similarity

def generate_feedback(resume_text, jd_text):
    feedback = []

    # Simple intelligent rules (we upgrade later with LLM)
    if "react" in jd_text.lower() and "react" not in resume_text.lower():
        feedback.append("Add React experience to your resume")

    if "docker" in jd_text.lower() and "docker" not in resume_text.lower():
        feedback.append("Include Docker skills")

    if "aws" in jd_text.lower() and "aws" not in resume_text.lower():
        feedback.append("Mention AWS or cloud experience")

    if len(resume_text) < 300:
        feedback.append("Resume content is too short, add more details")

    return feedback