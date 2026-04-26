from fastapi import FastAPI, UploadFile, File, Form, HTTPException, Body, Depends
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
import io
import re
from sqlalchemy.orm import Session
from passlib.context import CryptContext

from parser import extract_text_from_pdf, extract_skills
from scoring import score_skills
from gap import COMPANY_DATA, analyze_gap, calculate_match_score
from recommendation import generate_recommendations

from database import engine, Base, get_db
import models

# Create database tables
models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="AI Carrer Gap Analyzer")

# Password hashing setup
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

class UserCredentials(BaseModel):
    username: str
    password: str

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ManualAnalysisRequest(BaseModel):
    skills: List[str]
    company_role: str

@app.get("/")
def read_root():
    return {"message": "Welcome to AI Carrer Gap Analyzer API"}

@app.post("/signup")
async def signup(creds: UserCredentials, db: Session = Depends(get_db)):
    # Check if user exists
    existing_user = db.query(models.User).filter(models.User.username == creds.username).first()
    if existing_user:
        raise HTTPException(status_code=400, detail="Username already exists")
        
    pwd = creds.password
    if len(pwd) < 8 or not re.search(r"[a-z]", pwd) or not re.search(r"[A-Z]", pwd) or not re.search(r"[0-9]", pwd) or not re.search(r"[!@#$%^&*(),.?\":{}|<>]", pwd):
        raise HTTPException(
            status_code=400, 
            detail="Password must be at least 8 characters long, contain an uppercase letter, a lowercase letter, a number, and a special character."
        )
        
    # Hash password and save to db
    hashed_password = pwd_context.hash(pwd)
    new_user = models.User(username=creds.username, password_hash=hashed_password)
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    
    return {"message": "User created successfully"}

@app.post("/login")
async def login(creds: UserCredentials, db: Session = Depends(get_db)):
    user = db.query(models.User).filter(models.User.username == creds.username).first()
    if not user or not pwd_context.verify(creds.password, user.password_hash):
        raise HTTPException(status_code=401, detail="Invalid username or password")
    return {"message": "Login successful", "username": user.username}

@app.get("/admin/users")
async def get_all_users(db: Session = Depends(get_db)):
    users = db.query(models.User).all()
    # Don't return passwords!
    return [{"id": u.id, "username": u.username} for u in users]

@app.post("/upload_resume")
async def upload_resume(file: UploadFile = File(...)):
    if not file.filename.lower().endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Only PDF files are supported")
    
    content = await file.read()
    file_obj = io.BytesIO(content)
    
    try:
        text = extract_text_from_pdf(file_obj)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to parse PDF: {str(e)}")
        
    return {"extracted_text": text}

@app.post("/analyze")
async def analyze_profile(file: UploadFile = File(...), company_role: str = Form(...)):
    if company_role not in COMPANY_DATA:
        raise HTTPException(
            status_code=404, 
            detail=f"Company role '{company_role}' not found. Available roles: {list(COMPANY_DATA.keys())}"
        )
        
    if not file.filename.lower().endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Only PDF files are supported")
        
    # Parse resume
    content = await file.read()
    file_obj = io.BytesIO(content)
    try:
        text = extract_text_from_pdf(file_obj)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Failed to parse PDF: {str(e)}")
    
    # Extract skills
    extracted_data = extract_skills(text)
    
    # Score skills
    user_scores = score_skills(extracted_data)
    
    # Gap Analysis & Match Score
    company_scores = COMPANY_DATA[company_role]
    gaps = analyze_gap(user_scores, company_scores)
    match_percentage = calculate_match_score(user_scores, company_scores)
    
    # Recommendations
    recommendations = generate_recommendations(gaps)
    
    return {
        "match_percentage": match_percentage,
        "gaps": gaps,
        "recommendations": recommendations,
        "user_scores": user_scores,
        "company_scores": company_scores,
        "extracted_skills": extracted_data["skills"]
    }

@app.post("/analyze_manual")
async def analyze_manual(request: ManualAnalysisRequest):
    company_role = request.company_role
    if company_role not in COMPANY_DATA:
        raise HTTPException(
            status_code=404, 
            detail=f"Company role '{company_role}' not found."
        )
        
    # Format manual skills
    skills_lower = [s.lower() for s in request.skills]
    extracted_data = {"skills": skills_lower}
    
    # Score skills
    user_scores = score_skills(extracted_data)
    
    # Gap Analysis & Match Score
    company_scores = COMPANY_DATA[company_role]
    gaps = analyze_gap(user_scores, company_scores)
    match_percentage = calculate_match_score(user_scores, company_scores)
    
    # Recommendations
    recommendations = generate_recommendations(gaps)
    
    return {
        "match_percentage": match_percentage,
        "gaps": gaps,
        "recommendations": recommendations,
        "user_scores": user_scores,
        "company_scores": company_scores,
        "extracted_skills": extracted_data["skills"]
    }
