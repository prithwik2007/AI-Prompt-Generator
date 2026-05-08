from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv
import google.generativeai as genai
import os

from prompt_engine import SYSTEM_PROMPT

# Load environment variables
load_dotenv()
print(os.getenv("GEMINI_API_KEY"))

# Configure Gemini API
genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

# Gemini model
model = genai.GenerativeModel("gemini-2.5-flash")

# FastAPI app
app = FastAPI()

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Request model
class PromptRequest(BaseModel):
    idea: str

# Home route
@app.get("/")
def home():
    return {
        "message": "AI Prompt Generator API Running"
    }

# Generate Prompt Route
@app.post("/generate-prompt")
def generate_prompt(data: PromptRequest):

    try:

        final_input = f"""
        {SYSTEM_PROMPT}

        USER PROJECT IDEA:
        {data.idea}
        """

        response = model.generate_content(final_input)

        generated_prompt = response.text

        return {
            "generated_prompt": generated_prompt
        }

    except Exception as e:

        return {
            "error": str(e)
        }