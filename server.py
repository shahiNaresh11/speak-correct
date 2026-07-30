# pyrefly: ignore [missing-import]
import torch
# pyrefly: ignore [missing-import]
from fastapi import FastAPI
# pyrefly: ignore [missing-import]
from fastapi.middleware.cors import CORSMiddleware
# pyrefly: ignore [missing-import]
from pydantic import BaseModel
# pyrefly: ignore [missing-import]
from transformers import AutoModelForSeq2SeqLM, AutoTokenizer

# 1. Initialize API
app = FastAPI(title="SpeakCorrect API")

# Allow your web frontend to communicate with this API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins (update this for production)
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 2. Load your model from Hugging Face
MODEL_ID = "nareshshahi/speakCorrect"
print(f"Loading model {MODEL_ID}...")

tokenizer = AutoTokenizer.from_pretrained(MODEL_ID)
model = AutoModelForSeq2SeqLM.from_pretrained(MODEL_ID)

# Use GPU if available, otherwise CPU
device = "cuda" if torch.cuda.is_available() else "cpu"
model = model.to(device)


# 3. Define the data format
class TextRequest(BaseModel):
    text: str


@app.post("/correct")
def correct_grammar(request: TextRequest):
    # Format input with prefix expected by T5 model
    input_text = f"grammar: {request.text}"
    inputs = tokenizer(input_text, return_tensors="pt").to(device)

    # Generate correction
    outputs = model.generate(
        **inputs,
        max_length=128,
        num_beams=2,
        early_stopping=True,
    )

    # Decode and return
    corrected_text = tokenizer.decode(outputs[0], skip_special_tokens=True)
    
    return {
        "original": request.text,
        "corrected": corrected_text
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run("server:app", host="127.0.0.1", port=8000, reload=True)

