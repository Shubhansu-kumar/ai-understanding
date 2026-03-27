# 🚀 06. LLM Runtime, Transformer, Tokens, Logits, and Context Window

## 🎯 Goal
LLM ke andar text se token generation tak ka internal runtime samajhna:

- model aur LLM me difference
- transformer ka kaam
- logits, softmax, sampling, aur context window ka flow

---

# 🧠 Core Concepts

- `LLM` = language-focused model
- `Transformer` = core architecture
- `Token` = processing unit
- `Logits + Softmax` = next-token scoring
- `Context Window` = visible token budget

---

# 🧱 Runtime Flow

`Text -> Tokens -> Embeddings -> Transformer -> Logits -> Softmax -> Sampling -> Next Token`

---

# ⚙️ Detailed Breakdown

## 1. Model aur LLM me difference kya hai?

`Model` ek general term hai.

Examples:

- image model
- speech model
- recommendation model
- language model

`LLM` = Large Language Model

Ye model ka specific type hai jo text samajhne aur generate karne ke liye bana hota hai.

Examples:

- GPT
- Claude
- Gemini
- Llama

One-line:

`Har LLM ek model hai, par har model LLM nahi hota.`

## 2. Transformer kya hota hai?

Transformer ek neural network architecture hai jo tokens ke beech relationships samajh kar next token predict karta hai.

### Terms first

#### Neural network

Math-based model jo patterns learn karta hai.

#### Architecture

Model ka design / structure.

#### Token

Text ka processing unit.

### Transformer ka basic kaam

`tokens -> relationships -> next-token probabilities`

### Kyun important tha?

Purane models me:

- long context weak tha
- training slow thi
- parallelization hard thi

Transformer ne improve kiya:

- attention
- parallel processing
- long-range dependency handling

One-line:

`Transformer LLM ka core engine hota hai.`

## 3. Token kya hota hai?

Token = text ka chhota processing unit jo model use karta hai.

Important:

- token word ke equal nahi hota
- token character ke equal bhi nahi hota

Example:

`I love ChatGPT`

Ye 1 word = 1 token zaroori nahi hota.

Hinglish aur mixed language me tokenization aur bhi irregular ho sakti hai.

One-line:

`AI text nahi, tokens process karta hai.`

## 4. Runtime pipeline: text se next token tak

### 4.1 Tokenization

Input text tokens me break hota hai.

Example:

`Token kya hota hai?`

Conceptually:

`["Token", " kya", " hota", " hai", "?"]`

### 4.2 Token IDs

Har token ka internal integer ID hota hai.

### 4.3 Embeddings

Token ID ko dense vector me convert kiya jata hai.

Example conceptual vector:

`[0.12, -0.44, 0.31, ...]`

Embedding text ko mathematical representation me convert karta hai.

### 4.4 Positional embeddings

Transformer ko word order naturally pata nahi hota, isliye position information add hoti hai.

Example intuition:

- `Ram ne aam khaya`
- `aam ne Ram khaya`

Same words hone ke baad bhi meaning order se change hota hai.

### 4.5 Self-attention

Har token decide karta hai ki dusre kin tokens ko kitna dekhna hai.

Example:

Sentence:

`The cat sat on the mat because it was tired`

`it` ko samajhne ke liye model `cat` pe zyada focus kar sakta hai.

### 4.6 Multi-head attention

Multiple attention heads parallel me different patterns pakad sakte hain:

- grammar
- subject-object relation
- topic continuity
- long-range references

### 4.7 Feed-forward layers

Attention ke baad token representations ko aur transform kiya jata hai.

### 4.8 Layer stacking

Yeh process multiple transformer layers me repeat hota hai.

## 5. Logits kya hote hain?

Logits = raw scores jo model har possible next token ke liye nikalta hai.

Example:

- token A -> 2.4
- token B -> -1.1
- token C -> 5.2
- token D -> 0.8

Important:

- logits probabilities nahi hote
- ye preference scores hote hain

## 6. Softmax kya hota hai?

Softmax logits ko probabilities me convert karta hai.

Example:

Logits:

- A -> 2.0
- B -> 1.0
- C -> 0.5

Softmax ke baad:

- A -> 0.62
- B -> 0.23
- C -> 0.15

Ab probabilities ka total 1 hota hai.

One-line:

`Logits raw scores hote hain, softmax unko probabilities me badalta hai.`

## 7. Sampling yahan kahan fit hoti hai?

Micro-flow:

`transformer -> logits -> softmax -> probabilities -> sampling -> next token`

Sampling probability distribution me se actual next token choose karti hai.

## 8. Temperature ka internal role

Temperature probability distribution ko influence karti hai.

### Low temperature

- sharper distribution
- high-probability token aur dominate karta hai

### High temperature

- flatter distribution
- low-probability options ko bhi chance milta hai

## 9. Autoregressive loop

Ek token choose hota hai, phir woh output ka part ban jata hai, phir model next token predict karta hai.

Loop:

`tokens -> transformer -> logits -> probabilities -> sampling -> next token -> repeat`

Yeh tab tak chalta hai jab tak:

- response complete ho
- stop token mil jaye
- token limit aa jaye

## 10. Context window kya hota hai?

Context window = max tokens jo model ek request me dekh sakta hai.

Isme include hota hai:

- system prompt
- conversation history
- current prompt
- tool results
- generated output

Example:

- system prompt -> 500 tokens
- history -> 3000
- user prompt -> 100
- response -> 500

Total:

`4100 tokens`

## 11. Context window limit kyun hoti hai?

Self-attention ka compute cost roughly `O(n^2)` grow karta hai.

Matlab:

- tokens zyada
- pairwise comparisons zyada
- compute zyada

Isliye context window limited hoti hai.

## 12. Context limit cross hone par kya hota hai?

Usually:

- oldest history truncate hoti hai
- sliding window use hota hai
- recent context retain hota hai

Isliye kabhi model "bhool" jata hai.

Example:

Conversation start me:

`My name is Rahul`

Bahut long chat ke baad:

`What is my name?`

Agar first message context se drop ho gaya, model ko yaad nahi rahega.

## 13. Context window aur RAG ka relation

Agar information bahut zyada hai, to sab kuch context me bharna practical nahi hota.

Tab systems use karte hain:

- RAG
- retrieval
- relevant docs injection

Matlab:

- full knowledge base context me nahi daalo
- sirf relevant documents laakar inject karo

One-line:

`Context window limited hoti hai, isliye smart retrieval important hota hai.`

---

# ✅ Final Checklist

- [ ] Model aur LLM ka difference clear hai
- [ ] Transformer ka basic role samajh aa gaya hai
- [ ] Token, embeddings, logits, aur softmax ka flow clear hai
- [ ] Sampling runtime me kahan fit hoti hai, yeh clear hai
- [ ] Context window limit aur RAG ka relation samajh aa gaya hai

---

# 🎯 Key Takeaway

- LLM text ko directly nahi, tokens ke through process karta hai
- Transformer probabilities banata hai
- Sampling next token choose karti hai
- Context window limit practical design constraints create karti hai

Together:

`LLM behavior ke peeche token math, transformer processing, aur bounded context ka combination hota hai.`

---

# 🔥 Next Step

Step 7 -> Hallucination, RAG, and Agents
