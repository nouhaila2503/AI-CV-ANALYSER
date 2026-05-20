from fastapi import FastAPI, File, UploadFile, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from typing import List
import os
import shutil
from datetime import datetime
from collections import Counter

from app.database import get_db, init_db, UserData
from app.schemas import (
    ResumeAnalysisResponse,
    UserDataCreate,
    UserDataResponse,
    AdminStatsResponse
)
from app.services import ResumeAnalyzerService

# Initialize FastAPI app
app = FastAPI(
    title="AI Resume Analyzer API",
    description="API for analyzing resumes using AI/ML",
    version="1.0.0"
)

# CORS middleware - Allow frontend to communicate with backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:3000"],  # React dev servers
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create uploads directory
UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

# Initialize database on startup
@app.on_event("startup")
def startup_event():
    init_db()


# Health check endpoint
@app.get("/")
def read_root():
    return {"message": "AI Resume Analyzer API is running!"}


# Upload and analyze resume endpoint
@app.post("/api/analyze-resume", response_model=ResumeAnalysisResponse)
async def analyze_resume(
    file: UploadFile = File(...),
    db: Session = Depends(get_db)
):
    """
    Upload a resume PDF and get AI-powered analysis
    """
    
    # Validate file type
    if not file.filename.endswith('.pdf'):
        raise HTTPException(status_code=400, detail="Only PDF files are allowed")
    
    # Save uploaded file
    file_path = os.path.join(UPLOAD_DIR, file.filename)
    try:
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Could not save file: {str(e)}")
    
    # Analyze resume
    try:
        analysis_result = ResumeAnalyzerService.analyze_resume(file_path)
    except Exception as e:
        # Clean up file
        if os.path.exists(file_path):
            os.remove(file_path)
        raise HTTPException(status_code=500, detail=f"Error analyzing resume: {str(e)}")
    
    # Save to database
    try:
        timestamp = datetime.now().strftime('%Y-%m-%d_%H:%M:%S')
        
        user_data = UserData(
            name=analysis_result['name'],
            email=analysis_result['email'],
            resume_score=str(analysis_result['resume_score']),
            timestamp=timestamp,
            page_no=str(analysis_result['no_of_pages']),
            predicted_field=analysis_result['predicted_field'],
            user_level=analysis_result['user_level'],
            actual_skills=', '.join(analysis_result['skills']),
            recommended_skills=', '.join(analysis_result['recommended_skills']),
            recommended_courses=', '.join([c['name'] for c in analysis_result['recommended_courses']])
        )
        
        db.add(user_data)
        db.commit()
        db.refresh(user_data)
    except Exception as e:
        print(f"Database error: {str(e)}")
        # Continue even if DB save fails
    
    # Clean up uploaded file
    if os.path.exists(file_path):
        os.remove(file_path)
    
    return analysis_result


# Get all user data (Admin)
@app.get("/api/admin/users", response_model=List[UserDataResponse])
def get_all_users(db: Session = Depends(get_db)):
    """
    Get all analyzed resumes data (Admin endpoint)
    """
    users = db.query(UserData).all()
    return users


# Get statistics (Admin)
@app.get("/api/admin/stats", response_model=AdminStatsResponse)
def get_statistics(db: Session = Depends(get_db)):
    """
    Get statistics for admin dashboard
    """
    users = db.query(UserData).all()
    
    # Count by predicted field
    fields = [user.predicted_field for user in users if user.predicted_field]
    field_distribution = dict(Counter(fields))
    
    # Count by user level
    levels = [user.user_level for user in users if user.user_level]
    level_distribution = dict(Counter(levels))
    
    return {
        "total_users": len(users),
        "field_distribution": field_distribution,
        "level_distribution": level_distribution
    }


# Delete user data (Admin)
@app.delete("/api/admin/users/{user_id}")
def delete_user(user_id: int, db: Session = Depends(get_db)):
    """
    Delete a user record
    """
    user = db.query(UserData).filter(UserData.id == user_id).first()
    
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    db.delete(user)
    db.commit()
    
    return {"message": "User deleted successfully"}


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
