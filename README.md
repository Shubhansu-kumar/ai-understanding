# AI Notes Docs App

Ye project ek simple docs website hai jo local markdown files ko website pages me convert karta hai.

Simple line:

`Markdown files -> routes -> sidebar -> browser me docs website`

Is repo ka main purpose AI notes ko readable docs experience me dikhana hai.

Abhi main content folders ye hain:

- `ai-rag/`
- `ai-mcp-theory/`

Aur docs app ka frontend code `src/docs/` ke andar hai.

---

<details open>
  <summary>Quick Samajh</summary>

Agar aap is repo ke technical flow me naye ho, to is project ko aise samjho:

- Markdown files = aapke notes
- React = website ka UI banane wala system
- Vite = project ko jaldi chalane wala engine
- TypeScript = code ka smart error checker
- ESLint = code ka grammar checker
- Router = kaunsa URL kholne par kaunsa page dikhana hai

Matlab:

`Ye project notes ko ek structured website me badalta hai.`

</details>

<details>
  <summary>Project Kya Karta Hai</summary>

Ye app:

- repo ke markdown files ko read karta hai
- unko route me map karta hai
- sidebar banata hai
- markdown ko HTML-like UI me render karta hai
- next / previous navigation deta hai
- right-side summary rail dikhata hai

Example:

- `ai-rag/README.md` app me `/ai-rag` ban jata hai
- `ai-mcp-theory/01-mcp-client-basics.md` app me `/ai-mcp-theory/01-mcp-client-basics` ban jata hai

</details>

<details>
  <summary>Folder Overview</summary>

### Root Level

#### `ai-rag/`

RAG-related notes ka folder.

#### `ai-mcp-theory/`

AI / MCP theory notes ka folder.

#### `src/`

Frontend app code.

#### `src/docs/`

Docs feature ka main code.
Yahin se markdown discovery, routing, sidebar, rendering sab hota hai.

#### `dist/`

Build output.
`npm run build` ke baad production-ready files yahan banti hain.

#### `package.json`

Project ka control file.
Isme scripts aur packages defined hote hain.

#### `package-lock.json`

Exact dependency versions ka record.
Team me sabko same installed versions milen, iske liye useful hota hai.

#### `eslint.config.js`

Lint rules ka config.

#### `tsconfig.json`

TypeScript ka main entry config.

#### `tsconfig.app.json`

App code ke liye TypeScript rules.

#### `tsconfig.node.json`

Node / Vite config file ke liye TypeScript rules.

#### `vite.config.ts`

Vite ka config file.

Important:

Actual config file `vite.config.ts` hai, `vite.config.json` nahi.

</details>

<details>
  <summary>App Ka Real Working Flow</summary>

High-level flow:

1. App start hota hai
2. `src/docs/catalog.ts` markdown files discover karta hai
3. `src/docs/_sidebar.md` se sidebar order read hota hai
4. `src/docs/DocsRouter.tsx` routes setup karta hai
5. `src/docs/DocsLanguage.tsx` selected docs language ko hold karta hai
6. `src/docs/DocsLayout.tsx` sidebar + header + page shell render karta hai
7. `src/docs/MarkdownDocumentPage.tsx` active markdown page render karta hai
8. `react-markdown` markdown ko page me convert karta hai
9. `HashRouter` ki wajah se URLs `/#/` format me kaam karte hain, jo GitHub Pages ke liye useful hai

Simple memory line:

`Catalog sochta hai data kaisa hai, router sochta hai page kaunsa hai, React usko dikhata hai.`

</details>

<details>
  <summary>Scripts</summary>

Ye scripts `package.json` ke `scripts` section me defined hain.

### `npm run dev`

Purpose:

- local development server start karta hai

Seedha matlab:

- website ko live mode me chalata hai
- code change karte hi page refresh / update hota hai

### `npm run build`

Purpose:

- production build banata hai

Seedha matlab:

- app ko final deployable form me pack karta hai
- TypeScript checks bhi run karta hai

Current command:

```json
"build": "tsc -b && vite build"
```

Iska matlab:

1. `tsc -b` = TypeScript project references ke saath type checking
2. `vite build` = final bundle generate karna

### `npm run lint`

Purpose:

- code quality / style / mistakes check karta hai

Seedha matlab:

- code me grammar, unsafe patterns, aur common mistakes dhundta hai

### `npm run preview`

Purpose:

- built app ko locally preview karta hai

Seedha matlab:

- build ke baad production jaisa version dekhne ke liye useful hai

</details>

<details>
  <summary>Important Config Files</summary>

### `package.json`

Purpose:

- project metadata
- scripts
- dependencies
- devDependencies

Important keys:

#### `name`

Project ka naam.

#### `private`

Ye batata hai ki package npm par publish karne ke liye nahi hai.

