# 🚀 04. Level 1, Step 3 & 4: Store and Search

## 🎯 Goal
Samajhna ki actual me raw documents (jaise PDFs) ko Vector DB tak safely kaise le jaate hain (Chunking), aur phir user ke sawal aane par search karke wapas kaise nikalte hain.

- Chunking kya hoti hai aur kyun life-saving hai
- Metadata aur ID ki ahmiyat
- Top-K (n_results) ka funda kya hai

---

# 🔑 Important Keywords (Pehle inhe samjho)

- **Chunking**: Ek bade document (e.g., 100 page PDF) ko chhote-chhote paragraphs (chunks) me kaatna. Embedding model bade documents ek saath nahi pacha sakta.
- **Metadata**: Data ke baare me data. E.g., Ye chunk kis file se aaya, date kya thi, author kaun hai.
- **Top-K (n_results)**: Search karne par humein kitne answers wapas chahiye. (K=3 matlab sabse milte-julte 3 chunks wapas karo).
- **Query Embedding**: User ke pooche gaye sawal ko text se numbers (vector) me badalna taaki DB me search kiya ja sake.

---

# 🧱 One-Line Mental Model

`Store = Pizze ko slice (chunk) karke box me label laga ke rakhna. Search = Jab bhookh lage, sirf apna favorite slice box se bahar nikalna.`

---

# ⚙️ Detailed Breakdown: Kya hai aur Kyun hai?

Pichle chapters me humne Model aur Database dono ready kar liye hain. Ab Ingest (Daalna) aur Query (Nikalna) ka time hai.

## 🔹 STEP 3 — STORE DATA

Ye sabse critical step hai. Developers yahi sabse zyada galti karte hain. Tum 500 page ka PDF sidha Embedding Model ko dekar ye nahi bol sakte "Iska vector bana de".

### The Big Problem: "Token Limit" aur "Loss of Meaning"
- **Model limit:** Har AI dimaag ki ek limit hoti hai ki wo ek baar me kitna word padh sakta hai (ise Context Window kehte hain). Wo pura PDF ek baar me digest nahi karega.
- **Meaning mixup:** Socho agar PDF ke page 1 me 'HR policy' hai aur page 50 me 'Marketing strategy'. Agar tumne poore PDF ka 1 vector (GPS address) banaya, to wo mixup ho jayega! Na wo HR side jayega, na Marketing side, wo graph ke beech me latak jayega aur kabhi search me milega hi nahi.

### Solution: "Chunking" (The Holy Grail of RAG)
Hum bade document ko chhote-chhote chunks (paragraphs) me kaat dete hain. (Say 500-1000 characters per chunk).
Har chunk ka **apna individual Vector** banega. Iska fayda? Har chunk ka precise aur ekdum clear meaning extract hoga.

### Process (Step-by-Step Store Pipeline)

1. **Document Collect:** E.g., `company_policy.pdf`
2. **Chunking:** Usko 100 parts me divide kar diya. (Chunk 1, Chunk 2, ... Chunk 100)
3. **Embeddings:** Har ek chunk ko SentenceTransformer se guzara aur uska vector (number list) banaya.
4. **Metadata Add kiya:** Har vector ke upar ek chitkka laga diya: `{"file": "company_policy.pdf", "chunk_index": 5}`.
5. **DB me Insert:** Final package ko DB me phek diya. Ek packet dikhta hai: `[ID, Embedding_Vector, Original_Text, Metadata]`.

```python
# CHUNKING THE DOCUMENTS (Simplified for Non-coders)
chunk1 = "Apple ek meetha fruit hai."
chunk2 = "Ferrari ek bahut tez car hai."

# 1. GET EMBEDDINGS (AI ko numbers me badalne ko kaho)
emb1 = model.encode(chunk1).tolist()
emb2 = model.encode(chunk2).tolist()

# 2. STORE IN VECTOR DB
collection.add(
    ids=["doc1_chunk1", "doc1_chunk2"],   # ID sabka unique hona chahiye!
    embeddings=[emb1, emb2],              # Ye numbers DB search karega
    documents=[chunk1, chunk2],           # Text hume final result dikhane ke liye chahiye
    metadatas=[{"topic": "food"}, {"topic": "automobile"}] # Extra info (Metadata)
)
```

Is code ko samjho:

- `collection.add(...)`: Hum apne "docs" collection (almari) me data `add` kar rahe hain.
- `documents=docs`: Hum original text bhi store kar rahe hain taaki search ke baad hume pata chale ki kaunsa document mila.
- `embeddings=embeddings`: Hum har text ka "meaning vector" store kar rahe hain. Search isi par hoga.
- `ids=["1", "2"]`: Hum har document ko ek unique ID de rahe hain.

Ab hamara Vector DB data se bhar gaya hai aur search ke liye taiyaar hai.

## 🔹 STEP 4 — SEARCH DATA

Is step me hum user ke sawal ke basis par Vector DB se relevant documents dhundhte hain.

### Process (Step-by-Step)

1.  **User ka Sawal Lo**: User aapse ek sawal poochta hai.
    - `query = "fruit"`

2.  **Sawal ka Embedding Banao**: User ke sawal ka bhi embedding (vector) banao.
    - `"fruit"` → `[0.2, 0.8, ...]` (Ye vector "Apple is a fruit" ke vector ke kaafi close hoga)

3.  **DB me Query Karo**: Ab is naye "query vector" ko use karke DB se `query` karo aur bolo ki sabse milte-julte (closest) `n` results do.
    - `collection.query(query_vector, n_results=1)`

4.  **Result Dekho**: DB aapko sabse similar document return karega.
    - Result: Document with ID "1", Text "Apple is a fruit".

### Code Example (for a Non-Coder)

```python
query = "fruit"
query_vector = model.encode(query).tolist()

results = collection.query(
    query_embeddings=[query_vector],
    n_results=1
)
```

Is code ko samjho:

- `query_vector = ...`: Humne user ke sawal "fruit" ka "meaning vector" banaya.
- `collection.query(...)`: Hum DB se `query` (sawal) kar rahe hain.
- `query_embeddings=[query_vector]`: Hum DB ko bata rahe hain ki is "meaning" se milte-julte documents dhundho.
- `n_results=1`: Hum bol rahe hain ki sirf sabse best match (1 result) do.

`results` variable me ab sabse relevant document ki details hongi.

---

# ✅ Final Checklist

- [ ] Data store karne ke liye `document`, `embedding`, aur `ID` teeno chahiye.
- [ ] Search karne ke liye user ke `query` ka embedding banakar DB me search karte hain.
- [ ] Search "meaning" ke basis par hota hai, isliye "fruit" search karne par "Apple is a fruit" mil sakta hai.

---

# 🎯 Key Takeaway

Store aur Search RAG system ke do core operations hain. Hum pehle saari knowledge ko embeddings banakar Vector DB me **store** karte hain, aur phir user ke sawal ko embedding banakar us knowledge me se relevant information **search** karte hain.

---

# 🔥 Next Step

Level 2 -> Add LLM (Ab search se mile results ka kya karna hai?)