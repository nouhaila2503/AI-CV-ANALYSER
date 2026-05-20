from pydantic import BaseModel, EmailStr
from typing import List, Optional
from datetime import datetime


class CourseRecommendation(BaseModel):
    name: str
    link: str

class ResumeAnalysisResponse(BaseModel):
    name: str
    email: str
    mobile_number: Optional[str]
    skills: List[str]
    no_of_pages: int
    resume_score: int
    predicted_field: str
    user_level: str
    recommended_skills: List[str]
    recommended_courses: List[CourseRecommendation]  # ← CORRIGÉ
    resume_tips: List[dict]
    
    class Config:
        from_attributes = True


class UserDataCreate(BaseModel):
    name: str
    email: str
    resume_score: str
    timestamp: str
    page_no: str
    predicted_field: str
    user_level: str
    actual_skills: str
    recommended_skills: str
    recommended_courses: str


class UserDataResponse(BaseModel):
    id: int
    name: str
    email: str
    resume_score: str
    timestamp: str
    page_no: str
    predicted_field: str
    user_level: str
    actual_skills: str
    recommended_skills: str
    recommended_courses: str
    
    class Config:
        from_attributes = True


class AdminStatsResponse(BaseModel):
    total_users: int
    field_distribution: dict
    level_distribution: dict
    
    class Config:
        from_attributes = True
