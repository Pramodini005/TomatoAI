import os
import numpy as np
os.environ["TF_CPP_MIN_LOG_LEVEL"] = "3"  # Suppress TF logs
import tensorflow as tf
from app.config import settings

# PlantVillage classes
CLASSES = [
    "Tomato_Bacterial_Spot",
    "Tomato_Early_Blight",
    "Tomato_Late_Blight",
    "Tomato_Leaf_Mold",
    "Tomato_Septoria_Leaf_Spot",
    "Tomato_Spider_Mites_Two_Spotted_Spider_Mite",
    "Tomato_Target_Spot",
    "Tomato_Tomato_Yellow_Leaf_Curl_Virus",
    "Tomato_Tomato_mosaic_virus",
    "Tomato_healthy"
]

class MLService:
    def __init__(self):
        self.model = None
        self.classes = CLASSES
        self.load_model()
        self.load_classes()

    def load_classes(self):
        classes_path = os.path.join(os.path.dirname(settings.MODEL_PATH), "classes.json")
        if os.path.exists(classes_path):
            import json
            with open(classes_path, "r") as f:
                self.classes = json.load(f)
                print(f"Loaded {len(self.classes)} classes from {classes_path}")

    def load_model(self):
        """
        Loads the trained ANN model from the specified path.
        """
        if os.path.exists(settings.MODEL_PATH):
            try:
                self.model = tf.keras.models.load_model(settings.MODEL_PATH)
                print(f"Model loaded successfully from {settings.MODEL_PATH}")
            except Exception as e:
                print(f"Error loading model: {e}")
        else:
            print(f"Warning: Model not found at {settings.MODEL_PATH}. Inference will not work until trained.")

    def predict(self, processed_image: np.ndarray) -> dict:
        """
        Runs inference on the preprocessed image.
        Returns the prediction results.
        """
        if self.model is None:
            raise RuntimeError("Model is not loaded.")
        
        # Predict
        predictions = self.model.predict(processed_image, verbose=0)[0]
        
        # Get top prediction
        predicted_idx = np.argmax(predictions)
        confidence = float(predictions[predicted_idx])
        disease_name = self.classes[predicted_idx]
        
        # Get Top 3
        top3_indices = np.argsort(predictions)[-3:][::-1]
        top3 = []
        for idx in top3_indices:
            # Safely handle if we have fewer classes than 3
            if idx < len(self.classes):
                top3.append({
                    "disease": self.classes[idx],
                    "confidence": float(predictions[idx]),
                    "reason": f"Model assigned {float(predictions[idx])*100:.1f}% probability based on visual features."
                })
            
        # Probability distribution mapping
        prob_dist = {self.classes[i]: float(predictions[i]) for i in range(len(self.classes))}
        
        return {
            "disease": disease_name,
            "confidence": confidence,
            "top3": top3,
            "probability_distribution": prob_dist
        }

# Global instance
ml_service = MLService()
