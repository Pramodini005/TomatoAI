import os
os.environ["TF_CPP_MIN_LOG_LEVEL"] = "3"
import tensorflow as tf
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import Dense, Flatten, BatchNormalization, Dropout, Input
from tensorflow.keras.optimizers import Adam
from tensorflow.keras.callbacks import EarlyStopping, ModelCheckpoint, ReduceLROnPlateau, TensorBoard

from dataset_loader import load_plantvillage_dataset
from augmentation import get_data_augmentation_layers

def build_ann_model(input_shape=(128, 128, 3), num_classes=10):
    """
    Builds the ANN model exactly as specified:
    Input -> Flatten
    -> Dense(256, relu) + BatchNorm + Dropout(0.4)
    -> Dense(128, relu) + BatchNorm + Dropout(0.3)
    -> Dense(64, relu) + Dropout(0.2)
    -> Dense(num_classes, softmax)
    """
    model = Sequential([
        Input(shape=input_shape),
        # Incorporate data augmentation directly into the model for consistency
        get_data_augmentation_layers(),
        Flatten(),
        
        Dense(256, activation='relu'),
        BatchNormalization(),
        Dropout(0.4),
        
        Dense(128, activation='relu'),
        BatchNormalization(),
        Dropout(0.3),
        
        Dense(64, activation='relu'),
        Dropout(0.2),
        
        Dense(num_classes, activation='softmax')
    ])
    
    optimizer = Adam(learning_rate=0.001)
    model.compile(
        optimizer=optimizer,
        loss='categorical_crossentropy',
        metrics=['accuracy']
    )
    
    return model

def train_model():
    dataset_path = os.path.abspath(os.path.join(os.path.dirname(__file__), "../../../PlantVillage"))
    if not os.path.exists(dataset_path):
        print(f"Dataset not found at {dataset_path}. Please adjust path.")
        # Try finding it relative to current working dir
        dataset_path = os.path.abspath("../../PlantVillage")
        if not os.path.exists(dataset_path):
            dataset_path = "C:/Users/pramo/OneDrive/Desktop/ann/PlantVillage"
            
    print(f"Using dataset from: {dataset_path}")
    
    train_ds, val_ds, test_ds, class_names = load_plantvillage_dataset(dataset_path, image_size=(128, 128), batch_size=32)
    
    num_classes = len(class_names)
    print(f"Detected {num_classes} classes: {class_names}")
    
    import json
    os.makedirs("../models", exist_ok=True)
    with open("../models/classes.json", "w") as f:
        json.dump(class_names, f)
    
    model = build_ann_model(input_shape=(128, 128, 3), num_classes=num_classes)
    model.summary()
    
    os.makedirs("../logs", exist_ok=True)
    
    callbacks = [
        EarlyStopping(patience=10, restore_best_weights=True),
        ModelCheckpoint(filepath="../models/best_model.keras", save_best_only=True),
        ReduceLROnPlateau(factor=0.5, patience=5),
        TensorBoard(log_dir="../logs")
    ]
    
    print("Starting training...")
    history = model.fit(
        train_ds,
        validation_data=val_ds,
        epochs=50,
        callbacks=callbacks
    )
    print("Training complete. Model saved to ../models/best_model.keras")
    
    # Save the history to use in evaluate
    import pickle
    with open("../logs/history.pkl", "wb") as f:
        pickle.dump(history.history, f)

if __name__ == "__main__":
    train_model()
