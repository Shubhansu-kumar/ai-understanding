# 🚀 01. MCP Client Basics

## 🎯 Goal
MCP Client ka role, boundary, aur lifecycle clear karna:

- yeh stack me kahan fit hota hai
- yeh exactly kya karta hai
- yeh thinking layer nahi, execution layer kyun hota hai

---

# 🧠 Core Concepts

- `MCP Client` = execution connector
- `MCP Server` = tool provider
- `Tool` = actual action
- `Protocol` = common contract

---

# 🧱 One-Line Mental Model

`AI decide karta hai, MCP Client execute karta hai.`

---

# ⚙️ Detailed Breakdown

## 1. MCP Client kya hota hai?

MCP Client ek aisa component hota hai jo AI model ko external tools, APIs, databases, files, aur apps ke saath standard tareeke se connect karta hai.

Simple line:

`MCP Client = AI ka axios / fetch layer`

Jaise web app user ke behalf pe backend se baat karti hai, waise MCP Client AI ke behalf pe tools se baat karta hai.

## 2. React / Web analogy

| Web / React | MCP |
| --- | --- |
| React app / frontend | AI app ya runtime |
| User action | User prompt / model instruction |
| `fetch` / `axios` | MCP Client |
| Backend API | MCP Server |
| API endpoint | MCP Tool |
| JSON response | Structured tool response |

Ek aur useful analogy:

- React app user ka frontend hota hai
- MCP Client AI ka execution frontend hota hai

## 3. Basic flow

Normal web flow:

`User -> React UI -> API call -> Backend -> DB -> Response -> UI`

MCP flow:

`User -> AI Model -> MCP Client -> MCP Server -> Tool / System -> Response -> AI`

## 4. MCP Client exactly kya karta hai?

MCP Client ka main kaam:

- MCP Server se connect hona
- poochna ki kaunse tools available hain
- AI ke tool-call instruction ko execute karna
- response ya error wapas AI ko dena

Important:

- prompt create nahi karta
- decision nahi leta
- khud "sochta" nahi
- sirf execution karta hai

One-line:

`MCP Client = execution pipe`

## 5. MCP Client kyun zaroori hai?

Without MCP:

- har tool ke liye custom integration
- auth aur schemas har jagah alag
- tight coupling
- maintenance difficult

With MCP:

- common protocol
- plug-and-play tools
- standard discovery
- reusable integrations

Jaise browser + HTTP ne web ko standard banaya, waise MCP AI tools ke world ko standard banata hai.

## 6. Prompt kaha se aata hai?

Prompt MCP Client se nahi aata.

Prompt source ho sakta hai:

- Chat UI
- app code
- backend job
- scheduler / cron
- autonomous agent ka next-step generation

Correct flow:

`Prompt -> AI Model -> decision -> MCP Client -> tool`

### Real scenarios

#### Chat UI case

User:

`Confluence me page bana do`

Flow:

`Chat UI -> AI Model -> createPage tool decision -> MCP Client`

#### App / code case

```js
const userPrompt = "Last 7 days ke Jira tickets lao";
sendToModel(userPrompt);
```

Yahan prompt code se aaya.
MCP Client fir bhi sirf connector hai.

#### Autonomous agent case

Goal:

`Project ka weekly summary banao`

Agent khud sub-prompts generate kar sakta hai, but MCP Client fir bhi sirf tool execution karta hai.

## 7. Common confusion

Wrong:

`MCP Client prompt create karta hai`

Correct:

`MCP Client model ke decision ko tool-call me execute karta hai`

One-line:

`Prompt ka source model-facing layer hota hai, MCP Client ka role execution hota hai.`

## 8. Internal lifecycle of MCP Client

MCP Client ko runtime system ki tarah samjho.

### 8.1 Initialization

- process start hota hai
- AI runtime ke saath attach hota hai
- ek ya multiple MCP Servers se connect karta hai

Analogy:

- Node.js server start
- SDK initialization

### 8.2 Transport setup

Common transports:

- `stdio`
- `HTTP`
- `WebSocket`

Example:

- `MCP Client --stdio--> Confluence MCP Server`
- `MCP Client --http--> Jira MCP Server`

### 8.3 Capability discovery

Client server se poochta hai:

`Tum kaunse tools support karte ho?`

