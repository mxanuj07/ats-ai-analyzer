from fastapi import APIRouter, File, Form, UploadFile
from app.services.analyzer import analyze_resume
import PyPDF2
import io

router = APIRouter()

@router.post("/analyze")
async def analyze(
    resume: UploadFile = File(...), 
    jd: str = Form(...),
    analysis_mode: str = Form("Full Analysis"),
    job_level: str = Form("Senior")
):
    # Read the file content
    content = await resume.read()
    resume_text = ""
    
    # Extract text if it's a PDF
    if resume.filename.endswith(".pdf"):
        try:
            pdf_reader = PyPDF2.PdfReader(io.BytesIO(content))
            for page in pdf_reader.pages:
                extracted = page.extract_text()
                if extracted:
                    resume_text += extracted
        except Exception as e:
            print(f"Error reading PDF: {e}")
            resume_text = "" # Fallback or handle error
    else:
        # Assuming DOCX or TXT (for simplicity, we decode as string if not PDF, though DOCX needs python-docx)
        # But per the upload.py previously, only PDF was handled. 
        # Let's just decode as utf-8 as fallback for txt.
        try:
            resume_text = content.decode('utf-8')
        except:
            resume_text = ""

    # Run the analyzer service
    result = analyze_resume(resume_text, jd, analysis_mode, job_level)

    return result