from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
import joblib

app = Flask(__name__)
CORS(app)

# ================= LOAD MODEL =================
model = joblib.load("model.pkl")

# ================= LOAD DATASET =================
df = pd.read_csv("prices.csv")

# ================= HOME ROUTE =================
@app.route("/")
def home():
    return "AgriPredict Flask API Running"

# ================= CURRENT PRICE API =================
@app.route("/current-price", methods=["POST"])
def current_price():

    data = request.json

    crop_map_reverse = {
        0: "wheat",
        1: "rice",
        2: "tomato",
        3: "potato",
        4: "onion"
    }

    crop_name = crop_map_reverse.get(data["crop"])

    city = data.get("city", "Delhi")

    # 🔥 Temporary live prices
    live_prices = {
        "wheat": 2450,
        "rice": 3200,
        "tomato": 1800,
        "potato": 1400,
        "onion": 2100
    }

    return jsonify({
        "crop": crop_name,
        "city": city,
        "current_price": live_prices[crop_name]
    })

# ================= PREDICT PRICE API =================
@app.route("/predict", methods=["POST"])
def predict():

    data = request.json

    crop = data["crop"]
    month = data["month"]

    prediction = model.predict([[crop, month]])

    predicted_price = round(float(prediction[0]), 2)

    # Get crop history from dataset
    history_df = df[df["crop_encoded"] == crop]

    monthly_avg = (
        history_df.groupby("month")["price"]
        .mean()
        .reindex(range(1, 13), fill_value=0)
    )

    history = monthly_avg.tolist()

    return jsonify({
        "predicted_price": predicted_price,
        "history": history
    })

# ================= RUN SERVER =================
if __name__ == "__main__":
    app.run(debug=True)