from app.services.embedding_service import get_embedding
from sklearn.metrics.pairwise import cosine_similarity
from app.services.skill_service import extract_skills
from app.services.skill_gap_service import get_skill_gap
from app.services.feedback_service import generate_feedback

def analyze_resume(resume_text: str, jd_text: str, analysis_mode: str = "Full Analysis", job_level: str = "Senior"):
    # 1. Similarity Score
    resume_emb = get_embedding(resume_text)
    jd_emb = get_embedding(jd_text)
    
    score = cosine_similarity([resume_emb], [jd_emb])[0][0]
    match_score = round(score * 100, 2)

    # 2. Skill Extraction & Gap Analysis
    resume_skills = extract_skills(resume_text)
    jd_skills = extract_skills(jd_text)
    
    skill_gap = get_skill_gap(resume_skills, jd_skills)
    missing_skills = skill_gap["missing_skills"]
    matched_skills = skill_gap["matched_skills"]

    # 3. Dynamic Feedback Generation
    dynamic_feedback = []
    
    if analysis_mode == "Quick Scan":
        dynamic_feedback.append("Quick Scan completed. Focus primarily on the missing skills listed below.")
    elif analysis_mode == "AI Rewrite":
        dynamic_feedback.append(f"AI Rewrite Suggestion: 'Dynamic {job_level} professional with expertise in {', '.join(matched_skills[:2] if matched_skills else ['relevant domains'])}. Proven ability to drive results and optimize processes.'")
        dynamic_feedback.extend(generate_feedback(resume_text, jd_text))
    else:
        dynamic_feedback = generate_feedback(resume_text, jd_text)
        # Core score feedback
        if score < 0.4:
            dynamic_feedback.insert(0, "Your resume is not warmly aligned with the job description. Major revisions needed.")
        elif score < 0.7:
            dynamic_feedback.insert(0, "Your resume partially matches the job requirements. Add more exact keywords.")
        else:
            dynamic_feedback.insert(0, "Excellent! Your resume is highly relevant and ATS-optimized for this role.")

    # 4. Job Level Heuristics
    if job_level == "Fresher":
        dynamic_feedback.append("💡 Fresher Tip: Since you lack deep industry experience, ensure your university projects explicitly mention the tech stack used.")
        # Boost score slightly for freshers to avoid punishing them for missing 10 years of exp skills
        match_score = min(100.0, match_score + 10.0)
    elif job_level == "Junior":
        dynamic_feedback.append("💡 Junior Tip: Focus on highlighting your ability to execute tasks independently and your passion for learning new tools.")
    elif job_level == "Senior":
        dynamic_feedback.append("💡 Senior Tip: Recruiters expect measurable impact. Ensure every bullet point includes metrics (e.g., 'Scaled system by 40%').")

    if missing_skills and analysis_mode != "Quick Scan":
        dynamic_feedback.append(f"Critical Gap: Consider learning or adding these missing skills: {', '.join(missing_skills[:3])}.")

    return {
        "match_score": match_score,
        "missing_skills": missing_skills,
        "feedback": dynamic_feedback,
        "message": f"{analysis_mode} applied for {job_level} role."
    }