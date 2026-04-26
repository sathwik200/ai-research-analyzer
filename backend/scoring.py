def score_skills(extracted_data):
    skills = extracted_data.get("skills", [])
    
    # Initialize base scores
    scores = {
        "DSA": 2,
        "Projects": 2,
        "Core CS": 2,
        "System Design": 2
    }
    
    # Simple logic to increment scores based on skills found
    if "dsa" in skills or "c++" in skills or "java" in skills:
        scores["DSA"] += 6
    if "python" in skills or "react" in skills or "javascript" in skills or "fastapi" in skills or "node.js" in skills:
        scores["Projects"] += 7
    if "sql" in skills or "aws" in skills or "docker" in skills or "system design" in skills:
        scores["System Design"] += 6
    if "machine learning" in skills or "python" in skills or "sql" in skills:
        scores["Core CS"] += 5
        
    # Cap scores at 10
    for key in scores:
        scores[key] = min(scores[key], 10)
        
    return scores
