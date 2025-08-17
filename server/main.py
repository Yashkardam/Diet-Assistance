import os
from dotenv import load_dotenv
from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
import google.generativeai as genai

# Load environment variables
load_dotenv()

# Set up the Gemini API with latest version
genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

# Use the correct model name for latest SDK
model = genai.GenerativeModel("models/gemini-1.5-pro-latest")

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class DietEntry(BaseModel):
    goal: str
    meals_today: str

@app.post("/analyze")
async def analyze_diet(entry: DietEntry):
    prompt = f"""
    User goal: {entry.goal}
    Meals today: {entry.meals_today}

    Based on this, what should the user avoid or eat next? Suggest specific food or habits for the rest of the day.
    """

    try:
        response = model.generate_content(prompt)
        return {"suggestion": response.text}
    except Exception as e:
        return {"suggestion": f"Server Error: {str(e)}"}
    