#### `type: "module"`

Project modern ES module syntax use karta hai.
Isliye `import/export` style chalti hai.

#### `scripts`

Ye ready-made commands hote hain jo baar-baar chalane padte hain:

- `dev`
- `build`
- `lint`
- `preview`

#### `dependencies`

Ye runtime packages hote hain.
Matlab app chalne ke liye actually chahiye.

#### `devDependencies`

Ye development-time tools hote hain.
Matlab app banane, check karne, compile karne ke liye chahiye.

### `eslint.config.js`

Purpose:

- ESLint ko batata hai kaunsi files check karni hain
- kaunse rule sets use karne hain
- browser globals kaunsa context hai

Simple analogy:

`ESLint = code ka grammar + hygiene checker`

Current important parts:

#### `globalIgnores(['dist'])`

`dist` folder ko lint mat karo.
Kyuki wo generated output hota hai, handwritten source code nahi.

#### `files: ['**/*.{ts,tsx}']`

Sirf TypeScript aur React TypeScript files par ye rules apply honge.

#### `extends`

Yahan multiple rule packs combine hote hain:

- `@eslint/js` = JavaScript basic rules
- `typescript-eslint` = TypeScript-specific rules
- `eslint-plugin-react-hooks` = React hooks ka sahi use ho raha hai ya nahi
- `eslint-plugin-react-refresh` = Vite hot reload compatible patterns

#### `languageOptions`

Ye batata hai code kis environment ke liye likha gaya hai.

- `ecmaVersion: 2020`
- `globals.browser`

Matlab:

- browser environment assume karo
- modern JavaScript syntax samjho

### `tsconfig.json`

Purpose:

- TypeScript ka top-level coordinator

Simple analogy:

`Ye khud kaam kam karta hai, but doosre TypeScript configs ko connect karta hai.`

Important part:

```json
"references": [
  { "path": "./tsconfig.app.json" },
  { "path": "./tsconfig.node.json" }
]
```

Matlab:

- app code ke rules alag
- Node/Vite config ke rules alag
- root config dono ko combine karta hai

Ye large ya structured projects me clean separation ke liye useful hota hai.

### `tsconfig.app.json`

Purpose:

- frontend app code ke liye TypeScript rules
- mainly `src/` folder ke liye

Simple analogy:

`Ye browser-side code ka TypeScript rulebook hai.`

Important settings:

#### `include: ["src"]`

Sirf `src` folder ka code is config ke under aata hai.

#### `target: "ES2023"`

Compiled code modern JavaScript level assume karta hai.

#### `lib: ["ES2023", "DOM", "DOM.Iterable"]`

TypeScript ko batata hai ki browser APIs available hongi:

- `window`
- `document`
- DOM methods

#### `module: "ESNext"`

Modern module system use karo.

#### `types: ["vite/client"]`

Vite-specific client-side types enable hoti hain.
Jaise `import.meta`.

#### `jsx: "react-jsx"`

React JSX transform ke liye required setting.

#### `moduleResolution: "bundler"`

TypeScript ko batata hai ki imports ko bundler-style resolve karna hai, plain Node style nahi.

#### `noEmit: true`

TypeScript khud JS files output nahi banayega.
Ye important hai because build output Vite banata hai, TypeScript nahi.

#### `strict: true`

Ye strong safety mode hai.
Common bugs aur missing types pakadne me help karta hai.

#### `noUnusedLocals` / `noUnusedParameters`

Unused variables aur parameters pakadta hai.

#### `noFallthroughCasesInSwitch`

`switch` statement me accidental fallthrough rokti hai.

#### `noUncheckedSideEffectImports`

Potentially unsafe imports par better safety deta hai.

### `tsconfig.node.json`

Purpose:

- Node environment wale files ke liye TypeScript rules
- currently mainly `vite.config.ts`

Simple analogy:

`Agar `tsconfig.app.json` browser ke liye tha, to ye backend-like config files ke liye hai.`

Important settings:

#### `types: ["node"]`

Node.js globals aur APIs ke types milte hain.

#### `include: ["vite.config.ts"]`

Abhi ye specifically `vite.config.ts` ke liye use ho raha hai.

Baaki strict aur module-related rules mostly app config ke jaisi hi hain.

### `vite.config.ts`

Purpose:

- Vite ko batata hai app ka build/dev behavior kya hoga

Simple analogy:

`Vite ka engine room`

Current config:

```ts
export default defineConfig({
  base: '/ai-understanding/',
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] })
  ],
})
```

Yahan do main cheezein ho rahi hain:

#### `react()`

React support enable hota hai.

Iske bina:

- `.tsx` files
- React fast refresh
- React dev experience

properly kaam nahi karega.

#### `babel({ presets: [reactCompilerPreset()] })`

Ye React Compiler preset apply karta hai.

