import PyPDF2

def extract_text_from_pdf(file_obj):
    pdf_reader = PyPDF2.PdfReader(file_obj)
    text = ""
    for page in pdf_reader.pages:
        extracted = page.extract_text()
        if extracted:
            text += extracted + " "
    return text

def extract_skills(text):
    text = text.lower()
    # Basic keyword matching for skills
    keywords = [
        "python", "java", "sql", "c++", "javascript", "react", "fastapi", 
        "django", "aws", "docker", "kubernetes", "machine learning", 
        "dsa", "system design", "html", "css", "node.js"
    ]
    found_skills = []
    for kw in keywords:
        if kw in text:
            found_skills.append(kw)
    
    return {"skills": found_skills}
