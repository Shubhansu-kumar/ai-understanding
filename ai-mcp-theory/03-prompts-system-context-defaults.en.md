# 🚀 03. Prompts, System Prompt, Context, Defaults, and Rules

## 🎯 Goal
Separate the layers of the prompt stack:

- what the user prompt is
- what the system prompt controls
- where context, defaults, and rules fit

---

# 🧠 Core Concepts

- `User Prompt` = what is needed
- `System Prompt` = how the model should behave
- `Context` = background information
- `Defaults` = factory settings
- `Rules` = runtime decision logic

---

# 🧱 One-Line Mental Model

`The prompt asks for something, the system prompt shapes the behavior, and defaults plus rules control runtime behavior.`

---

# ⚙️ Detailed Breakdown

## 1. What is a prompt?

A prompt is the input given to the model.

At a high level, prompts are usually thought of as:

- user prompt
- system prompt

## 2. What is a user prompt?

The user prompt is what the user types or says.

Example:

`What is a token?`

The user prompt tells the model:

`what is needed`

## 3. What is a system prompt?

The system prompt tells the model:

`how it should respond`

Examples:

- use simple language
- stay polite
- avoid hallucinating
- do not take dangerous actions

### One-line difference

- User Prompt = what to reply
- System Prompt = how to reply

## 4. Beginner analogy

Think of the AI as a new employee.

- system prompt = manager instructions
- user prompt = customer request

The manager's rules already exist.
The customer arrives later with the specific task.

## 5. What is context?

Context is the surrounding information available to the model.

It can include:

- prior conversation
- retrieved documents
- app state
- tool schemas
- business rules

### Example

A question like `summarize this file` becomes meaningful only if the file content or reference is already in context.

## 6. What is a token?

A token is a processing unit of text.

The model does not see raw sentences the way humans do.
It sees tokenized units.

Tokens matter because:

- they consume context window budget
- they affect cost and latency
- they determine what the model can "see" at once

## 7. What are default parameters?

Default parameters are the runtime values used unless the app overrides them.

Examples:

- temperature
- top-p
- max tokens
- safety mode

## 8. Where does default temperature come from?

It usually comes from the application or platform configuration.

It is not automatically chosen by the MCP Client.

## 9. Why does the developer override defaults?

Because one default does not fit every task.

Examples:

- automation tasks need lower temperature
- creative writing can tolerate higher temperature
- risky tasks need stricter settings

## 10. What is default config / safe mode?

Default config is the baseline runtime setup.

Safe mode can include:

- lower temperature
- stricter system prompts
- narrower tool permissions
- stronger refusal rules

## 11. Default config vs system prompt

### Default config
Controls runtime parameters and technical settings.

### System prompt
Controls behavior and instruction style.

## 12. Default config vs default rules

### Default config
Numerical / runtime setup.

### Default rules
Logic policies such as:

- when to call tools
- when to refuse
- when to ask clarifying questions

## 13. System prompt examples

### Example 1: Teaching prompt
Explain things simply and step by step.

### Example 2: Strict factual prompt
Do not invent facts; say when uncertainty exists.

### Example 3: Tool-usage prompt
Use tools only when they are necessary and valid.

### Example 4: Safe automation prompt
Never perform risky actions without confirmation.

### Example 5: Structured output prompt
Return output in a parseable schema or JSON shape.

## 14. How is the system prompt derived?

It usually comes from:

- product requirements
- safety policy
- domain requirements
- output-format requirements
- orchestration rules

## 15. System prompt vs user prompt vs assistant message

### System prompt
Behavior policy layer.

### User prompt
Task request layer.

### Assistant message
Prior model responses in the conversation history.

### Conversation stack
The model sees all of these together as part of the final input payload.

### Example

The same user prompt can produce very different responses depending on system prompt and context.

## 16. Bad vs good system prompt examples

### Bad system prompt
Too vague, no guardrails, no style or safety clarity.

### Better system prompt
More precise, but still limited.

### What belongs in a good system prompt?

- clear role
- safety boundaries
- uncertainty behavior
- output expectations
- tool-use instructions if relevant

---

# ✅ Final Checklist

- [ ] You can separate user prompt from system prompt
- [ ] You understand context as background information
- [ ] You know defaults are not the same as rules
- [ ] You can explain why runtime config and prompt policy are different

---

# 🎯 Key Takeaway

Prompting is not just a single user sentence.
A production AI input is a layered stack of user request, behavior policy, context, and runtime defaults.

---

# 🔥 Next Step

Move to the end-to-end flow:

`How a ChatGPT-like app works from input to final answer`

