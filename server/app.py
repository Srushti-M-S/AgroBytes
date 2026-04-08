# from flask import Flask, request, jsonify
# from flask_cors import CORS  
# from tensorflow.keras.models import load_model
# from PIL import Image
# from utils import get_prediction

# app = Flask(__name__)
# CORS(app)

# # Load trained model
# model = load_model("model.h5")

# @app.route("/")
# def home():
#     return "Crop Disease Detection API Running"

# @app.route("/predict", methods=["POST"])
# def predict():
#     if "file" not in request.files:
#         return jsonify({"error": "No file uploaded"})

#     file = request.files["file"]
#     image = Image.open(file)

#     result = get_prediction(model, image)

#     return jsonify(result)

# if __name__ == "__main__":
#     app.run(debug=True)
from flask import Flask, request, jsonify
from flask_cors import CORS
from pymongo import MongoClient
from datetime import datetime
import numpy as np
from PIL import Image
import tensorflow as tf
import io
import base64
from utils import get_prediction, CLASS_NAMES

app = Flask(__name__)
CORS(app)

# ─── MongoDB Connection ───────────────────────────────────────────────
client = MongoClient("mongodb://localhost:27017/")  # change URI for Atlas
db = client["crop_disease_db"]
predictions_collection = db["predictions"]

# ─── Load Model Once ─────────────────────────────────────────────────
model = tf.keras.models.load_model("model.h5")  # adjust path

# ─── Predict Route ────────────────────────────────────────────────────
@app.route("/predict", methods=["POST"])
def predict():
    if "file" not in request.files:
        return jsonify({"error": "No file uploaded"}), 400

    file = request.files["file"]
    image = Image.open(io.BytesIO(file.read())).convert("RGB")

    # Get prediction from utils.py
    result = get_prediction(model, image)

    # Convert image to base64 to store in MongoDB
    buffered = io.BytesIO()
    image.save(buffered, format="JPEG")
    img_base64 = base64.b64encode(buffered.getvalue()).decode("utf-8")

    # Build document to save
    document = {
        "name":        result["name"],
        "disease":     result["disease"],
        "treatment":   result["treatment"],
        "precautions": result["precautions"],
        "image_base64": img_base64,
        "timestamp":   datetime.utcnow()
    }

    inserted = predictions_collection.insert_one(document)

    # Return result + MongoDB ID to frontend
    return jsonify({
        **result,
        "id": str(inserted.inserted_id)
    })


# ─── History Route (all past predictions) ─────────────────────────────
@app.route("/history", methods=["GET"])
def get_history():
    records = list(predictions_collection.find().sort("timestamp", -1))
    for r in records:
        r["_id"] = str(r["_id"])
        r["timestamp"] = r["timestamp"].strftime("%d %b %Y, %I:%M %p")
    return jsonify(records)


# ─── Delete a Record ──────────────────────────────────────────────────
@app.route("/history/<id>", methods=["DELETE"])
def delete_record(id):
    from bson import ObjectId
    predictions_collection.delete_one({"_id": ObjectId(id)})
    return jsonify({"message": "Deleted successfully"})


if __name__ == "__main__":
    app.run(debug=True, port=5000)