# 🚀 03. Prompts, System Prompt, Context, Defaults, and Rules

## 🎯 Goal
Prompt stack ke alag-alag layers ko separate samajhna:

- user prompt kya hota hai
- system prompt kya control karta hai
- context, defaults, aur rules kahan fit hote hain

---

# 🧠 Core Concepts

- `User Prompt` = kya chahiye
- `System Prompt` = kaise behave karna hai
- `Context` = background story
- `Defaults` = factory settings
- `Rules` = runtime decision logic

---

# 🧱 One-Line Mental Model

`Prompt request deta hai, system prompt behavior guide karta hai, defaults aur rules runtime ko control karte hain.`

---

# ⚙️ Detailed Breakdown

## 1. Prompt kya hota hai?

Prompt = model ko diya gaya input.

Prompt do major types me socha ja sakta hai:

- user prompt
- system prompt

## 2. User prompt kya hota hai?

User prompt woh hota hai jo user bolta ya type karta hai.

Example:

`Token kya hota hai?`

User prompt batata hai:

`Kya chahiye`

## 3. System prompt kya hota hai?

System prompt AI ko batata hai:

`Kaise reply karna hai`

Examples:

- simple language use karo
- polite raho
- hallucinate mat karo
- dangerous actions mat karo

### One-line difference

- User Prompt = what to reply
- System Prompt = how to reply

## 4. Beginner analogy

Socho AI ek naya employee hai.

- System prompt = boss ke rules
- User prompt = customer ka sawal

Boss ke rules pehle se hote hain.
Customer baad me aata hai aur sawal poochta hai.

Isliye:

- system prompt user prompt se banta nahi
- system prompt pehle se hota hai

## 5. Context kya hota hai?

Context = pichhli relevant baatein + system rules + useful tool results jo current answer me help karte hain.

Context me include ho sakta hai:

- system prompt
- conversation history
- current prompt
- tool results
- implicit assumptions

### Example

Without context:

`Explain this`

AI poochega:

`What is this?`

With context:

Earlier message:

`Token kya hota hai?`

Then:

`Explain this`

AI samajh sakta hai ki token concept ko refer kiya ja raha hai.

One-line:

`Prompt sawal hai, context background story hai.`

## 6. Token kya hota hai?

Token = text ka processing unit jo model use karta hai.

Important:

- token word ke equal hona zaroori nahi
- token character ke equal bhi nahi hota

Flow:

`Text -> Tokens -> Numbers -> Model math -> Output tokens -> Text`

Other concepts se relation:

- prompt tokens me convert hota hai
- context tokens consume karta hai
- sampling next token choose karti hai
- temperature token-choice randomness affect karti hai

One-line:

`AI text nahi, tokens process karta hai.`

## 7. Default parameters kya hote hain?

Default parameters = system ke by-default knobs.

Examples:

- default temperature
- max tokens
- tools enabled / disabled
- response style defaults
- safety flags

Conceptual example:

```js
const DEFAULT_CONFIG = {
  temperature: 0.3,
  maxTokens: 800,
  toolsEnabled: true,
  safeMode: true
};
```

## 8. Default temperature kahan se aati hai?

Default temperature app / runtime configuration se aati hai.
Model khud default temperature choose nahi karta.

Example defaults:

```txt
factual -> 0.2
chat -> 0.7
creative -> 1.0
tools -> 0
```

One-line:

`Default temperature app ki factory setting hoti hai.`

## 9. Developer default override kyun karta hai?

Default generic hota hai.
Developer specific use-case ke liye override karta hai.

Reasons:

- safety
- reproducibility
- business rules
- debugging
- compliance

One-line:

`Default convenience hai, custom override production need hai.`

## 10. Default config / safe mode kya hota hai?

Default config model ke andar nahi hota.
Ye platform ya app runtime me hota hai.

Examples:

- safe mode
- max tokens
- content restrictions
- rate limits
- tools globally allowed ya blocked
- logging / policy flags

Layer view:

```txt
[ App / Platform ]
  - default config
  - safe mode
  - policy flags
  - intent rules
  - system prompt injection
        |
        v
[ AI Model ]
        |
        v
[ MCP / Tools ]
```

One-line:

`Default config ek invisible guard hai jo platform level pe enforce hota hai.`

## 11. Default config vs system prompt

| Aspect | Default Config | System Prompt |
| --- | --- | --- |
| layer | platform / app | model input |
| nature | hard rules | soft instructions |
| input reject kar sakta hai? | yes | no |
| AI ko instructions deta hai? | no | yes |
| model ignore kar sakta hai? | no | theoretically yes |
| context ka part? | not necessarily | yes |

### Default config

Kaam:

