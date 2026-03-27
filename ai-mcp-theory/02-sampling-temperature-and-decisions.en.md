# 🚀 02. Sampling, Temperature, and Decision

## 🎯 Goal
Understand how an AI model chooses the next word or next action:

- what sampling is
- how temperature changes the behavior
- what the difference is between deterministic and creative output

---

# 🧠 Core Concepts

- `Sampling` = choosing
- `Decision` = final selection
- `Temperature` = randomness / freedom control
- `Top-p` = candidate boundary filter

---

# 🧱 One-Line Mental Model

`The system sets the freedom, and the model chooses within that freedom.`

---

# ⚙️ Detailed Breakdown

## 1. What is sampling?

Simple definition:

`Sampling = choosing`

Better definition:

`Sampling = how the AI selects the next word or next action`

### Human analogy

If you must choose between:

- tea
- coffee
- water

then the act of choosing is similar to sampling.

### AI analogy

Prompt:

`Create a page in Confluence ____`

Possible continuations:

- create it
- delete it
- update it

The model's selection is the sampling step.

## 2. Where does sampling happen in MCP context?

Flow:

`Prompt -> AI Model -> sampling -> decision -> MCP Client -> tool`

Important:

- sampling happens inside the model
- MCP Client does not sample
- MCP Client executes

One-line:

`Sampling is where the model chooses. MCP is where work gets done.`

## 3. Understand sampling through the flow

### Step 1
Input reaches the model.

### Step 2
The model produces possible continuations or actions.

### Step 3
Those options get scores.

### Step 4
Temperature and filters affect the candidate set.

### Step 5
One option gets selected as the final decision.

## 4. Who makes the choice?

The application may configure the rules, but the model runtime makes the actual selection.

### React analogy

- app config = button styling / validation rules
- model = the user clicking a specific action

The app sets constraints.
The runtime makes the final pick.

## 5. What is temperature?

Temperature controls how much randomness is allowed during selection.

- low temperature = safer, narrower choices
- high temperature = broader, more creative choices

## 6. Who decides the temperature?

Usually the system or developer decides it.

That decision can depend on:

- task type
- safety requirements
- production mode
- need for consistency

### WHO does WHAT

- product / developer = set rules and defaults
- model = choose within those rules
- MCP Client = execute if a tool is selected

## 7. Why is temperature `0` useful in production?

It is useful when you want:

- repeatability
- lower creativity
- fewer random tool choices
- predictable automation

### Why?

Because the model becomes more deterministic and less exploratory.

### Best-practice table

| Use case | Suggested behavior |
| --- | --- |
| strict tool execution | very low temperature |
| factual support answers | low temperature |
| brainstorming | medium to high temperature |
| copywriting variants | higher temperature |

## 8. How is temperature chosen from the prompt?

The application often maps prompt categories to runtime settings.

### Prompt type mapping

- automation -> low temperature
- critical factual task -> low temperature
- ideation -> higher temperature
- explanation with mild variation -> medium temperature

## 9. Does the developer need rules?

Yes. Safe AI systems need explicit runtime rules.

### Minimum safe rules

- tool-calling tasks should use lower temperature
- sensitive actions should require stricter policies
- ambiguous prompts should allow clarification or refusal

## 10. How does the system set temperature in Step 2? Code example

### Basic version
Hardcoded task-to-temperature mapping.

### Better config-driven version
Centralized config by intent type, safety level, or mode.

### Important
Temperature should be treated as a product decision, not a random tuning knob.

## 11. What guardrails are needed beyond temperature?

- intent classification
- allowlists / denylists
- policy checks
- schema validation
- approval gates for risky actions

### Examples

- never delete data without confirmation
- refuse unsafe requests
- restrict certain tools to certain modes

### Pseudo-logic

`if task is sensitive -> lower temperature + extra checks`

## 12. Direct connection between sampling and temperature

Temperature directly changes how probability distribution is explored.

### Example

- low temperature -> highest-probability option dominates
- high temperature -> lower-ranked options stay alive longer

## 13. What is top-p?

Top-p keeps only the smallest set of candidates whose cumulative probability crosses a threshold.

### Example

If top-p is small, fewer candidates survive.

### Temperature vs Top-p

- temperature reshapes probability sharpness
- top-p cuts the candidate pool

## 14. What exactly is a decision?

The final selected action or token after the model evaluates the options.

### 3 common forms

- next token decision
- text completion decision
- tool-call decision

### What is the decision based on?

- prompt
- system rules
- context
- logits / probabilities
- runtime parameters

## 15. Prompt vs tool-call JSON

### Prompt example
Natural-language request given to the model.

### Tool-call JSON example
Structured action emitted after the model decides to call a tool.

### Text output can also be thought of structurally
Even free text is still the result of repeated token decisions.

## 16. Creative example with temperature = 1

At a higher temperature, the model becomes more flexible and can produce more varied responses, but consistency decreases.

## 17. Can the wrong tool still be selected at temperature = 0?

Yes.

Low temperature reduces randomness, but it does not guarantee correctness.
If the model's reasoning or prompt interpretation is wrong, it can still choose the wrong tool very consistently.

---

# ✅ Final Checklist

- [ ] You can explain sampling in simple terms
- [ ] You understand temperature as freedom control
- [ ] You know that the model chooses, not the MCP Client
- [ ] You know why low temperature is often preferred for automation

---

# 🎯 Key Takeaway

Sampling is the model's choice mechanism.
Temperature influences how conservative or creative that choice becomes.

---

# 🔥 Next Step

Move to prompt layers:

`user prompt, system prompt, context, defaults, and rules`

