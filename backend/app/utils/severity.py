def calculate_severity_and_health(disease: str, confidence: float) -> tuple[dict, int]:
    """
    Calculates severity level, score, explanation, and a health score.
    
    Returns:
        tuple: (severity_dict, health_score)
    """
    if disease == "Tomato_healthy":
        severity = {
            "level": "Healthy",
            "score": 0,
            "explanation": "No disease detected. The plant appears perfectly healthy."
        }
        health_score = 100
        return severity, health_score
        
    # Base severity score based on the model's confidence
    # Higher confidence of a disease -> Higher severity score
    base_score = int(confidence * 100)
    
    # Adjust severity based on the disease type
    critical_diseases = ["Tomato_Late_Blight", "Tomato_Tomato_Yellow_Leaf_Curl_Virus", "Tomato_Tomato_mosaic_virus"]
    moderate_diseases = ["Tomato_Early_Blight", "Tomato_Bacterial_Spot", "Tomato_Target_Spot"]
    
    if disease in critical_diseases:
        score = min(100, base_score + 15)
        if score > 85:
            level = "Critical"
            expl = "Highly critical condition. Immediate action required to prevent crop loss."
        else:
            level = "High"
            expl = "High severity. The disease is established and spreading."
    elif disease in moderate_diseases:
        score = min(100, base_score + 5)
        if score > 75:
            level = "High"
            expl = "Significant infection observed. Treatment is necessary."
        elif score > 50:
            level = "Moderate"
            expl = "Moderate infection. Timely intervention can save the plant."
        else:
            level = "Low"
            expl = "Early stages of infection. Preventative measures should be taken."
    else:
        score = base_score
        if score > 80:
            level = "High"
            expl = "Widespread symptoms. Requires management."
        elif score > 40:
            level = "Moderate"
            expl = "Visible symptoms, but manageable."
        else:
            level = "Low"
            expl = "Mild symptoms detected."

    severity = {
        "level": level,
        "score": score,
        "explanation": expl
    }
    
    # Health score is inverse of severity
    health_score = 100 - score
    
    return severity, health_score
