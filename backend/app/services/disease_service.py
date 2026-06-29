from typing import Dict, Any
from datetime import datetime, timedelta

DISEASE_KNOWLEDGE_BASE = {
    "Tomato_Bacterial_Spot": {
        "symptoms": "Small, water-soaked spots on leaves that turn brown or black. Can also affect stems and fruit.",
        "cause": "Xanthomonas campestris pv. vesicatoria bacteria.",
        "spread": "Splashing rain, overhead irrigation, and contaminated seeds or equipment.",
        "life_cycle": "Bacteria survive in crop debris and weeds.",
        "weather_conditions": "Warm, humid weather, and frequent rainfall.",
        "pesticides": ["Copper-based bactericides"],
        "organic_treatments": ["Neem oil", "Bacillus subtilis-based sprays"],
        "chemical_treatments": ["Mancozeb", "Copper hydroxide"],
        "preventive_measures": ["Crop rotation", "Use disease-free seeds", "Avoid overhead watering"],
        "expected_recovery": "Can be managed but rarely cured completely once established.",
        "suitable_fertilizers": ["Balanced NPK", "Calcium supplements"],
        "irrigation_advice": "Use drip irrigation to keep foliage dry."
    },
    "Tomato_Early_Blight": {
        "symptoms": "Dark, concentric rings on older leaves, often with a yellow halo.",
        "cause": "Alternaria solani fungus.",
        "spread": "Wind, water splash, and contaminated tools.",
        "life_cycle": "Survives in soil and plant debris.",
        "weather_conditions": "Warm temperatures, high humidity, and heavy dew.",
        "pesticides": ["Chlorothalonil", "Mancozeb"],
        "organic_treatments": ["Copper soap", "Bacillus amyloliquefaciens"],
        "chemical_treatments": ["Azoxystrobin", "Pyraclostrobin"],
        "preventive_measures": ["Mulching", "Proper spacing", "Remove lower leaves"],
        "expected_recovery": "Good if treated early.",
        "suitable_fertilizers": ["Adequate Nitrogen, avoid excess", "Potassium"],
        "irrigation_advice": "Water at the base early in the day."
    },
    "Tomato_Late_Blight": {
        "symptoms": "Large, irregular water-soaked spots that turn brown/purplish, white fungal growth under leaves.",
        "cause": "Phytophthora infestans oomycete.",
        "spread": "Wind-borne spores, very fast spreading.",
        "life_cycle": "Cannot survive on dead plant tissue; needs living host or tubers.",
        "weather_conditions": "Cool, wet, and highly humid conditions.",
        "pesticides": ["Mefenoxam", "Chlorothalonil"],
        "organic_treatments": ["Copper fungicides (preventative only)"],
        "chemical_treatments": ["Cymoxanil", "Dimethomorph"],
        "preventive_measures": ["Destroy infected plants immediately", "Resistant varieties"],
        "expected_recovery": "Poor. Often destroys crop if not prevented.",
        "suitable_fertilizers": ["Balanced, avoid excess Nitrogen"],
        "irrigation_advice": "Drip irrigation, ensure good airflow."
    },
    "Tomato_Leaf_Mold": {
        "symptoms": "Pale green/yellow spots on upper leaf surface, olive-green/brown mold on the underside.",
        "cause": "Passalora fulva fungus.",
        "spread": "Air currents and splashing water.",
        "life_cycle": "Survives on plant debris and greenhouse structures.",
        "weather_conditions": "High humidity (>85%) and moderate temperatures.",
        "pesticides": ["Chlorothalonil"],
        "organic_treatments": ["Improve ventilation", "Copper fungicides"],
        "chemical_treatments": ["Difenoconazole", "Cyprodinil"],
        "preventive_measures": ["Reduce humidity", "Prune for airflow"],
        "expected_recovery": "Excellent if humidity is controlled.",
        "suitable_fertilizers": ["Standard tomato fertilizer regimen"],
        "irrigation_advice": "Avoid wetting foliage."
    },
    "Tomato_Septoria_Leaf_Spot": {
        "symptoms": "Numerous small, circular spots with dark borders and gray centers on older leaves.",
        "cause": "Septoria lycopersici fungus.",
        "spread": "Splashing water, insects, and hands/tools.",
        "life_cycle": "Overwinters on tomato debris and solanaceous weeds.",
        "weather_conditions": "Moderate temperatures and heavy rainfall/humidity.",
        "pesticides": ["Chlorothalonil", "Mancozeb"],
        "organic_treatments": ["Copper fungicides", "Neem oil"],
        "chemical_treatments": ["Azoxystrobin", "Myclobutanil"],
        "preventive_measures": ["Crop rotation", "Weed control", "Mulching"],
        "expected_recovery": "Good with early intervention.",
        "suitable_fertilizers": ["Balanced feeding"],
        "irrigation_advice": "Drip irrigation only."
    },
    "Tomato_Spider_Mites_Two_Spotted_Spider_Mite": {
        "symptoms": "Stippling or yellowing of leaves, fine webbing on undersides, severe defoliation.",
        "cause": "Tetranychus urticae (arachnid).",
        "spread": "Wind, crawling, or carried on clothing/tools.",
        "life_cycle": "Rapid life cycle, thrives in hot conditions.",
        "weather_conditions": "Hot, dry, and dusty conditions.",
        "pesticides": ["Abamectin", "Bifenazate"],
        "organic_treatments": ["Insecticidal soap", "Neem oil", "Predatory mites"],
        "chemical_treatments": ["Spiromesifen", "Hexythiazox"],
        "preventive_measures": ["Keep plants well-watered", "Reduce dust"],
        "expected_recovery": "Good if caught early before severe webbing.",
        "suitable_fertilizers": ["Avoid excess nitrogen which attracts them"],
        "irrigation_advice": "Regular watering to reduce stress, occasional overhead spray to wash them off."
    },
    "Tomato_Target_Spot": {
        "symptoms": "Brown spots with concentric rings (target-like), affecting leaves, stems, and fruit.",
        "cause": "Corynespora cassiicola fungus.",
        "spread": "Airborne spores and splashing water.",
        "life_cycle": "Survives on crop debris and weeds.",
        "weather_conditions": "High humidity, prolonged leaf wetness, warm temperatures.",
        "pesticides": ["Chlorothalonil", "Mancozeb"],
        "organic_treatments": ["Copper fungicides"],
        "chemical_treatments": ["Azoxystrobin", "Pyraclostrobin"],
        "preventive_measures": ["Improve airflow", "Avoid overhead irrigation"],
        "expected_recovery": "Moderate to Good.",
        "suitable_fertilizers": ["Balanced nutrition"],
        "irrigation_advice": "Drip irrigation to keep leaves dry."
    },
    "Tomato_Tomato_Yellow_Leaf_Curl_Virus": {
        "symptoms": "Stunted growth, upward curling of leaves, yellowing margins, reduced fruit set.",
        "cause": "Tomato yellow leaf curl virus (TYLCV).",
        "spread": "Transmitted exclusively by the silverleaf whitefly.",
        "life_cycle": "Virus persists in whiteflies and weed hosts.",
        "weather_conditions": "Warm weather that favors whitefly populations.",
        "pesticides": ["Insecticides targeting whiteflies"],
        "organic_treatments": ["Neem oil for whiteflies", "Reflective mulches"],
        "chemical_treatments": ["Imidacloprid", "Dinotefuran (for vectors)"],
        "preventive_measures": ["Use resistant varieties", "Whitefly exclusion netting"],
        "expected_recovery": "Poor. Infected plants cannot be cured and should be removed.",
        "suitable_fertilizers": ["Standard, but won't cure virus"],
        "irrigation_advice": "Standard."
    },
    "Tomato_Tomato_mosaic_virus": {
        "symptoms": "Mottled light and dark green leaves, stunted growth, sometimes fern-like leaves.",
        "cause": "Tomato mosaic virus (ToMV).",
        "spread": "Mechanical transmission (hands, tools, clothing), infected seeds.",
        "life_cycle": "Can survive for years in dry debris, soil, and on tools.",
        "weather_conditions": "Any, but symptoms more pronounced in cooler weather.",
        "pesticides": ["None (Viral)"],
        "organic_treatments": ["Sanitation", "Milk spray (can inhibit transmission)"],
        "chemical_treatments": ["None"],
        "preventive_measures": ["Strict sanitation", "Wash hands", "Disinfect tools"],
        "expected_recovery": "No cure. Remove and destroy infected plants.",
        "suitable_fertilizers": ["Avoid excess nitrogen"],
        "irrigation_advice": "Standard."
    },
    "Tomato_healthy": {
        "symptoms": "Vibrant green leaves, robust growth, no spots, wilting, or webbing.",
        "cause": "Optimal growing conditions.",
        "spread": "N/A",
        "life_cycle": "N/A",
        "weather_conditions": "Full sun, adequate moisture, good drainage.",
        "pesticides": ["None needed"],
        "organic_treatments": ["Compost tea for maintenance"],
        "chemical_treatments": ["None"],
        "preventive_measures": ["Maintain good agricultural practices"],
        "expected_recovery": "N/A",
        "suitable_fertilizers": ["Balanced NPK, calcium, and magnesium"],
        "irrigation_advice": "Consistent, deep watering at the base."
    },
    "Pepper__bell___Bacterial_spot": {
        "symptoms": "Small, water-soaked spots on leaves that turn brown or black with a yellow halo. Can cause severe defoliation.",
        "cause": "Xanthomonas campestris pv. vesicatoria bacteria.",
        "spread": "Splashing rain, overhead irrigation, and contaminated seeds or equipment.",
        "life_cycle": "Bacteria survive in crop debris and weeds.",
        "weather_conditions": "Warm, humid weather, and frequent rainfall.",
        "pesticides": ["Copper-based bactericides"],
        "organic_treatments": ["Neem oil", "Bacillus subtilis-based sprays"],
        "chemical_treatments": ["Mancozeb", "Copper hydroxide"],
        "preventive_measures": ["Crop rotation", "Use disease-free seeds", "Avoid overhead watering"],
        "expected_recovery": "Can be managed but rarely cured completely once established.",
        "suitable_fertilizers": ["Balanced NPK", "Calcium supplements"],
        "irrigation_advice": "Use drip irrigation to keep foliage dry."
    },
    "Pepper__bell___healthy": {
        "symptoms": "Vibrant green leaves, robust growth, no spots, wilting, or webbing.",
        "cause": "Optimal growing conditions.",
        "spread": "N/A",
        "life_cycle": "N/A",
        "weather_conditions": "Full sun, adequate moisture, good drainage.",
        "pesticides": ["None needed"],
        "organic_treatments": ["Compost tea for maintenance"],
        "chemical_treatments": ["None"],
        "preventive_measures": ["Maintain good agricultural practices"],
        "expected_recovery": "N/A",
        "suitable_fertilizers": ["Balanced NPK", "Calcium, and magnesium"],
        "irrigation_advice": "Consistent, deep watering at the base."
    },
    "Potato___Early_blight": {
        "symptoms": "Dark, concentric rings on older leaves, often with a yellow halo. Can also affect stems and tubers.",
        "cause": "Alternaria solani fungus.",
        "spread": "Wind, water splash, and contaminated tools.",
        "life_cycle": "Survives in soil and plant debris.",
        "weather_conditions": "Warm temperatures, high humidity, and heavy dew.",
        "pesticides": ["Chlorothalonil", "Mancozeb"],
        "organic_treatments": ["Copper soap", "Bacillus amyloliquefaciens"],
        "chemical_treatments": ["Azoxystrobin", "Pyraclostrobin"],
        "preventive_measures": ["Mulching", "Proper spacing", "Remove lower leaves"],
        "expected_recovery": "Good if treated early.",
        "suitable_fertilizers": ["Adequate Nitrogen, avoid excess", "Potassium"],
        "irrigation_advice": "Water at the base early in the day."
    }
}