Seedha matlab:

- React code ko smarter tarike se optimize karne ke liye Babel step lagaya gaya hai

Important:

- ye normal Vite template se thoda extra setup hai
- is wajah se build/dev behavior thoda heavier ho sakta hai compared to bare minimum React setup
- `base: '/ai-understanding/'` GitHub Pages ke liye important hai, taaki deployed app sahi asset paths use kare

</details>

<details>
  <summary>Packages Used</summary>

Ye section beginner-friendly language me batata hai ki har package kis kaam ka hai.

### Runtime Dependencies

Ye app chalne ke time chahiye hote hain.

#### `react`

UI banane ka main library.

Simple:

`Page ke components banata hai.`

#### `react-dom`

React components ko browser DOM me mount karta hai.

Simple:

`React ko actual browser page par chipkata hai.`

#### `react-router-dom`

Routing ke liye package.

Simple:

- alag URLs ko alag pages se map karta hai
- docs routes jaise `/ai-rag` aur `/ai-mcp-theory/...` isi se chalte hain
- current app me `HashRouter` use ho raha hai, isliye public links `/#/` style me bante hain

#### `react-markdown`

Markdown content ko React components me render karta hai.

Simple:

`# Heading` ko actual page heading me convert karta hai.

#### `remark-gfm`

GitHub Flavored Markdown support.

Simple:

- tables
- task lists
- strikethrough

jaise markdown features ko support karta hai.

Without this, GitHub-style markdown ka kuch content sahi render nahi hota.

#### `rehype-raw`

Markdown ke andar likha gaya raw HTML render karne deta hai.

Is project me ye specially useful hai:

- `<details>` / `<summary>` collapsible sections ke liye

Without this:

- README ke collapsible sections browser app me proper render nahi hote

### Dev Dependencies

Ye app banane, type-check karne, lint karne, aur build karne ke liye chahiye hote hain.

#### `vite`

Dev server aur build tool.

Simple:

- app ko fast run karta hai
- final production build banata hai

#### `@vitejs/plugin-react`

Vite ke andar React support enable karta hai.

#### `typescript`

Type checking language/tool.

Simple:

`JavaScript + extra safety`

#### `@types/react`

React ke TypeScript types.

#### `@types/react-dom`

React DOM ke TypeScript types.

#### `@types/node`

Node.js ke TypeScript types.

#### `eslint`

Linting engine.

#### `@eslint/js`

Basic JavaScript lint rules ka official pack.

#### `typescript-eslint`

TypeScript ko ESLint ke saath kaam karata hai.

#### `eslint-plugin-react-hooks`

React hooks ka sahi use enforce karta hai.

Example:

- hooks galat jagah use karne par warning / error de sakta hai

#### `eslint-plugin-react-refresh`

Vite hot reload compatible coding patterns check karta hai.

#### `globals`

Predefined global variables list deta hai.

Yahan browser globals ke liye use ho raha hai.

#### `@babel/core`

Babel ka core engine.

#### `@types/babel__core`

`@babel/core` ke TypeScript types.

#### `@rolldown/plugin-babel`

Babel ko build pipeline ke saath integrate karta hai.

#### `babel-plugin-react-compiler`

React Compiler support ke liye plugin.

Simple:

- React code ko optimize karne ke special transform me help karta hai

</details>

<details>
  <summary>GitHub Pages Deployment</summary>

Is project me GitHub Pages deployment ke liye ye pieces important hain:

### `HashRouter`

App browser history router ke bajaye `HashRouter` use karta hai.

Iska matlab:

- links `/#/` style me bante hain
- GitHub Pages par refresh / direct route open karne me kam problem hoti hai

Example:

`https://shubhansu-kumar.github.io/ai-understanding/#/ai-rag`

### `vite.config.ts` ka `base`

```ts
base: '/ai-understanding/'
```

Ye batata hai ki app GitHub Pages par kis repo path ke under serve hoga.

Agar ye galat ho to:

- CSS load nahi hoga
- JS load nahi hoga
- deployed page blank lag sakta hai

### GitHub Actions Workflow

File:

`/.github/workflows/deploy-pages.yml`

Is workflow ka kaam:

- `main` branch par push hote hi build chalana
- zarurat pade to Actions tab se manual run allow karna
- app ka production output `dist/` me banana
- us `dist/` output ko GitHub Pages par publish karna

Is file ka real flow:

#### `on`

```yml
on:
  push:
    branches:
      - main
  workflow_dispatch:
```

Matlab workflow 2 tareeke se start ho sakta hai:

- `main` par code push hone par
- manually `Run workflow` button se

#### `permissions`

```yml
permissions:
  contents: read
  pages: write
  id-token: write
```

Seedha matlab:

- repo code read kar sakta hai
- GitHub Pages par deploy likh sakta hai
- GitHub Pages deploy ke liye required auth token use kar sakta hai

