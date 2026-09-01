# 🚀 05. Level 2: Add LLM

## 🎯 Goal
Samajhna ki jab humein Vector DB se "matching documents" mil gaye, to ab RAG flow me LLM (ChatGPT/Llama) ka kya kaam bacha hai? Aur "Prompt Engineering" yahan kaise magic karti hai.

- "Augmented" and "Generation" (A & G) parts of RAG
- "Prompt Pattern" kya hota hai
- LLM ko context dekar answer kaise banwate hain
- Context Window limit aur Guardrails se Hallucination rokna

---

# 🔑 Important Keywords (Pehle inhe samjho)

- **Context (Sandarbh)**: Wo external documents ya facts jo humne Vector DB se abhi-abhi search karke nikale hain. (Ye open book exam ke notes hain).
- **System Prompt**: LLM ko di gayi ek master instruction jisse uski personality control hoti hai ("You are a strict bank manager").
- **Context Window**: Har LLM ki ek memory limit hoti hai (e.g., GPT-4 ki 128,000 tokens). Hum usse zyada lamba text usko padhne nahi de sakte.
- **Synthesis / Synthesizer**: Bahut saare alag-alag paragraphs ko padhkar, unka summary nikal kar ek cohesive, pyara sa human answer banana. Yahi LLM karta hai RAG me!
- **Prompt Injection / Hallucination Control**: User aur LLM ke beech strict deewar banana, taaki LLM apne man-garhant answer na likhne lage.

---

# 🧱 One-Line Mental Model

`DB ne laake de di Raw Materials (mitti aur eent). LLM master mistri hai, jo us material ko refine karke ek saaf, khubsoorat ghar (Final Answer) banata hai.`

---

# ⚙️ Detailed Breakdown: Kya hai aur Kyun hai?

Ab tak humne Level 1 me ye seekh liya hai:
1. Chunking karke Embeddings banana.
2. Vector DB me store karna.
3. User ke sawaal ka vector banake search karna aur Top-3 documents (Chunks) le aana.

**Ek minute ruko! Humein LLM ki kya zarurat hai? Hum direct wahi 3 paragraph user ko kyu nahi dikha dete?**

### 1. LLM ka Role (Kyun chahiye?)

Maan lo user ne pucha: **"Kya meri company Friday ko extra half day off deti hai?"**
Vector DB ne 2 result laake diye:
- *Chunk 1: "Monday to Thursday humara working hour 9 to 6 hai."*
- *Chunk 2: "Friday ko office 9 baje open hota hai aur 2 baje dopahar ko band hota hai."*

Agar hum seedhe ye paragraphs user ko deden (Google Search ki tarah), to user ko khud read karke math lagana padega. "Acha 9 se 2, matlab half day hua".

RAG me **LLM ka kaam hai Information "Synthesis"**. 
Hum LLM ko bolte hain: *"Bhai GPT, zara in 2 paragraphs ko padh, user ke sawaal ko samajh, aur seedha 'Yes' ya 'No' me explain kar de."*

LLM Magic karega aur boleyga:
**"Yes, Friday ko aapko half day off milta hai kyunki office dopahar 2 baje band ho jata hai."**
*(Ye hai asli AI experience! Isme Generation (G) aur Augment (A) dono use ho gaye).*

## 2. Prompt Pattern (The Magic Formula)

LLM ek machine hai. Usko ekdum strict structure me instruction deni padti hai. Is trick ko **"Prompt Engineering"** kehte hain.

RAG ka universal Prompt Pattern kuch is tarah dikhta hai:

```
You are an expert customer support agent. 
Your job is to answer the user's question using ONLY the information provided in the Context below. 
If the answer is not contained within the Context, you must say "Sorry, I don't know the answer based on the provided documents." Do not use your internal knowledge.

---
<CONTEXT>
{vector_db_se_nikale_gaye_3_chunks_yaha_paste_honge}
</CONTEXT>
---
<USER_QUESTION>
{user_ka_original_sawaal_yaha_aayega}
</USER_QUESTION>
```

### Isko break-down karte hain:

1.  `Context: {retrieved_documents}`
    - Yahan hum wo saare documents daal dete hain jo humne Vector DB se search karke nikale the.

2.  `Question: {user_query}`
    - Yahan hum user ka original sawal daal dete hain.

3.  `Answer clearly based on the provided context.`
    - Ye ek instruction hai jo LLM ko batata hai ki use sirf diye gaye context se hi jawab dena hai, apni training knowledge se nahi.

Jab ye poora text (prompt) LLM ko bheja jaata hai, to wo is instruction ko follow karke ek grounded answer generate karta hai.

## 3. Code Example (for a Non-Coder)

Socho aap `Ollama` (ek tool jisse aap apne computer par LLMs chala sakte ho) use kar rahe ho.

Pehle aap terminal me LLM (jaise `llama3`) run karte ho:
`ollama run llama3`

Ab aap usko upar wala prompt pattern bhejoge:

```
Context:
- Apple is a sweet, red fruit.
- Apples are rich in fiber and vitamin C.

---

Question:
What is an apple and what is it rich in?

---

Answer clearly based on the provided context.
```

LLM is poore text ko padhega aur output dega:

`Based on the context, an apple is a sweet, red fruit that is rich in fiber and vitamin C.`

Dekha? LLM ne koi nayi information nahi banayi, sirf diye gaye context ko use karke jawab diya. Yahi RAG ki power hai.

---

# ✅ Final Checklist

- [ ] RAG me LLM ka kaam search results ko ek final, clean answer me convert karna hai.
- [ ] Hum LLM ko ek special "Prompt Pattern" ke through context aur question dono dete hain.
- [ ] Instruction dekar hum LLM ko force karte hain ki wo sirf diye gaye context par hi depend kare.

---

# 🎯 Key Takeaway

LLM RAG system ka "reasoning engine" hai. Ye retrieved knowledge ko user ke sawal ke saath jodkar ek intelligent aur trustworthy answer banata hai. Bina LLM ke, RAG sirf ek search engine hota.

---

# 🔥 Next Step

Level 3 -> Node API (Is Python RAG service ko web app se kaise connect karein?)