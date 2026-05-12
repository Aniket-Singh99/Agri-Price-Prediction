import pandas as pd

# Load dataset
df = pd.read_csv("Agriculture_price_dataset.csv")

# Keep only required columns
df = df[["Commodity", "Modal_Price", "Price Date"]]

# Rename columns
df.columns = ["crop", "price", "date"]

# Convert crop names to lowercase
df["crop"] = df["crop"].str.lower()

# Keep only selected crops
selected_crops = ["wheat", "rice", "tomato", "potato", "onion"]

df = df[df["crop"].isin(selected_crops)]

# Convert date column
df["date"] = pd.to_datetime(df["date"], errors="coerce")

# Remove invalid rows
df = df.dropna()

# Convert price to numeric
df["price"] = pd.to_numeric(df["price"], errors="coerce")

# Remove invalid prices
df = df[df["price"] > 0]

# Extract month from date
df["month"] = df["date"].dt.month

# Encode crop names
crop_mapping = {
    "wheat": 0,
    "rice": 1,
    "tomato": 2,
    "potato": 3,
    "onion": 4
}

df["crop_encoded"] = df["crop"].map(crop_mapping)

# Final cleaned dataset
final_df = df[["crop", "crop_encoded", "month", "price"]]

# Save cleaned dataset
final_df.to_csv("prices.csv", index=False)

print("✅ Dataset cleaned successfully")
print(final_df.head())