from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
import joblib

app = Flask(__name__)

# Enable CORS
CORS(app)

# ===================== LOAD MODEL =====================
model = joblib.load("model.pkl")

# ===================== LOAD DATASET =====================
df = pd.read_csv("prices.csv")

# ===================== HOME ROUTE =====================
@app.route("/")
def home():
    return "AgriPredict Flask API Running ✅"

# ===================== PREDICTION ROUTE =====================
@app.route("/predict", methods=["POST"])
def predict():

    try:

        # Get JSON data
        data = request.get_json()

        crop = data["crop"]
        month = data["month"]

        # ===================== PREDICT =====================
        prediction = model.predict([[crop, month]])

        predicted_price = round(float(prediction[0]), 2)

        # ===================== HISTORICAL DATA =====================
        history = (
            df[df["crop_encoded"] == crop]
            .sort_values("month")
            ["price"]
            .head(12)
            .tolist()
        )

        # If less than 12 values exist
        if len(history) < 12:

            last_price = predicted_price

            while len(history) < 12:
                history.append(last_price)

        # ===================== RESPONSE =====================
        return jsonify({

            "predicted_price": predicted_price,

            "history": history

        })

    except Exception as e:

        return jsonify({

            "error": str(e)

        })

# ===================== RUN APP =====================
if __name__ == "__main__":

    app.run(debug=True)