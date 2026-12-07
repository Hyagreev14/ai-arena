# AI Arena

A local-first AI tournament platform where models compete in coding, reasoning, debugging and creative challenges.

AI Arena runs locally on your machine. The first milestone is a Flask dashboard that detects your Ollama models and provides a clean foundation for running matches.

## Current status

**Milestone 0 — Dashboard foundation**

- Flask web app
- Dark tournament dashboard
- Ollama connection and installed-model detection
- Health/status API
- Responsive layout

Match execution, judging, ratings and replay history are planned next.

## Requirements

- Python 3.10+
- [Ollama](https://ollama.com/) installed and running
- At least one model pulled in Ollama

Suggested starter models:

```bash
ollama pull qwen2.5-coder:3b
ollama pull llama3.2:3b
```

## Run on Windows

Open PowerShell in the project folder:

```powershell
py -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
py app.py
```

Then open http://127.0.0.1:5000.

If PowerShell blocks activation, use the venv Python directly:

```powershell
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe app.py
```

## Run on Linux / WSL

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
python app.py
```

## Configuration

Set `OLLAMA_BASE_URL` if Ollama is not using its default address (`http://localhost:11434`).

The dashboard is local-only by default. Do not expose the Flask development server to the public internet.

## Project structure

```
ai-arena/
├── app.py
├── requirements.txt
├── templates/
│   └── index.html
└── static/
    ├── app.js
    └── style.css
``

## Roadmap

- [x] Flask dashboard foundation
- [x] Ollama model detection
- [ ] Create and run a match
- [ ] Sequential model execution for low-memory systems
- [ ] Gemini judging
- [ ] Match history and replay
- [ ] Elo-style leaderboard
- [ ] Desktop wrapper (Tauri, later)

## License

MIT
