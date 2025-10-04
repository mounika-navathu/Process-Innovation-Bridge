import pandas as pd
from sklearn.ensemble import RandomForestRegressor
import pickle

df = pd.read_excel("ENB2012_data.xlsx")
X = df.iloc[:, :-2]
y = df["Y1"]

model = RandomForestRegressor(n_estimators=100, random_state=42)
model.fit(X, y)

with open("saved_model.pkl", "wb") as f:
    pickle.dump(model, f)

print("✅ Model trained on Energy Efficiency dataset and saved as saved_model.pkl")
