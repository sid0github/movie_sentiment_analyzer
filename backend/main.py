from fastapi import FastAPI
from pydantic import BaseModel
import joblib
from fastapi.middleware.cors import CORSMiddleware

# Load model and vectorizer
model = joblib.load("model.joblib")
vectorizer = joblib.load("vectorizer.joblib")

# Initialize app
app = FastAPI()

# Add CORS middleware here
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # For safety, you can change to ["http://localhost:3000"]
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Request body schema
class TextInput(BaseModel):
    text: str

@app.get("/")
def read_root():
    return {"message": "Sentiment Analyzer API is running"}

@app.post("/predict")
def predict_sentiment(input_data: TextInput):
    # Transform text
    text_vector = vectorizer.transform([input_data.text])
    prediction = model.predict(text_vector)[0]

    # Map prediction to label
    sentiment = "Positive" if prediction == 1 else "Negative"

    return {
        "text": input_data.text,
        "prediction": int(prediction),
        "sentiment": sentiment
    }
