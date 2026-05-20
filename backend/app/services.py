import os
import io
import re
from typing import List, Dict
from pyresparser import ResumeParser
from pdfminer3.layout import LAParams
from pdfminer3.pdfpage import PDFPage
from pdfminer3.pdfinterp import PDFResourceManager, PDFPageInterpreter
from pdfminer3.converter import TextConverter


# Course recommendations data
DS_COURSE = [
    ("Machine Learning A-Z", "https://www.udemy.com/course/machinelearning/"),
    ("Python for Data Science", "https://www.coursera.org/learn/python-for-data-science"),
    ("Deep Learning Specialization", "https://www.coursera.org/specializations/deep-learning"),
]

WEB_COURSE = [
    ("Full Stack Web Development", "https://www.udemy.com/course/the-complete-web-development-bootcamp/"),
    ("React - The Complete Guide", "https://www.udemy.com/course/react-the-complete-guide-incl-redux/"),
    ("Node.js Developer Course", "https://www.udemy.com/course/the-complete-nodejs-developer-course-2/"),
]

ANDROID_COURSE = [
    ("Android Development Masterclass", "https://www.udemy.com/course/java-android-complete-guide/"),
    ("Flutter & Dart Development", "https://www.udemy.com/course/flutter-bootcamp-with-dart/"),
]

IOS_COURSE = [
    ("iOS Development Bootcamp", "https://www.udemy.com/course/ios-13-app-development-bootcamp/"),
    ("Swift Programming", "https://www.udemy.com/course/ios-13-app-development-bootcamp/"),
]

UIUX_COURSE = [
    ("UI/UX Design Specialization", "https://www.coursera.org/specializations/ui-ux-design"),
    ("Figma UI/UX Design", "https://www.udemy.com/course/figma-ux-ui-design/"),
]


