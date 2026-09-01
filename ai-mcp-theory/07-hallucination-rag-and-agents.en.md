# 🚀 07. Hallucination, RAG, and Agents

## 🎯 Goal
Understand why models produce confidently wrong answers and how practical systems reduce that risk:

- what hallucination is
- what RAG solves
- how agents differ from normal prompting

---

# 🧠 Core Concepts

- `Hallucination` = confident but wrong generation
- `RAG` = retrieval-grounded answering
- `Embedding` = semantic numeric representation
- `Agent` = LLM + tools + loop

---

# 🧱 One-Line Mental Model

`RAG brings knowledge, tools bring fresh data, and agents take multi-step action.`

---

# ⚙️ Detailed Breakdown

## 1. What is hallucination?

Hallucination happens when the model produces an answer that sounds confident but is actually wrong or invented.

Important:

- it is not exactly "lying"
- it is a side effect of probability-based generation

The model is not a database.
It is a probability machine.

## 2. At which step in the flow does hallucination happen?

Mainly at two places:

- Step 4: reasoning / option formation
- Step 5: sampling / final selection

### Step 4
The model may generate guess-like options when knowledge is incomplete.

### Step 5
The wrong option may still be selected if it has a higher probability than the correct one.

One-line:

`Hallucination is formed during reasoning and may be locked in during sampling.`

## 3. How do we reduce hallucination?

Common techniques:

- lower temperature
- use tools / APIs
- use RAG
- strengthen the system prompt
- define uncertainty behavior explicitly

Example policy:

`If unsure, say you are unsure. Do not invent facts.`

## 4. What is RAG?

RAG = Retrieval-Augmented Generation.

It means the system retrieves relevant knowledge first, then asks the model to answer using that retrieved context.

## 5. Why do we need RAG?

Because base model knowledge can be:

- incomplete
- outdated
- not domain-specific enough

RAG helps ground the answer in retrieved source material.

## 6. Basic idea of RAG

`Question -> retrieve relevant docs -> include them in context -> generate answer`

## 7. RAG pipeline

### Step-by-step

1. convert docs into embeddings
2. store them in a vector database
3. embed the query
4. find similar chunks
5. send relevant chunks to the model
6. generate grounded answer

## 8. What is an embedding?

An embedding is a numeric vector representing semantic meaning.

Similar meanings tend to have nearby vectors.

## 9. What is a vector database?

A vector database stores embeddings and allows similarity search over them.

## 10. RAG vs normal LLM

### Normal LLM
Answers mostly from internal training knowledge and current prompt.

### RAG
Answers using retrieved external context as grounding.

## 11. RAG use cases

- internal docs Q&A
- product documentation
- policy assistants
- enterprise knowledge systems

## 12. What is an AI agent?

An agent is an LLM-driven system that can:

- plan
- use tools
- inspect results
- take multiple steps

## 13. Agent core loop

`observe -> reason -> act -> observe again`

## 14. What is the ReAct pattern?

ReAct = Reason + Act.

The model alternates between internal reasoning and external action.

## 15. Agent architecture

### LLM
Makes decisions.

### Tools
Perform external actions.

### Memory
Stores working context or prior steps.

### Planner
Breaks tasks into multi-step flow.

### Executor
Runs the chosen actions.

## 16. Agent vs RAG

### RAG
Mainly brings knowledge into context.

### Agent
Mainly takes multi-step action using tools and loops.

## 17. Practical agent example

Example:

- read a ticket
- check docs
- call an API
- draft a response
- update a system

## 18. Why tools reduce hallucination

Because tools can fetch fresh or authoritative data instead of forcing the model to guess from memory alone.

---

# ✅ Final Checklist

- [ ] You can define hallucination clearly
- [ ] You know how RAG changes the answer path
- [ ] You know what embeddings and vector DBs do
- [ ] You can explain how an agent differs from plain prompting

---

# 🎯 Key Takeaway

Hallucination is a generation problem.
RAG reduces it through retrieved grounding, and agents extend the system into multi-step action.

---

# 🔥 Next Step

Move to prompt engineering and orchestration:

`function calling, structured output, and multi-agent coordination`