def get_disease_info(class_name: str) -> Dict[str, Any]:
    """
    Returns disease information based on the predicted class name.
    """
    return DISEASE_KNOWLEDGE_BASE.get(class_name, {
        "symptoms": "Unknown",
        "cause": "Unknown",
        "spread": "Unknown",
        "life_cycle": "Unknown",
        "weather_conditions": "Unknown",
        "pesticides": [],
        "organic_treatments": [],
        "chemical_treatments": [],
        "preventive_measures": [],
        "expected_recovery": "Unknown",
        "suitable_fertilizers": [],
        "irrigation_advice": "Unknown"
    })

def get_farmer_advisory(class_name: str, severity_level: str) -> Dict[str, Any]:
    """
    Generates a farmer advisory based on the disease and severity.
    """
    if class_name == "Tomato_healthy":
        return {
            "immediate_actions": ["Continue current care routine.", "Monitor regularly."],
            "step_by_step_treatment": ["No treatment required."],
            "estimated_crop_loss_if_untreated": "0%",
            "long_term_prevention": ["Maintain crop rotation", "Ensure adequate spacing"],
            "next_inspection_date": (datetime.now() + timedelta(days=7)).strftime("%Y-%m-%d")
        }
    
    is_viral = "Virus" in class_name or "virus" in class_name
    
    immediate = []
    if is_viral:
        immediate.append("Immediately uproot and destroy infected plants to prevent spread.")
    else:
        if severity_level in ["High", "Critical"]:
            immediate.append("Isolate affected plants if possible.")
            immediate.append("Apply recommended chemical treatments immediately.")
        else:
            immediate.append("Prune affected leaves and dispose of them away from the field.")
            immediate.append("Apply organic or mild chemical preventative treatments.")

    loss_est = "10-20% within weeks"
    if severity_level == "Critical":
        loss_est = "70-100% within days"
    elif severity_level == "High":
        loss_est = "40-70% within a week"
        
    return {
        "immediate_actions": immediate,
        "step_by_step_treatment": [
            "Step 1: Sanitize all tools.",
            "Step 2: Remove infected parts.",
            "Step 3: Apply appropriate treatment."
        ],
        "estimated_crop_loss_if_untreated": loss_est,
        "long_term_prevention": ["Implement crop rotation", "Use resistant varieties", "Improve soil health"],
        "next_inspection_date": (datetime.now() + timedelta(days=2)).strftime("%Y-%m-%d")
    }
