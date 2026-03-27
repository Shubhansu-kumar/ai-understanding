# 🚀 Local RAG Chatbot — Step 1 (LLM Setup)

## 🎯 Goal
Run a **local LLM (AI model)** on your machine (Mac M4 Air).

---

# 🧠 Core Concepts

## Ollama
- Runtime / engine
- Runs LLM models locally

## Llama 3.1
- The actual AI model
- Generates answers

---

# 🧱 Architecture

User → Ollama → Llama3.1 → Response

---

# ⚙️ Step 1.1 — Install Ollama

```bash
brew install ollama
```

Check version:
```bash
ollama --version
```

---

# ▶️ Step 1.2 — Start Server

```bash
ollama serve
```

- Starts the local server
- Runs on: http://localhost:11434

---

# 🤖 Step 1.3 — Run Model

```bash
ollama run llama3.1:8b
```

### Notes:
- First run downloads the model (~4–5GB)
- 8B = 8 billion parameters
- Good fit for Mac M-series

---

# 💬 Step 1.4 — Test Chat

Type in terminal:
```
What is RAG?
```

If you get an answer → ✅ Success

---

# ⚡ Step 1.5 — API Test (Important)

```bash
curl http://localhost:11434/api/generate -d '{
  "model": "llama3.1:8b",
  "prompt": "Explain AI simply"
}'
```

---

# 🧠 Behind the Scenes

1. User sends a prompt  
2. Ollama receives the request  
3. The model processes the input  
4. A response is generated  

---

# 🧱 Final Checklist

- [ ] Ollama installed  
- [ ] Server running  
- [ ] Model downloaded  
- [ ] Chat working  

---

# 🎯 Key Takeaway

- Ollama = engine  
- Llama3.1 = brain  
- Together = local AI system  

---

# 🔥 Next Step

Step 2 → Embeddings (Text → Vector)

This is where RAG actually begins.
