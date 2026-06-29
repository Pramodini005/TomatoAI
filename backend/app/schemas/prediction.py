from pydantic import BaseModel
from typing import List, Dict, Optional
from datetime import datetime

class SeverityInfo(BaseModel):
    level: str
    score: int
    explanation: str

class TopPrediction(BaseModel):
    disease: str
    confidence: float
    reason: str

class DiseaseInfo(BaseModel):
    symptoms: str
    cause: str
    spread: str
    life_cycle: str
    weather_conditions: str
    pesticides: List[str]
    organic_treatments: List[str]
    chemical_treatments: List[str]
    preventive_measures: List[str]
    expected_recovery: str
    suitable_fertilizers: List[str]
    irrigation_advice: str

class FarmerAdvisory(BaseModel):
    immediate_actions: List[str]
    step_by_step_treatment: List[str]
    estimated_crop_loss_if_untreated: str
    long_term_prevention: List[str]
    next_inspection_date: str

class PredictionResponse(BaseModel):
    prediction_id: str
    disease: str
    scientific_name: str
    confidence: float
    severity: SeverityInfo
    health_score: int
    top3: List[TopPrediction]
    probability_distribution: Dict[str, float]
    heatmap_url: str
    disease_info: DiseaseInfo
    farmer_advisory: FarmerAdvisory
    processing_time_ms: int
    timestamp: datetime

    class Config:
        from_attributes = True

class WeatherRiskRequest(BaseModel):
    temperature: float
    humidity: float
    rainfall: float
