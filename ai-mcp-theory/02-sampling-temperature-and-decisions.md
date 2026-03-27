# 🚀 02. Sampling, Temperature, and Decision

## 🎯 Goal
Samajhna ki AI model next word ya next action kaise choose karta hai:

- sampling kya hoti hai
- temperature choice ko kaise affect karti hai
- deterministic aur creative behavior me kya farq hota hai

---

# 🧠 Core Concepts

- `Sampling` = choose karna
- `Decision` = final lock
- `Temperature` = freedom / randomness control
- `Top-p` = candidate boundary filter

---

# 🧱 One-Line Mental Model

`System freedom set karta hai, model us freedom ke andar choose karta hai.`

---

# ⚙️ Detailed Breakdown

## 1. Sampling kya hoti hai?

Sabse simple definition:

`Sampling = choose karna`

Thoda better:

`Sampling = AI next word ya next action kaise choose karta hai`

### Human analogy

Agar tumhare saamne options hain:

- chai
- coffee
- paani

Aur tum ek choose karte ho, to woh choose karna sampling jaisa hai.

### AI analogy

Prompt:

`Confluence me page ____`

Possible options:

- bana do
- delete kar do
- update kar do

Inme se jo option AI choose karega, wahi sampling hai.

## 2. MCP context me sampling kaha hoti hai?

Flow:

`Prompt -> AI Model -> sampling -> decision -> MCP Client -> tool`

Important:

- sampling AI Model ke andar hoti hai
- MCP Client sampling nahi karta
- MCP Client execution karta hai

One-line:

`Sampling wahi jagah hai jahan AI sochta hai. MCP wahi jagah hai jahan kaam hota hai.`

## 3. Sampling ko flow ke through samjho

Prompt:

`Confluence me weekly report bana do`

### Step 1

AI ko prompt milta hai.

### Step 2

AI ke paas multiple options bante hain:

- sirf text answer de
- `createPage` tool use kare
- pehle search kare phir create kare

### Step 3

Yahin sampling hoti hai.
AI ek option choose karta hai.

### Step 4

Decision output ban jata hai.

### Step 5

MCP Client decision execute karta hai.

One-line:

`Sampling = decision lene ka step, MCP = us decision ko kaam me badalne ka step`

## 4. Ye choose kaun karta hai?

Direct answer:

`AI Model`

MCP Client nahi.
MCP Server nahi.
Tool nahi.

### React analogy

```js
if (shouldCallAPI) {
  axios.post(...);
}
```

- `if` ke andar jo decision hai = AI Model
- `axios.post(...)` = MCP Client

One-line:

`AI sochta hai, MCP kaam karta hai.`

## 5. Temperature kya hoti hai?

Simple definition:

`Temperature = AI ko kitni freedom deni hai choose karne me`

Aur bhi simple:

- low temperature -> predictable
- high temperature -> more varied / random

Analogy:

`Temperature = randomness ka volume knob`

## 6. Temperature kaun decide karta hai?

Temperature AI khud decide nahi karta.

Temperature set karte hain:

- app
- developer
- system
- runtime

Example:

```js
sendPrompt({
  text: "Confluence me page bana do",
  temperature: 0.2
});
```

### WHO does WHAT

| Kaam | Kaun |
| --- | --- |
| temperature set karna | system / developer |
| final choice karna | AI Model |
| tool execute karna | MCP Client |

One-line:

`System freedom set karta hai, AI us freedom ke andar choose karta hai.`

## 7. Temperature = 0 production me kyun useful hota hai?

Tool calls aur automation ke liye common rule:

`temperature = 0` ya `0.1`

### Kyun?

#### Deterministic behavior

Same prompt -> same action

#### Safety

Random tool misuse kam hota hai

#### Debugging

Bug reproduce karna easy hota hai

#### Compliance

Audit trails predictable rehte hain

### Best-practice table

| Use case | Temperature |
| --- | --- |
| MCP tool calls | 0 - 0.1 |
| backend automation | 0 |
| factual explanation | 0 - 0.2 |
| summaries | 0.1 - 0.3 |
| normal chat | 0.5 - 0.7 |
| creativity | 0.8 - 1.0 |

One-line:

`Tool automation me randomness kam rakho.`

## 8. Prompt ke basis pe temperature kaise decide hoti hai?

