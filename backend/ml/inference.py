import os
os.environ["TF_CPP_MIN_LOG_LEVEL"] = "3"
import tensorflow as tf
import numpy as np
import cv2
import argparse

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

def load_and_preprocess_image(image_path, target_size=(128, 128)):
    img = cv2.imread(image_path)
    if img is None:
        raise ValueError(f"Could not read image: {image_path}")
    img = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
    img = cv2.resize(img, target_size)
    img = img.astype(np.float32) / 255.0
    return np.expand_dims(img, axis=0)

def main():
    parser = argparse.ArgumentParser(description="Standalone Inference Module")
    parser.add_argument("--image", required=True, help="Path to the image file")
    parser.add_argument("--model", default="../models/best_model.keras", help="Path to model")
    args = parser.parse_args()

    if not os.path.exists(args.model):
        print(f"Error: Model not found at {args.model}")
        return

    print("Loading model...")
    model = tf.keras.models.load_model(args.model)

    print(f"Processing image: {args.image}")
    img_array = load_and_preprocess_image(args.image)

    preds = model.predict(img_array, verbose=0)[0]
    predicted_idx = np.argmax(preds)
    
    print("\n--- Prediction Results ---")
    print(f"Predicted Class: {CLASSES[predicted_idx]}")
    print(f"Confidence: {preds[predicted_idx]*100:.2f}%\n")
    
    print("Top 3 Predictions:")
    top3_indices = np.argsort(preds)[-3:][::-1]
    for idx in top3_indices:
        print(f"  {CLASSES[idx]}: {preds[idx]*100:.2f}%")

if __name__ == "__main__":
    main()
