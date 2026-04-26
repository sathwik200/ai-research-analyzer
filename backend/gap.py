COMPANY_DATA = {
    "Amazon_SDE": {
        "DSA": 9,
        "System Design": 7,
        "Projects": 8,
        "Core CS": 7
    },
    "Google_SWE": {
        "DSA": 10,
        "System Design": 8,
        "Projects": 7,
        "Core CS": 8
    },
    "Meta_SWE": {
        "DSA": 9,
        "System Design": 8,
        "Projects": 9,
        "Core CS": 7
    },
    "Netflix_Senior_Dev": {
        "DSA": 8,
        "System Design": 10,
        "Projects": 9,
        "Core CS": 8
    },
    "Apple_iOS": {
        "DSA": 8,
        "System Design": 6,
        "Projects": 10,
        "Core CS": 8
    },
    "Microsoft_SDE": {
        "DSA": 8,
        "System Design": 7,
        "Projects": 8,
        "Core CS": 9
    },
    "Startup_FullStack": {
        "DSA": 6,
        "System Design": 6,
        "Projects": 10,
        "Core CS": 6
    }
}

def analyze_gap(user_scores, company_scores):
    gaps = {}
    for category, req_score in company_scores.items():
        user_score = user_scores.get(category, 0)
        if user_score < req_score:
            gaps[category] = req_score - user_score
    return gaps

def calculate_match_score(user_scores, company_scores):
    total_required = sum(company_scores.values())
    if total_required == 0:
        return 100
        
    matched_sum = sum(min(user_scores.get(cat, 0), req) for cat, req in company_scores.items())
    match_percentage = (matched_sum / total_required) * 100
    return round(match_percentage, 2)
