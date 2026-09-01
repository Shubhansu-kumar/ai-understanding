# 🚀 06. LLM Runtime, Transformer, Tokens, Logits, and Context Window

## 🎯 Goal
Understand the internal runtime from text input to token generation:

- the difference between a model and an LLM
- what a transformer does
- how logits, softmax, sampling, and context window fit together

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

## 1. What is the difference between a model and an LLM?

`Model` is a general term.

Examples:

- image model
- speech model
- recommendation model
- language model

`LLM` = Large Language Model

This is a specific kind of model built for understanding and generating text.

Examples:

- GPT
- Claude
- Gemini
- Llama

One-line:

`Every LLM is a model, but not every model is an LLM.`

## 2. What is a transformer?

A transformer is a neural-network architecture that predicts the next token by understanding relationships between tokens.

### Terms first

#### Neural network
A mathematical pattern-learning system.

#### Architecture
The design structure of the model.

#### Token
The unit of text processing.

### Basic transformer job

`tokens -> relationships -> next-token probabilities`

### Why was it important?

It improved sequence understanding and made long-range token relationships more tractable than many earlier approaches.

## 3. What is a token?

A token is a chunk of text used by the model for processing.

It is not always a whole word.
It can be:

- a word
- part of a word
- punctuation
- whitespace-like units

## 4. Runtime pipeline: from text to next token

### 4.1 Tokenization
Input text is split into tokens.

### 4.2 Token IDs
Each token maps to a numeric ID.

### 4.3 Embeddings
Each token ID becomes a dense vector representation.

### 4.4 Positional embeddings
Position information is added so order is preserved.

### 4.5 Self-attention
Tokens attend to one another to form contextual meaning.

### 4.6 Multi-head attention
Multiple attention heads learn different relationship patterns.

### 4.7 Feed-forward layers
Per-token transformation layers refine the representation.

### 4.8 Layer stacking
Many transformer blocks are stacked to deepen reasoning capacity.

## 5. What are logits?

Logits are raw scores for possible next tokens before normalization.

## 6. What is softmax?

Softmax converts logits into probabilities.

This gives the model a probability distribution over possible next tokens.

## 7. Where does sampling fit?

After logits are converted into probabilities, sampling chooses the next token from the candidate distribution.

## 8. Internal role of temperature

Temperature reshapes the probability distribution before sampling.

### Low temperature
Sharper distribution, more deterministic output.

### High temperature
Flatter distribution, more exploration.

## 9. Autoregressive loop

The model generates one token at a time.
Each new token becomes part of the context for the next step.

## 10. What is the context window?

The context window is the total token budget the model can see at once.

It includes:

- system prompt
- user prompt
- conversation history
- retrieved docs
- tool outputs
- generated tokens so far

## 11. Why is the context window limited?

Because memory and compute costs grow with sequence size.

## 12. What happens when the limit is crossed?

Typical outcomes:

- truncation
- summarization
- retrieval instead of stuffing everything
- loss of earlier context

## 13. Relation between context window and RAG

RAG helps by retrieving only the most relevant information instead of trying to fit everything into the prompt.

---

# ✅ Final Checklist

- [ ] You can explain the difference between model and LLM
- [ ] You understand tokenization, logits, and softmax
- [ ] You know where sampling fits
- [ ] You know why context window size matters

---

# 🎯 Key Takeaway

The model does not "read text like a human."
It processes token sequences through embeddings, transformer layers, and probability-based next-token selection.

---

# 🔥 Next Step

Move to practical system risk and mitigation:

`hallucination, RAG, and agents`