#### `concurrency`

```yml
concurrency:
  group: pages
  cancel-in-progress: true
```

Matlab agar ek naya deploy start ho jaye, to purana running Pages deploy cancel ho sakta hai.
Ye duplicate / race-condition type deploys se bachata hai.

#### `jobs.build`

Ye pehla job hai.
Iska kaam app ko ready karna hai.

Iske andar ye steps hote hain:

- `actions/checkout@v4`
  - repo ka code runner machine par laata hai
- `actions/setup-node@v4`
  - Node.js install/setup karta hai
- `npm ci`
  - `package-lock.json` ke exact versions ke saath dependencies install karta hai
- `npm run build`
  - Vite + TypeScript build chala kar `dist/` banata hai
- `actions/configure-pages@v5`
  - GitHub Pages environment ko deploy ke liye prepare karta hai
- `actions/upload-pages-artifact@v3`
  - built `dist/` folder ko next job ke liye artifact ke roop me upload karta hai

Simple line:

`build job website banata hai.`

#### `jobs.deploy`

Ye doosra job hai.
Ye tabhi chalega jab build job pass ho jaye.

Important line:

```yml
needs: build
```

Matlab:

- pehle `build`
- phir `deploy`

Is job me `actions/deploy-pages@v4` uploaded artifact ko actual GitHub Pages site par publish karta hai.

Simple line:

`deploy job built website ko internet par daalta hai.`

#### Actions UI me "2" ka kya matlab hota hai

Do alag cheezein hoti hain:

- `2 jobs` = `build` aur `deploy`
- `2 workflow runs` = workflow history me do baar run hua

Matlab same file ek se zyada baar chal sakti hai, isliye run count badhta hai.

### Public link format

Is repo ke liye expected public base link:

`https://shubhansu-kumar.github.io/ai-understanding/#/`

</details>

<details>
  <summary>`src/docs/_sidebar.md` Kya Karta Hai</summary>

Ye docs sidebar ka config file hai.

Iska kaam:

- sidebar order define karna
- groups / nesting define karna
- indirectly previous / next order ko influence karna

Simple line:

`Ye batata hai ki left sidebar me kaunsa note kis order me dikhna chahiye.`

</details>

<details>
  <summary>Bilingual Docs Kaise Kaam Karte Hain</summary>

Docs app ab optional Hinglish / English content switch support karta hai.

Naming convention:

- `file.md` = default Hinglish variant
- `file.en.md` = optional English variant

Examples:

- `ai-rag/README.md`
- `ai-rag/README.en.md`

App behavior:

- route same rehta hai
- sidebar me ek hi item dikhta hai
- header toggle se content language switch hoti hai
- agar English variant missing ho to app Hinglish fallback dikhata hai

</details>

<details>
  <summary>Agar Naya Notes Folder Add Karna Ho</summary>

Example:

`ai-agents/`

Steps:

1. Repo root me folder banao
2. Uske andar `README.md` add karo
3. Uske andar aur markdown files add karo
4. `src/docs/_sidebar.md` update karo agar custom ordering chahiye

Current limitation:

Abhi discovery sirf repo root aur uske first-level folders tak limited hai.

Matlab:

- `ai-agents/README.md` chalega
- `ai-agents/basics.md` chalega
- `ai-agents/part-1/intro.md` automatically discover nahi hoga

</details>

<details>
  <summary>Important Reality Check</summary>

Ye project ab default Vite template nahi raha.

Ab isme:

- custom markdown docs loader hai
- docs routing hai
- sidebar config hai
- right-side summary rail hai
- React Compiler integration hai

Matlab:

`Ye ab ek real docs app hai, sirf starter template nahi.`

</details>

<details>
  <summary>Quick Memory Summary</summary>

- `package.json` = project ka control room
- `eslint.config.js` = code grammar checker
- `tsconfig.json` = TypeScript coordinator
- `tsconfig.app.json` = browser app rules
- `tsconfig.node.json` = Node/Vite config rules
- `vite.config.ts` = dev/build engine config
- `src/docs/` = docs app ka main feature
- `src/docs/_sidebar.md` = sidebar order config

</details>

<details>
  <summary>Commands Recap</summary>

```bash
npm install
npm run dev
npm run lint
npm run build
npm run preview
```

</details>

<details>
  <summary>Quick Start Samajh</summary>

Sabse pehle ye samjho:

1. Notes markdown files me hain
2. `src/docs/catalog.ts` unhe app data me convert karta hai
3. React unko web pages ki tarah dikhata hai
4. Vite app ko run aur build karta hai
5. TypeScript aur ESLint ensure karte hain ki code controlled rahe

Bas itna samajh aagaya, to poora project high-level par samajh aa gaya.

</details>
