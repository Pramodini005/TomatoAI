import tensorflow as tf
import numpy as np
import cv2
import uuid
import os
from app.config import settings

def generate_saliency_map_ann(model, img_array, class_index):
    """
    Since this is a strict ANN (Dense layers only), traditional Grad-CAM 
    (which relies on spatial feature maps from Convolutional layers) does not apply.
    Instead, we use a basic Saliency Map approach: computing the gradient of the 
    target class output with respect to the input image to see which pixels 
    influenced the decision the most.
    """
    # Create a tensor from the input image (already flattened for the model)
    img_tensor = tf.convert_to_tensor(img_array, dtype=tf.float32)
    
    with tf.GradientTape() as tape:
        tape.watch(img_tensor)
        # Forward pass
        predictions = model(img_tensor)
        # Get the prediction for the target class
        target_class_pred = predictions[:, class_index]
    
    # Calculate gradients of the target class with respect to the input
    gradients = tape.gradient(target_class_pred, img_tensor)
    
    # Reshape the 1D gradients back to 2D image shape (128x128x3)
    # Assuming batch size is 1, so index 0
    grad_reshaped = tf.reshape(gradients[0], (settings.IMAGE_SIZE, settings.IMAGE_SIZE, 3))
    
    # Take absolute values and maximum across color channels to get a single heatmap channel
    heatmap = tf.reduce_max(tf.abs(grad_reshaped), axis=-1).numpy()
    
    # Normalize the heatmap between 0 and 1
    if np.max(heatmap) > 0:
        heatmap = heatmap / np.max(heatmap)
    else:
        heatmap = np.zeros_like(heatmap)
        
    return heatmap

def save_heatmap(heatmap, original_img, output_dir="public/heatmaps"):
    """
    Applies the heatmap as an overlay on the original image and saves it.
    """
    os.makedirs(output_dir, exist_ok=True)
    
    # original_img is [0, 1] RGB, shape (128, 128, 3)
    # Convert back to [0, 255] uint8 BGR for cv2
    img_uint8 = (original_img * 255).astype(np.uint8)
    img_bgr = cv2.cvtColor(img_uint8, cv2.COLOR_RGB2BGR)
    
    # Convert heatmap to uint8
    heatmap_uint8 = (heatmap * 255).astype(np.uint8)
    
    # Apply Jet colormap
    colormap = cv2.applyColorMap(heatmap_uint8, cv2.COLORMAP_JET)
    
    # Superimpose
    superimposed_img = cv2.addWeighted(img_bgr, 0.6, colormap, 0.4, 0)
    
    # Save
    filename = f"{uuid.uuid4()}.png"
    filepath = os.path.join(output_dir, filename)
    cv2.imwrite(filepath, superimposed_img)
    
    return f"/api/predict/heatmap/{filename}"
