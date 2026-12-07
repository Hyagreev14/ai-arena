const modelGrid = document.querySelector("#model-grid");
const modelCount = document.querySelector("#model-count");
const arenaStatus = document.querySelector("#arena-status");
const arenaStatusNote = document.querySelector("#arena-status-note");
const modelMessage = document.querySelector("#model-message");
const connection = document.querySelector(".connection");
const connectionLabel = document.querySelector("#connection-label");
const refreshButton = document.querySelector("#refresh-button");

function formatSize(bytes) {
  if (!bytes) return "Size unavailable";
  const gb = bytes / (1024 ** 3);
  return gb >= 1 ? `${gb.toFixed(1)} GB` : `${(bytes / (1024 ** 2)).toFixed(0)} MB`;
}

function renderModels(models) {
  modelCount.textContent = models.length;
  if (!models.length) {
    modelGrid.innerHTML = '<div class="empty-state">No models found yet.<br>Pull one in your terminal, for example:<br><code>ollama pull qwen2.5-coder:3b</code></div>';
    modelMessage.textContent = "Once a model is installed, it will appear here automatically.";
    return;
  }

  modelGrid.innerHTML = models.map((model) => `
    <article class="model-card">
      <span class="model-ready">READY</span>
      <div class="model-top">
        <div class="model-icon">⬡</div>
        <div class="model-name">${escapeHtml(model.name)}</div>
      </div>
      <div class="model-meta">OLLAMA MODEL · ${formatSize(model.size)}</div>
    </article>
  `).join("");
  modelMessage.textContent = "These models are installed locally and ready for the next milestone.";
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[char]);
}

async function refreshStatus() {
  refreshButton.disabled = true;
  refreshButton.innerHTML = "<span>↻</span> Checking…";
  try {
    const response = await fetch("/api/status", { cache: "no-store" });
    if (!response.ok) throw new Error("Status request failed");
    const data = await response.json();
    const online = data.ollama === "online";
    connection.classList.toggle("online", online);
    connection.classList.toggle("offline", !online);
    connectionLabel.textContent = online ? "Ollama connected" : "Ollama offline";
    arenaStatus.textContent = online ? "READY" : "OFFLINE";
    arenaStatusNote.textContent = online ? "Local runtime detected" : "Start Ollama to connect";
    renderModels(data.models || []);
    if (!online) modelMessage.textContent = data.error || "Could not connect to Ollama.";
  } catch (error) {
    connection.classList.add("offline");
    connectionLabel.textContent = "Backend unavailable";
    arenaStatus.textContent = "OFFLINE";
    arenaStatusNote.textContent = "Start the AI Arena server";
    modelCount.textContent = "—";
    modelGrid.innerHTML = '<div class="empty-state">Could not reach the AI Arena backend.<br>Start it with <code>python app.py</code>.</div>';
    modelMessage.textContent = "";
  } finally {
    refreshButton.disabled = false;
    refreshButton.innerHTML = "<span>↻</span> Refresh models";
  }
}

refreshButton.addEventListener("click", refreshStatus);
refreshStatus();
