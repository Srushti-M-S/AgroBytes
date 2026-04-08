import numpy as np
from PIL import Image

# Class labels (IMPORTANT: must match training order)
CLASS_NAMES = [
    'Potato___Early_blight',
    'Potato___healthy',
    'Tomato_Late_blight',
    'Tomato_healthy'
]

# Disease info database
disease_info = {
    "Potato___Early_blight": {
        "name": "Potato",
        "disease": "Early Blight",
        "treatment": "Use Mancozeb spray",
        "precautions": "Crop rotation recommended"
    },
    "Potato___healthy": {
        "name": "Potato",
        "disease": "Healthy",
        "treatment": "No treatment needed",
        "precautions": "Proper fertilization"
    },
    "Tomato_Late_blight": {
        "name": "Tomato",
        "disease": "Late Blight",
        "treatment": "Apply fungicides like chlorothalonil",
        "precautions": "Avoid wet leaves"
    },
    "Tomato_healthy": {
        "name": "Tomato",
        "disease": "Healthy",
        "treatment": "No treatment needed",
        "precautions": "Maintain irrigation"
    }
}

def preprocess_image(image):
    image = image.resize((224, 224))
    image = np.array(image) / 255.0
    image = np.expand_dims(image, axis=0)
    return image

def get_prediction(model, image):
    processed = preprocess_image(image)
    predictions = model.predict(processed)

    class_index = np.argmax(predictions)
    label = CLASS_NAMES[class_index]

    if label not in disease_info:
        return {
            "name": label.split("_")[0],
            "disease": label,
            "treatment": "No data available",
            "precautions": "No data available"
        }
    return disease_info[label]