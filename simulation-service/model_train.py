import pandas as pd
from sklearn.ensemble import RandomForestRegressor
import pickle

# Load dataset (download manually from UCI ML repo and place in this folder)
# Dataset link: https://archive.ics.uci.edu/ml/datasets/Energy+efficiency
df = pd.read_excel("ENB2012_data.xlsx")

# Features = first 8 columns
X = df.iloc[:, :-2]   # relative compactness, surface area, wall area, roof area, etc.
# Target = Heating Load (Y1) → we use it as proxy for process "efficiency"
y = df["Y1"]

# Train ML model
model = RandomForestRegressor(n_estimators=100, random_state=42)
model.fit(X, y)

# Save trained model
with open("saved_model.pkl", "wb") as f:
    pickle.dump(model, f)

print("✅ Model trained on Energy Efficiency dataset and saved as saved_model.pkl")
