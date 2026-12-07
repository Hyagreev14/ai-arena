import os
from datetime import datetime, timezone

import requests
from flask import Flask, jsonify, render_template

app = Flask(__name__)
OLLAMA_BASE_URL = os.getenv("OLLAMA_BASE_URL", "http://localhost:11434").rstrip("/")
REQUEST_TIMEOUT = 3


def get_ollama_status():
    """Return Ollama availability and locally installed model names."""
    try:
        response = requests.get(f"{OLLAMA_BASE_URL}/api/tags", timeout=REQUEST_TIMEOUT)
        response.raise_for_status()
        payload = response.json()
        models = [
            {
                "name": model.get("name", "unknown"),
                "size": model.get("size", 0),
                "modified_at": model.get("modified_at"),
            }
            for model in payload.get("models", [])
        ]
        return {"online": True, "models": models, "error": None}
    except requests.RequestException:
        return {
            "online": False,
            "models": [],
            "error": "Ollama is not responding. Start Ollama and refresh this panel.",
        }
    except ValueError:
        return {
            "online": False,
            "models": [],
            "error": "Ollama returned an unreadable response.",
        }


@app.get("/")
def dashboard():
    return render_template("index.html")


@app.get("/api/health")
def health():
    return jsonify(
        {
            "status": "ok",
            "app": "AI Arena",
            "timestamp": datetime.now(timezone.utc).isoformat(),
        }
    )


@app.get("/api/status")
def status():
    ollama = get_ollama_status()
    return jsonify(
        {
            "app": "online",
            "ollama": "online" if ollama["online"] else "offline",
            "models": ollama["models"],
            "error": ollama["error"],
        }
    )


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=int(os.getenv("PORT", "5000")), debug=True)
