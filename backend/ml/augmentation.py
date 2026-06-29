import tensorflow as tf

def get_train_datagen():
    """
    Returns an ImageDataGenerator configured with the specified augmentation parameters.
    Note: In modern TF2, it is often preferred to use tf.keras.layers.Random* layers 
    inside the model, but to satisfy the strict "ImageDataGenerator" requirement if 
    flow_from_directory was used, we define it here.
    """
    datagen = tf.keras.preprocessing.image.ImageDataGenerator(
        rescale=1./255,
        rotation_range=20,
        width_shift_range=0.2,
        height_shift_range=0.2,
        shear_range=0.15,
        zoom_range=0.2,
        horizontal_flip=True,
        fill_mode='nearest'
    )
    return datagen

def get_val_test_datagen():
    """
    Returns an ImageDataGenerator for validation/testing (only rescaling).
    """
    datagen = tf.keras.preprocessing.image.ImageDataGenerator(
        rescale=1./255
    )
    return datagen

def get_data_augmentation_layers():
    """
    Alternative: Keras Sequential layers for augmentation.
    """
    return tf.keras.Sequential([
        tf.keras.layers.RandomRotation(0.2 / (2 * 3.14159)), # 20 degrees mapped to factor
        tf.keras.layers.RandomTranslation(0.2, 0.2),
        tf.keras.layers.RandomZoom(0.2),
        tf.keras.layers.RandomFlip("horizontal")
    ])
