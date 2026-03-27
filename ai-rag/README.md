

# 🚀 Local RAG Chatbot — Step 1 (LLM Setup)

## 🎯 Goal
Apne machine par **local LLM (AI model)** chalana hai, especially Mac M4 Air par.

---

# 🧠 Core Concepts

## Ollama
- Runtime / engine
- Local machine par LLM models chalata hai

## Llama 3.1
- Actual AI model
- Answers generate karta hai

---

# 🧱 Architecture

User → Ollama → Llama3.1 → Response

---

# ⚙️ Step 1.1 — Install Ollama

```bash
brew install ollama
```

Version check karo:
```bash
ollama --version
```

---

# ▶️ Step 1.2 — Start Server

```bash
ollama serve
```

- Local server start hota hai
- Ye is URL par run karta hai: http://localhost:11434

---

# 🤖 Step 1.3 — Run Model

```bash
ollama run llama3.1:8b
```

### Notes:
- First time model download hoga (~4–5GB)
- 8B ka matlab 8 billion parameters
- Mac M-series ke liye ye kaafi practical choice hai

---

# 💬 Step 1.4 — Test Chat

Terminal me likho:
```
What is RAG?
```

Agar answer mil gaya to → ✅ setup successful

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

1. User prompt bhejta hai  
2. Ollama request receive karta hai  
3. Model input process karta hai  
4. Response generate hota hai  

---

# 🧱 Final Checklist

- [ ] Ollama install ho gaya  
- [ ] Server run ho raha hai  
- [ ] Model download ho gaya  
- [ ] Chat kaam kar rahi hai  

---

# 🎯 Key Takeaway

- Ollama = engine  
- Llama3.1 = brain  
- Dono milkar local AI system banate hain  

---

# 🔥 Next Step

Step 2 → Embeddings (Text → Vector)

Yahin se actual RAG flow start hota hai.
