from fastapi import APIRouter, UploadFile, File
import PyPDF2

router = APIRouter()

@router.post("/upload")
async def upload(file: UploadFile = File(...)):
    content = ""

    if file.filename.endswith(".pdf"):
        pdf_reader = PyPDF2.PdfReader(file.file)
        for page in pdf_reader.pages:
            content += page.extract_text()

    return {
        "filename": file.filename,
        "content": content
    }