- request allow / reject
- safety enforce
- limits apply

### System prompt

Kaam:

- tone
- style
- format
- tool-use guidance

Analogy:

- default config = airport security
- system prompt = cabin crew instructions

One-line:

`Default config decide karta hai andar aane dena hai ya nahi. System prompt decide karta hai andar aane ke baad kaise behave karna hai.`

## 12. Default config vs default rules

Source me ye important distinction bhi tha.

### Default config

Hard settings:

- safe mode
- max tokens
- rate limit
- blocked categories

### Default rules

Decision logic:

- prompt classification
- temperature mapping
- tool allow / deny
- confirmation required or not

| Aspect | Default Config | Default Rules |
| --- | --- | --- |
| layer | platform | app logic |
| type | hard settings | decision logic |
| purpose | safety, limits | behavior control |
| prompt se change? | no | indirectly as trigger |
| AI ignore? | no | no |

Flow:

`User Prompt -> Default Config -> Default Rules -> AI Model`

One-line:

`Default config system ko safe banata hai, default rules system ko smart banate hain.`

## 13. System prompt examples

### Example 1: Teaching prompt

```txt
You are a helpful assistant.
Explain concepts in simple Hinglish.
Assume the user is a beginner.
Use step-by-step explanations.
```

### Example 2: Strict factual prompt

```txt
You are an expert technical assistant.
Answer only with factual, verifiable information.
If unsure, say "I don't know".
```

### Example 3: Tool-usage prompt

```txt
You have access to tools.
Use a tool only when required to perform an action.
If a tool is not necessary, respond with text.
Never invent tool names or arguments.
```

### Example 4: Safe automation prompt

```txt
You are operating in a production environment.
Never perform destructive actions without explicit confirmation.
Prefer read-only operations.
Be deterministic and cautious.
```

### Example 5: Structured output prompt

```txt
Always respond in JSON.
Do not include extra explanation.
Follow the exact schema provided.
```

## 14. System prompt kaise derive hota hai?

System prompt user prompt se derive nahi hota.

Usually ye combine hota hai:

- base platform rules
- app role rules
- mode flags
- environment rules

Conceptual build:

```js
const SYSTEM_PROMPT =
  BASE_RULES +
  ROLE_RULES +
  MODE_RULES +
  ENV_RULES;
```

User prompt ka role:

- system prompt define karna nahi
- trigger provide karna
- routing / override trigger karna

One-line:

`System prompt developer ki policy hoti hai, user prompt user ka sawal hota hai.`

## 15. System prompt vs user prompt vs assistant message

Yeh distinction source me sirf mention hui thi, yahan fully explain kar rahe hain.

### System prompt

- hidden instructions
- behavior control
- tone / safety / format

### User prompt

- user ka sawal ya request
- current task define karta hai

### Assistant message

- model ka previous response
- history ka hissa
- context build karne me use hota hai

### Conversation stack

Typical order:

1. system prompt
2. earlier user messages
3. earlier assistant messages
4. latest user prompt

### Example

System:

`Explain in simple Hinglish`

User:

`Token kya hota hai?`

Assistant:

`Token text ka chhota unit hota hai`

Next user:

`Explain this in more detail`

Yahan assistant ka previous message bhi context ka part hai.

One-line:

`System rules deta hai, user request deta hai, assistant history deta hai.`

## 16. Bad vs good system prompt examples

### Bad system prompt

```txt
Be helpful.
```

Problem:

- vague
- no tone
- no safety
- no tool-use guidance

### Better system prompt

```txt
You are a technical assistant.
Explain in simple Hinglish.
If the answer is uncertain, say you are unsure.
Use tools only when required.
Never perform destructive actions without confirmation.
```

### Good system prompt me kya hota hai?

- clear role
- clear tone
- uncertainty handling
- tool usage guidance
- safety boundaries

One-line:

`Good system prompt vague nahi hota, operational hota hai.`

---

# ✅ Final Checklist

- [ ] User prompt aur system prompt ka difference clear hai
- [ ] Context ka role samajh aa gaya hai
- [ ] Token kya hota hai aur context se kaise relate karta hai, yeh clear hai
- [ ] Default config aur default rules alag layers hain, yeh clear hai
- [ ] Good system prompt me kya hona chahiye, yeh yaad hai

---

# 🎯 Key Takeaway

- `User Prompt` task batata hai
- `System Prompt` behavior batata hai
- `Context` continuity deta hai
- `Defaults + Rules` runtime boundaries aur behavior control karte hain

Together:

`AI input stack multiple layers ka combination hota hai, sirf ek prompt ka nahi.`

---

# 🔥 Next Step

Step 4 -> ChatGPT App End-to-End Flow
