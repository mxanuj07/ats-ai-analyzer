from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes import upload, health, analyze

app = FastAPI(title="AI ATS Analyzer")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(upload.router, prefix="/api")
app.include_router(health.router, prefix="/api")
app.include_router(analyze.router, prefix="/api")


@app.get("/")
def root():
    return {"message": "Server running successfully"}