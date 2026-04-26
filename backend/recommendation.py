def generate_recommendations(gaps):
    recommendations = {}
    roadmap = []
    
    week = 1
    for category, gap_value in gaps.items():
        if gap_value > 0:
            topics = []
            if category == "DSA":
                topics = ["Arrays & Strings", "Trees & Graphs", "Dynamic Programming", "Systematic Problem Solving"]
            elif category == "System Design":
                topics = ["Scalability Basics", "Microservices Architecture", "Database Sharding and Indexing"]
            elif category == "Projects":
                topics = ["Build a Full-Stack Application", "Deploy Application to AWS/GCP", "Implement CI/CD pipeline"]
            elif category == "Core CS":
                topics = ["Operating Systems Concepts", "Networking Basics (TCP/IP, HTTP)", "DBMS ACID Properties"]
                
            recommendations[category] = topics
            roadmap.append({
                "week": week,
                "focus": category,
                "topics": topics
            })
            week += 1
            
    return {"topics_to_cover": recommendations, "roadmap": roadmap}