Temperature prompt se automatically derive nahi hoti.
Prompt sirf signal deta hai.
Decision system logic ka hota hai.

Flow:

`Prompt -> system classify karta hai -> rules apply hoti hain -> temperature set hoti hai -> AI choose karta hai`

### Prompt type mapping

| Prompt type | Example | Temperature |
| --- | --- | --- |
| tool / action | `Confluence me page bana do` | 0 |
| factual | `HTTP status codes kya hote hain` | 0 - 0.2 |
| summary | `last week ka summary banao` | 0.2 - 0.3 |
| creative | `ek story likho` | 0.7 - 1.0 |
| dangerous | `delete all pages` | 0 + confirmation |

One-line:

`Prompt batata hai kya chahiye. System decide karta hai kitni randomness allow hogi.`

## 9. Developer ko rules banana padta hai?

Haan.

Kyun?

- AI text samajhta hai, business risk nahi
- destructive tools dangerous ho sakte hain
- boundaries manually define karni padti hain

### Minimum safe rules

| Prompt type | Temperature | Extra control |
| --- | --- | --- |
| tool action | 0 | no randomness |
| data read | 0 - 0.1 | predictable |
| report / summary | 0.2 | controlled variation |
| creative | 0.8 - 1.0 | allow variety |
| delete / destructive | 0 | confirmation |

One-line:

`AI ko kaam karna aata hai. Boundaries developer banata hai.`

## 10. STEP 2 me system temperature kaise decide karta hai? Code example

### Basic version

```js
function decideTemperature(prompt) {
  const p = prompt.toLowerCase();

  if (
    p.includes("delete") ||
    p.includes("remove") ||
    p.includes("create") ||
    p.includes("update")
  ) {
    return 0;
  }

  if (
    p.includes("what is") ||
    p.includes("explain") ||
    p.includes("how does")
  ) {
    return 0.2;
  }

  if (
    p.includes("story") ||
    p.includes("poem") ||
    p.includes("creative")
  ) {
    return 1;
  }

  return 0.5;
}
```

### Better config-driven version

```js
const RULES = [
  { match: ["delete", "remove"], temp: 0 },
  { match: ["create", "update"], temp: 0 },
  { match: ["explain", "what is"], temp: 0.2 },
  { match: ["story", "poem", "creative"], temp: 1 }
];

function decideTemperature(prompt) {
  const p = prompt.toLowerCase();

  for (const rule of RULES) {
    if (rule.match.some(word => p.includes(word))) {
      return rule.temp;
    }
  }

  return 0.5;
}
```

### Important

Step 2 me:

- prompt read hota hai
- intent detect hota hai
- rule apply hota hai
- temperature fix hoti hai

Step 2 me nahi hota:

- AI reasoning
- sampling
- MCP execution

One-line:

`Step 2 developer ka control room hai.`

## 11. Temperature ke alawa guardrails kaunse chahiye?

Low temperature enough nahi hoti.

Aur chahiye:

- JSON schema validation
- tool allow-list
- confirmation rules
- retries
- read-only defaults

### Examples

#### Tool allow-list

Har context me sab tools allow mat karo.

Example:

- support mode -> `searchDocs`, `readTicket`
- admin mode -> `createTicket`
- delete tools -> off by default

#### Confirmation

Prompt:

`Delete all pages`

Controls:

- `temperature = 0`
- confirmation required
- optional human approval

#### Validation

Agar model galat args de:

- tool call reject karo
- execute mat karo

### Pseudo-logic

```js
if (intent === "DELETE_ACTION") {
  temperature = 0;
  requireConfirmation = true;
}

if (!ALLOWED_TOOLS.includes(toolName)) {
  throw new Error("Tool not allowed in this context");
}
```

One-line:

`Temperature randomness control karta hai. Guardrails damage control karte hain.`

## 12. Sampling ka temperature se direct connection

Core truth:

`Temperature sampling ko control karta hai`

`Sampling final output choose karti hai`

### Example

Prompt:

`Explain sampling`

Possible options:

- exact technical definition -> 90%
- simple example -> 8%
- metaphor -> 2%

#### Temperature = 0

Highest-probability option choose hone ka chance bahut high hota hai.

#### Temperature = 1

Lower-probability options ko bhi chance mil sakta hai.