Server return karta hai:

- tool name
- input schema
- output schema
- description

Conceptually:

```json
{
  "tools": [
    {
      "name": "createConfluencePage",
      "inputSchema": {
        "title": "string",
        "body": "string"
      }
    }
  ]
}
```

Ye OpenAPI / Swagger / GraphQL introspection jaisa feel deta hai.

### 8.4 Tool registry build

Client internally ek registry banata hai:

- tool name
- schema
- server reference

Ye step complete hote hi client call-ready hota hai.

### 8.5 Prompt arrives

Prompt external event ke roop me aata hai:

- human
- app logic
- scheduler
- self-looping agent

Important:

Prompt AI Model ko milta hai, MCP Client ko nahi.

### 8.6 AI reasoning + tool selection

AI decide karta hai:

- tool chahiye ya nahi
- kaunsa tool
- kaunse arguments

Example internal output:

```json
{
  "tool": "createConfluencePage",
  "args": {
    "title": "Weekly Summary",
    "body": "..."
  }
}
```

### 8.7 Tool execution phase

MCP Client:

- arguments validate karta hai
- correct server ko route karta hai
- transport ke through execute karta hai
- result wait karta hai

Flow:

`AI -> MCP Client -> MCP Server -> External System`

### 8.8 Response normalization

Server se aata hai:

- structured success
- ya structured error

MCP Client usko normalize karke AI ko return karta hai.

### 8.9 Multi-step loop

Agent mode me:

`Prompt -> Tool A -> Result -> Tool B -> Result -> Final answer`

Loop control AI Model ke paas hota hai, MCP Client ke paas nahi.

### 8.10 Shutdown

- disconnect
- resources free
- process exit

One-line:

`MCP Client ek long-running execution layer hai jo AI ke decisions ko real systems me apply karta hai.`

## 9. MCP ke core parts

MCP ko 4 core parts me samjho:

### 9.1 Client

Executor / connector

### 9.2 Server

Tool provider

### 9.3 Tools

Actual actions

Examples:

- `createPage`
- `searchDocs`
- `readFile`
- `createTicket`

### 9.4 Protocol

Rules + contract

Define karta hai:

- request / response format
- schema
- error structure
- handshake

One-line memory:

`MCP = Protocol + Client + Server + Tools`

## 10. Optional but real-world surrounding parts

Core MCP ke alawa environment me ye bhi ho sakte hain:

- transport layer
- AI runtime / agent
- orchestration layer

Par protocol-level core parts wahi 4 hote hain.

## 11. Prompts aur sampling MCP ke parts kyun nahi hain?

Prompts aur sampling MCP ke core parts nahi hain.
Ye AI Model / runtime ke concepts hain.

Layered view:

`User / App -> Prompt -> AI Model -> MCP Client -> MCP Server -> Tools -> External Systems`

### Prompt

Prompt input hai.
MCP ka part nahi.

### Sampling

Sampling model ke andar hoti hai.

### MCP ka role

- sampling control karna nahi
- sampling ke result ko execute karna

Why this separation important hai?

- MCP standard rehna chahiye
- model-agnostic rehna chahiye
- har model ka reasoning alag ho sakta hai, but tool interface standard reh sakta hai

One-line:

`Prompt aur sampling MCP ke bahar hote hain. MCP execution standard deta hai.`

## 12. Super-short memory lines

- `MCP Client = AI ka axios`
- `AI decide karta hai, MCP execute karta hai`
- `Prompt input hai, tool call instruction output hai`
- `Client sochta nahi, sirf chalata hai`

---

# ✅ Final Checklist

- [ ] MCP Client aur MCP Server ka difference clear hai
- [ ] Prompt source aur tool execution ke beech ka split clear hai
- [ ] Client thinking layer nahi, execution layer hai
- [ ] Capability discovery aur tool registry ka role clear hai
- [ ] MCP ke 4 core parts yaad hain

---

# 🎯 Key Takeaway

- `MCP Client` prompt nahi banata
- `MCP Client` sampling nahi karta
- `MCP Client` tool-call decision ko real system action me convert karta hai

Together:

`MCP Client = AI system ka standardized execution pipe`

---

# 🔥 Next Step

Step 2 -> Sampling, Temperature, and Decisions
