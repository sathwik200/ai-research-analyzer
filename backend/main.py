from fastapi import FastAPI, UploadFile, File, Form, HTTPException, Body
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List
import io
import re

from parser import extract_text_from_pdf, extract_skills
from scoring import score_skills
from gap import COMPANY_DATA, analyze_gap, calculate_match_score
from recommendation import generate_recommendations

app = FastAPI(title="AI Carrer Gap Analyzer")

# In-memory user database
users_db = {}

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
async def signup(creds: UserCredentials):
    if creds.username in users_db:
        raise HTTPException(status_code=400, detail="Username already exists")
        
    pwd = creds.password
    if len(pwd) < 8 or not re.search(r"[a-z]", pwd) or not re.search(r"[A-Z]", pwd) or not re.search(r"[0-9]", pwd) or not re.search(r"[!@#$%^&*(),.?\":{}|<>]", pwd):
        raise HTTPException(
            status_code=400, 
            detail="Password must be at least 8 characters long, contain an uppercase letter, a lowercase letter, a number, and a special character."
        )
        
    users_db[creds.username] = creds.password
    return {"message": "User created successfully"}

@app.post("/login")
async def login(creds: UserCredentials):
    if creds.username not in users_db or users_db[creds.username] != creds.password:
        raise HTTPException(status_code=401, detail="Invalid username or password")
    return {"message": "Login successful", "username": creds.username}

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
