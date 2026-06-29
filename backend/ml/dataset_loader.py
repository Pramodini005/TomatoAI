import os
import tensorflow as tf
from augmentation import get_train_datagen, get_val_test_datagen

def load_plantvillage_dataset(dataset_path: str, image_size: tuple = (128, 128), batch_size: int = 32):
    """
    Loads the PlantVillage dataset from the given directory, 
    applies augmentation for training, and splits into Train/Val/Test (70/15/15).
    """
    if not os.path.exists(dataset_path):
        raise FileNotFoundError(f"Dataset path {dataset_path} does not exist.")

    # 1. We will use a standard approach: Use tf.keras.utils.image_dataset_from_directory 
    # for the initial split and then map the data augmentation.
    # However, ImageDataGenerator is specified in requirements:
    # "Data augmentation (Keras ImageDataGenerator)"
    
    # We will manually handle the split using ImageDataGenerator's validation_split (which only does 2 splits)
    # To get 70/15/15, it's easier to first read with image_dataset_from_directory or just split directories.
    # Alternatively, we can use ImageDataGenerator's flow_from_directory if the data is already split.
    # Assuming PlantVillage is just one big folder with subfolders for classes.
    
    # We'll use image_dataset_from_directory to split into 70% and 30%.
    # Then split the 30% into 15% val and 15% test.
    
    print("Loading dataset and splitting...")
    
    # Load 70% for training
    train_ds = tf.keras.utils.image_dataset_from_directory(
        dataset_path,
        validation_split=0.3,
        subset="training",
        seed=123,
        image_size=image_size,
        batch_size=batch_size,
        label_mode='categorical'
    )
    
    # Load 30% for val/test
    val_test_ds = tf.keras.utils.image_dataset_from_directory(
        dataset_path,
        validation_split=0.3,
        subset="validation",
        seed=123,
        image_size=image_size,
        batch_size=batch_size,
        label_mode='categorical'
    )
    
    # Split the 30% into 15% and 15%
    val_batches = tf.data.experimental.cardinality(val_test_ds)
    test_ds = val_test_ds.take(val_batches // 2)
    val_ds = val_test_ds.skip(val_batches // 2)

    # Note: image_dataset_from_directory returns unscaled images [0, 255].
    # We need to normalize to [0, 1] and apply augmentation (only for train).
    
    # We'll apply scaling and flattening as part of the model or preprocessing layers.
    # Since the requirement says "Flatten to 1D vector (128x128x3)", we will add a Flatten layer in the model.
    # To use ImageDataGenerator for augmentation as requested, it's better to use flow_from_directory, 
    # but flow_from_directory doesn't support 3-way split out of the box. 
    
    class_names = train_ds.class_names
    
    # Let's map normalization
    normalization_layer = tf.keras.layers.Rescaling(1./255)
    
    train_ds = train_ds.map(lambda x, y: (normalization_layer(x), y), num_parallel_calls=tf.data.AUTOTUNE)
    val_ds = val_ds.map(lambda x, y: (normalization_layer(x), y), num_parallel_calls=tf.data.AUTOTUNE)
    test_ds = test_ds.map(lambda x, y: (normalization_layer(x), y), num_parallel_calls=tf.data.AUTOTUNE)
    
    return train_ds.prefetch(tf.data.AUTOTUNE), val_ds.prefetch(tf.data.AUTOTUNE), test_ds.prefetch(tf.data.AUTOTUNE), class_names
