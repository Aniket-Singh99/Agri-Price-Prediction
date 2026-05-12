import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
from sklearn.metrics import mean_absolute_error
import joblib

# Load cleaned dataset
df = pd.read_csv("prices.csv")

# Features
X = df[["crop_encoded", "month"]]

# Target
y = df["price"]

# Split dataset
X_train, X_test, y_train, y_test = train_test_split(
    X, y,
    test_size=0.2,
    random_state=42
)

# Create model
model = RandomForestRegressor(
    n_estimators=100,
    random_state=42
)

# Train model
model.fit(X_train, y_train)

# Predictions
predictions = model.predict(X_test)

# Accuracy
mae = mean_absolute_error(y_test, predictions)

print("✅ Model trained successfully")
print("Mean Absolute Error:", mae)

# Save model
joblib.dump(model, "model.pkl")

print("✅ model.pkl saved")