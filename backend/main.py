from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
import requests

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:3001"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class Message(BaseModel):
    message: str

@app.post("/chat")
def chat(data: Message):

    user_message = data.message

    try:
        ollama_res = requests.post(
            "http://localhost:11434/api/chat",
            json={
                "model": "llama3",
                "messages": [
                    {
                        "role": "user",
                        "content": user_message,
                    }
                ],
                "stream": False,
            },
            timeout=60,
        )

        ollama_res.raise_for_status()
        payload = ollama_res.json()
        content = payload.get("message", {}).get("content")

        if not isinstance(content, str) or not content.strip():
            return {"response": "Error: Ollama returned an empty response."}

        return {"response": content}
    except requests.exceptions.RequestException:
        return {"response": "Error: Unable to reach Ollama at http://localhost:11434. Is it running?"}
    except ValueError:
        return {"response": "Error: Ollama returned invalid JSON."}