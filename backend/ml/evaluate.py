import os
os.environ["TF_CPP_MIN_LOG_LEVEL"] = "3"
import tensorflow as tf
import numpy as np
import json
import matplotlib.pyplot as plt
import seaborn as sns
from sklearn.metrics import classification_report, confusion_matrix, accuracy_score, precision_score, recall_score, f1_score

from dataset_loader import load_plantvillage_dataset

import json
import os

def evaluate_model():
    model_path = "../models/best_model.keras"
    if not os.path.exists(model_path):
        print("Model not found. Train the model first.")
        return
        
    print("Loading model...")
    model = tf.keras.models.load_model(model_path)
    
    # Load dataset
    dataset_path = "C:/Users/pramo/OneDrive/Desktop/ann/PlantVillage"
    if not os.path.exists(dataset_path):
        print(f"Dataset not found at {dataset_path}")
        return
        
    _, _, test_ds, class_names = load_plantvillage_dataset(dataset_path, image_size=(128, 128), batch_size=32)
    
    classes_path = "../models/classes.json"
    if os.path.exists(classes_path):
        with open(classes_path, "r") as f:
            CLASSES = json.load(f)
    else:
        CLASSES = class_names
    
    print("Evaluating on test data...")
    # Gather true labels and predictions
    y_true = []
    y_pred = []
    
    for images, labels in test_ds:
        preds = model.predict(images, verbose=0)
        y_true.extend(np.argmax(labels.numpy(), axis=1))
        y_pred.extend(np.argmax(preds, axis=1))
        
    y_true = np.array(y_true)
    y_pred = np.array(y_pred)
    
    # Calculate metrics
    acc = accuracy_score(y_true, y_pred)
    prec_macro = precision_score(y_true, y_pred, average='macro')
    rec_macro = recall_score(y_true, y_pred, average='macro')
    f1_macro = f1_score(y_true, y_pred, average='macro')
    
    prec_weighted = precision_score(y_true, y_pred, average='weighted')
    rec_weighted = recall_score(y_true, y_pred, average='weighted')
    f1_weighted = f1_score(y_true, y_pred, average='weighted')
    
    print("\n--- Evaluation Metrics ---")
    print(f"Accuracy: {acc:.4f}")
    print(f"Macro Precision: {prec_macro:.4f} | Recall: {rec_macro:.4f} | F1: {f1_macro:.4f}")
    print(f"Weighted Precision: {prec_weighted:.4f} | Recall: {rec_weighted:.4f} | F1: {f1_weighted:.4f}")
    
    # Classification Report
    cr = classification_report(y_true, y_pred, target_names=CLASSES, output_dict=True)
    with open("../logs/classification_report.json", "w") as f:
        json.dump(cr, f, indent=4)
    print("\nClassification report saved to ../logs/classification_report.json")
    print(classification_report(y_true, y_pred, target_names=CLASSES))
    
    # Confusion Matrix
    cm = confusion_matrix(y_true, y_pred)
    plt.figure(figsize=(12, 10))
    sns.heatmap(cm, annot=True, fmt='d', cmap='Blues', xticklabels=CLASSES, yticklabels=CLASSES)
    plt.xlabel('Predicted')
    plt.ylabel('True')
    plt.title('Confusion Matrix')
    plt.xticks(rotation=45, ha='right')
    plt.tight_layout()
    plt.savefig("../logs/confusion_matrix.png")
    plt.close()
    print("Confusion matrix saved to ../logs/confusion_matrix.png")
    
    # Loss/Accuracy curves
    try:
        import pickle
        with open("../logs/history.pkl", "rb") as f:
            history = pickle.load(f)
            
        plt.figure(figsize=(12, 5))
        plt.subplot(1, 2, 1)
        plt.plot(history['accuracy'], label='Train Accuracy')
        plt.plot(history['val_accuracy'], label='Val Accuracy')
        plt.legend()
        plt.title('Accuracy Curve')
        
        plt.subplot(1, 2, 2)
        plt.plot(history['loss'], label='Train Loss')
        plt.plot(history['val_loss'], label='Val Loss')
        plt.legend()
        plt.title('Loss Curve')
        
        plt.savefig("../logs/loss_accuracy_curves.png")
        plt.close()
        print("Loss/Accuracy curves saved to ../logs/loss_accuracy_curves.png")
    except Exception as e:
        print("Could not generate training curves (history.pkl not found or invalid).")

if __name__ == "__main__":
    evaluate_model()