class ResumeAnalyzerService:
    
    @staticmethod
    def pdf_reader(file_path: str) -> str:
        """Extract text from PDF file"""
        resource_manager = PDFResourceManager()
        fake_file_handle = io.StringIO()
        converter = TextConverter(resource_manager, fake_file_handle, laparams=LAParams())
        page_interpreter = PDFPageInterpreter(resource_manager, converter)
        
        with open(file_path, 'rb') as fh:
            for page in PDFPage.get_pages(fh, caching=True, check_extractable=True):
                page_interpreter.process_page(page)
            text = fake_file_handle.getvalue()
        
        converter.close()
        fake_file_handle.close()
        return text
    
    @staticmethod
    def analyze_resume(file_path: str) -> Dict:
        """Main function to analyze resume"""
        
        # Parse resume using pyresparser
        resume_data = ResumeParser(file_path).get_extracted_data()
        
        if not resume_data:
            raise ValueError("Could not parse resume")
        
        # Extract text for additional analysis
        resume_text = ResumeAnalyzerService.pdf_reader(file_path)
        
        # Determine candidate level
        cand_level = ''
        if resume_data.get('no_of_pages', 1) == 1:
            cand_level = "Fresher"
        elif resume_data.get('no_of_pages', 1) == 2:
            cand_level = "Intermediate"
        elif resume_data.get('no_of_pages', 1) >= 3:
            cand_level = "Experienced"
        
        # Keywords for field prediction
        ds_keyword = ['tensorflow', 'keras', 'pytorch', 'machine learning', 'deep learning', 'flask', 'streamlit']
        web_keyword = ['react', 'django', 'node js', 'react js', 'php', 'laravel', 'javascript', 'angular js', 'flask']
        android_keyword = ['android', 'android development', 'flutter', 'kotlin', 'xml', 'kivy']
        ios_keyword = ['ios', 'ios development', 'swift', 'cocoa', 'xcode']
        uiux_keyword = ['ux', 'adobe xd', 'figma', 'zeplin', 'ui', 'prototyping', 'wireframes']
        
        # Predict field and recommend skills
        recommended_skills = []
        reco_field = ''
        rec_courses = []
        
        skills = resume_data.get('skills', [])
        
        for skill in skills:
            skill_lower = skill.lower()
            
            if skill_lower in ds_keyword:
                reco_field = 'Data Science'
                recommended_skills = [
                    'Data Visualization', 'Predictive Analysis', 'Statistical Modeling',
                    'Data Mining', 'Machine Learning', 'Deep Learning', 'TensorFlow',
                    'Keras', 'PyTorch', 'Scikit-learn', 'Flask', 'Streamlit'
                ]
                rec_courses = DS_COURSE[:3]
                break
            
            elif skill_lower in web_keyword:
                reco_field = 'Web Development'
                recommended_skills = [
                    'React', 'Django', 'Node JS', 'React JS', 'PHP', 'Laravel',
                    'JavaScript', 'Angular JS', 'Flask', 'FastAPI', 'HTML/CSS'
                ]
                rec_courses = WEB_COURSE[:3]
                break
            
            elif skill_lower in android_keyword:
                reco_field = 'Android Development'
                recommended_skills = [
                    'Android', 'Flutter', 'Kotlin', 'Java', 'XML', 'Jetpack Compose',
                    'Android Studio', 'Firebase', 'SQLite'
                ]
                rec_courses = ANDROID_COURSE[:2]
                break
            
            elif skill_lower in ios_keyword:
                reco_field = 'iOS Development'
                recommended_skills = [
                    'iOS', 'Swift', 'SwiftUI', 'Xcode', 'Cocoa Touch',
                    'Core Data', 'UIKit', 'Objective-C'
                ]
                rec_courses = IOS_COURSE[:2]
                break
            
            elif skill_lower in uiux_keyword:
                reco_field = 'UI/UX Development'
                recommended_skills = [
                    'UI', 'UX', 'Adobe XD', 'Figma', 'Sketch', 'Prototyping',
                    'Wireframing', 'User Research', 'Design Thinking'
                ]
                rec_courses = UIUX_COURSE[:2]
                break
        
        # Calculate resume score
        resume_score = 0
        resume_tips = []
        
        if 'Objective' in resume_text or 'objective' in resume_text:
            resume_score += 20
            resume_tips.append({"status": "good", "message": "Awesome! You have added Objective"})
        else:
            resume_tips.append({"status": "bad", "message": "Please add your career objective"})
        
        if 'Declaration' in resume_text or 'declaration' in resume_text:
            resume_score += 20
            resume_tips.append({"status": "good", "message": "Awesome! You have added Declaration"})
        else:
            resume_tips.append({"status": "bad", "message": "Please add Declaration"})
        
        if 'Hobbies' in resume_text or 'Interests' in resume_text or 'hobbies' in resume_text:
            resume_score += 20
            resume_tips.append({"status": "good", "message": "Awesome! You have added Hobbies"})
        else:
            resume_tips.append({"status": "bad", "message": "Please add Hobbies"})
        
        if 'Achievements' in resume_text or 'achievements' in resume_text:
            resume_score += 20
            resume_tips.append({"status": "good", "message": "Awesome! You have added Achievements"})
        else:
            resume_tips.append({"status": "bad", "message": "Please add Achievements"})
        
        if 'Projects' in resume_text or 'projects' in resume_text:
            resume_score += 20
            resume_tips.append({"status": "good", "message": "Awesome! You have added Projects"})
        else:
            resume_tips.append({"status": "bad", "message": "Please add Projects"})
        
        # Prepare response
        return {
            "name": resume_data.get('name', 'N/A'),
            "email": resume_data.get('email', 'N/A'),
            "mobile_number": resume_data.get('mobile_number', 'N/A'),
            "skills": skills,
            "no_of_pages": resume_data.get('no_of_pages', 1),
            "resume_score": resume_score,
            "predicted_field": reco_field,
            "user_level": cand_level,
            "recommended_skills": recommended_skills,
            "recommended_courses": [{"name": name, "link": link} for name, link in rec_courses],
            "resume_tips": resume_tips
        }
