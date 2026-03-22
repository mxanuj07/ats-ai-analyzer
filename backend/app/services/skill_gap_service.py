def get_skill_gap(resume_skills, jd_skills):
    missing = list(set(jd_skills) - set(resume_skills))
    matched = list(set(jd_skills) & set(resume_skills))

    return {
        "matched_skills": matched,
        "missing_skills": missing
    }