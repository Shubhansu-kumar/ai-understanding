# 🚀 01. MCP Client Basics

## 🎯 Goal
Clarify the role, boundary, and lifecycle of the MCP Client:

- where it fits in the stack
- what it actually does
- why it is an execution layer rather than a thinking layer

---

# 🧠 Core Concepts

- `MCP Client` = execution connector
- `MCP Server` = tool provider
- `Tool` = actual action
- `Protocol` = common contract

---

# 🧱 One-Line Mental Model

`The AI decides, the MCP Client executes.`

---

# ⚙️ Detailed Breakdown

## 1. What is an MCP Client?

An MCP Client is the component that connects an AI model to external tools, APIs, databases, files, and apps through a standard interface.

Simple line:

`MCP Client = the AI system's axios / fetch layer`

Just as a web app talks to backends on behalf of a user, the MCP Client talks to tools on behalf of the model.

## 2. React / Web analogy

| Web / React | MCP |
| --- | --- |
| React app / frontend | AI app or runtime |
| User action | User prompt / model instruction |
| `fetch` / `axios` | MCP Client |
| Backend API | MCP Server |
| API endpoint | MCP Tool |
| JSON response | Structured tool response |

Another useful analogy:

- React app = execution layer for the user
- MCP Client = execution layer for the model

## 3. Basic flow

Normal web flow:

`User -> React UI -> API call -> Backend -> DB -> Response -> UI`

MCP flow:

`User -> AI Model -> MCP Client -> MCP Server -> Tool / System -> Response -> AI`

## 4. What exactly does the MCP Client do?

Its job is to:

- connect to the MCP Server
- discover available tools
- execute the tool instruction selected by the AI
- normalize the result or error and send it back

Important:

- it does not create the prompt
- it does not reason
- it does not "think"
- it only handles execution

## 5. Why is the MCP Client necessary?

Without MCP:

- every tool integration becomes custom
- auth and schemas vary by tool
- coupling increases quickly
- portability gets worse

With MCP:

- one common protocol
- standard capability discovery
- predictable tool calling
- better reuse across AI runtimes and products

## 6. Where does the prompt come from?

The prompt usually comes from the application layer:

- user message
- system prompt
- context
- retrieved docs
- tool schemas

The MCP Client does not originate the prompt.
It only acts after the model decides that a tool should be used.

### Real scenarios

- Chat UI sends a prompt to the model
- orchestration layer enriches it with context
- model decides to use a tool
- MCP Client performs the tool call

## 7. Common confusion

Confusion:

`MCP Client = AI brain`

Correct view:

`MCP Client = execution bridge`

The model selects the action.
The MCP Client carries it out.

## 8. Internal lifecycle of the MCP Client

### 8.1 Initialization
- client process starts
- config is loaded
- transports and auth are prepared

### 8.2 Transport setup
- stdio, WebSocket, SSE, or another supported transport is established
- connection to the server is created

### 8.3 Capability discovery
- client asks what the server supports
- server returns tools, schemas, and capability metadata

### 8.4 Tool registry build
- client stores tool definitions in a runtime-friendly structure
- orchestration layer can now expose those tools to the model

### 8.5 Prompt arrives
- user request reaches the model side of the system
- prompt, rules, and context are assembled

### 8.6 AI reasoning + tool selection
- model reasons over the prompt
- model may choose a tool
- choice is represented in a structured form

### 8.7 Tool execution phase
- MCP Client validates the tool request
- sends it to the MCP Server
- waits for the result

### 8.8 Response normalization
- raw result is converted to a predictable structure
- errors are also normalized

### 8.9 Multi-step loop
- model may inspect the result
- then call another tool
- this can repeat until the task is complete

### 8.10 Shutdown
- connections close
- resources are cleaned up
- client exits safely

## 9. Core parts of MCP

### 9.1 Client
The execution-side consumer.

### 9.2 Server
The provider that exposes tools and capabilities.

### 9.3 Tools
The actual callable actions such as reading a file, creating a page, or querying docs.

### 9.4 Protocol
The common contract that allows discovery, invocation, and predictable responses.

## 10. Optional but real-world surrounding parts

Real systems also include:

- auth
- orchestration
- retries
- guardrails
- logging
- observability

These are not the core protocol itself, but they matter in production.

## 11. Why prompts and sampling are not part of MCP

### Prompt
Prompting belongs to the application and model-input layer.

### Sampling
Sampling belongs to the model runtime.

### MCP role
MCP begins when the system needs standardized tool execution.

## 12. Super-short memory lines

- `Prompt tells the model what is needed.`
- `Sampling chooses.`
- `MCP executes.`
- `Server provides tools.`
- `Client consumes tools.`

---

# ✅ Final Checklist

- [ ] You can separate model reasoning from MCP execution
- [ ] You understand client vs server vs tool
- [ ] You know why MCP is a protocol layer
- [ ] You can explain it using a React / web analogy

---

# 🎯 Key Takeaway

The MCP Client is not the intelligence layer.
It is the standardized execution bridge between the model and external systems.

---

# 🔥 Next Step

Move to how the model actually chooses the next word or next action:

`Sampling, temperature, and decisions`