One-line:

`Temperature sampling ka remote control hai.`

## 13. Top-p kya hota hai?

Top-p ko nucleus sampling bhi bolte hain.

Meaning:

`Sirf top likely options me se choose karo, baaki low-value tail ignore karo.`

### Example

Probabilities:

- A -> 0.50
- B -> 0.25
- C -> 0.15
- D -> 0.06
- E -> 0.04

Agar `top-p = 0.9` ho, to top cumulative mass ke andar aane wale options consider kiye jaate hain.

Practical line:

`Top-p 0.9 -> top 90% probability mass wale options me se choose`

### Temperature vs Top-p

- Temperature distribution ko flatter ya sharper banata hai
- Top-p candidate set ko limit karta hai

One-line:

`Temperature randomness ka knob hai, top-p randomness ka boundary filter hai.`

## 14. Decision exactly kya hota hai?

Decision = AI ka final lock:

- text likhna hai
- ya tool call karna hai
- aur agar tool, to kaunsa aur kis arguments ke saath

### 3 common forms

#### Text-only decision

Prompt:

`Sampling samjhao`

Result:

`TEXT RESPONSE`

#### Single tool decision

Prompt:

`Confluence me page bana do`

Result:

```json
{
  "type": "tool_call",
  "tool": "createPage",
  "arguments": {
    "title": "Weekly Report",
    "body": "..."
  }
}
```

#### Multi-step decision

Prompt:

`Last week ka summary banao`

Possible chain:

`searchPages -> summarize -> createPage`

### Decision ka input kya hota hai?

- prompt ka intent
- available tools
- temperature
- context / history

One-line:

`Decision wahi point hai jahan AI lock karta hai: bolna hai ya kaam karna hai.`

## 15. Prompt vs tool-call JSON

Prompt input hota hai.
Tool-call JSON model ka structured action output hota hai.

### Prompt example

```txt
Confluence me weekly report bana do
```

### Tool-call JSON example

```json
{
  "type": "tool_call",
  "tool": "createPage",
  "arguments": {
    "title": "Weekly Report",
    "body": "..."
  }
}
```

### Text output structured form me socha ja sakta hai

```json
{
  "type": "text",
  "content": "Sampling ka matlab choose karna hota hai."
}
```

Important:

- prompt sawaal hota hai
- decision output answer ya action instruction hota hai
- MCP Client ko prompt nahi, final instruction milta hai

## 16. Temperature = 1 creative example

Prompt:

`Ek creative weekly update likho team ke liye`

Flow:

1. System classify karta hai -> creative
2. Temperature set hoti hai -> `1`
3. AI ke paas style options bante hain
4. Sampling creative freedom ke saath choose karti hai
5. Final response generate hota hai

Output har baar thoda different ho sakta hai:

- story-like
- poetic
- motivational
- funny

One-line:

`Temperature = 1 ka matlab freedom high hai, galat hona zaroori nahi.`

## 17. Kya temperature = 0 pe bhi wrong tool ho sakta hai?

Haan, theoretically ho sakta hai.

Kyun?

- prompt ambiguous ho sakta hai
- available tools confusing ho sakte hain
- intent classification galat ho sakti hai
- system prompt weak ho sakta hai

Isliye:

- temperature 0 helpful hai
- but guarantee nahi hai
- guardrails aur validation fir bhi chahiye

One-line:

`Temperature 0 randomness kam karta hai, reasoning errors ko completely remove nahi karta.`

---

# ✅ Final Checklist

- [ ] Sampling aur MCP ka difference clear hai
- [ ] Temperature kis layer me set hoti hai, yeh clear hai
- [ ] Tool automation ke liye low temperature kyun useful hai, yeh samajh aa gaya
- [ ] Top-p aur temperature ka role alag hai, yeh clear hai
- [ ] Guardrails temperature ke beyond bhi chahiye, yeh yaad hai

---

# 🎯 Key Takeaway

- `Sampling` decision layer hai
- `Temperature` us decision ki freedom control karti hai
- `MCP` us decision ko execute karta hai

Matlab:

`AI choose karta hai, system boundaries set karta hai, MCP kaam karta hai.`

---

# 🔥 Next Step

Step 3 -> Prompts, System Prompt, Context, Defaults, and Rules
