import cv2
import numpy as np
from app.config import settings

def process_image(file_bytes: bytes) -> np.ndarray:
    """
    Reads an image from bytes, decodes it, resizes it, and normalizes it.
    """
    # 1. Read image from bytes
    nparr = np.frombuffer(file_bytes, np.uint8)
    img = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
    
    if img is None:
        raise ValueError("Invalid image file.")

    # 2. BGR to RGB
    img = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
    
    # 3. Resize to 128x128 (configurable via .env)
    img = cv2.resize(img, (settings.IMAGE_SIZE, settings.IMAGE_SIZE))
    
    # 4. Normalize pixel values to [0, 1]
    img = img.astype(np.float32) / 255.0
    
    return img

def prepare_for_inference(img: np.ndarray) -> np.ndarray:
    """
    Adds batch dimension. (Expected shape: 1, 128, 128, 3)
    """
    batched = np.expand_dims(img, axis=0)
    return batched
