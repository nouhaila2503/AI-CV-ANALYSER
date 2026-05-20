from sqlalchemy import create_engine, Column, Integer, String, Text, DateTime
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import sessionmaker
from datetime import datetime
import os

DATABASE_URL = os.getenv(
    "DATABASE_URL",
    "mysql+pymysql://root:123456789@localhost/cv_analyzer"
)

engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()


# Database Models
class UserData(Base):
    __tablename__ = "user_data"

    id = Column(Integer, primary_key=True, index=True, autoincrement=True)
    name = Column(String(500), nullable=False)
    email = Column(String(500), nullable=False)
    resume_score = Column(String(8), nullable=False)
    timestamp = Column(String(50), nullable=False)
    page_no = Column(String(5), nullable=False)
    predicted_field = Column(Text, nullable=False)
    user_level = Column(Text, nullable=False)
    actual_skills = Column(Text, nullable=False)
    recommended_skills = Column(Text, nullable=False)
    recommended_courses = Column(Text, nullable=False)


# Dependency to get DB session
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# Create tables
def init_db():
    Base.metadata.create_all(bind=engine)
