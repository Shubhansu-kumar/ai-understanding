# AI Notes Docs App

This project is a docs website that turns local markdown files into readable web pages.

Simple line:

`Markdown files -> routes -> sidebar -> docs website in the browser`

The main purpose of this repo is to present AI notes as a structured documentation experience.

Current content folders:

- `ai-rag/`
- `ai-mcp-theory/`

The frontend code for the docs app lives in `src/docs/`.

---

<details open>
  <summary>Quick Understanding</summary>

If you are new to the technical flow of this repo, think of it like this:

- Markdown files = your notes
- React = the UI system
- Vite = the fast dev/build engine
- TypeScript = the smart type and error checker
- ESLint = the code quality checker
- Router = decides which URL opens which page

Simple meaning:

`This project turns notes into a structured website.`

</details>

<details>
  <summary>What the Project Does</summary>

This app:

- reads markdown files from the repo
- maps them to routes
- builds the sidebar
- renders markdown as page content
- shows previous / next navigation
- shows a right-side summary rail
- now supports optional Hinglish / English content variants

Examples:

- `ai-rag/README.md` becomes `/ai-rag`
- `ai-rag/README.en.md` becomes the English variant for the same route
- `ai-mcp-theory/01-mcp-client-basics.md` becomes `/ai-mcp-theory/01-mcp-client-basics`

</details>

<details>
  <summary>Folder Overview</summary>

### Root Level

#### `ai-rag/`
RAG-related learning notes.

#### `ai-mcp-theory/`
AI / MCP theory notes.

#### `src/`
Frontend app code.

#### `src/docs/`
The main docs feature.
Markdown discovery, routing, sidebar generation, and rendering all live here.

#### `dist/`
Build output created by `npm run build`.

#### `package.json`
Project control file containing scripts and dependencies.

#### `eslint.config.js`
ESLint configuration.

#### `tsconfig.json`
Top-level TypeScript coordinator config.

#### `tsconfig.app.json`
TypeScript rules for app/browser code.

#### `tsconfig.node.json`
TypeScript rules for Node / Vite config files.

#### `vite.config.ts`
Vite configuration file.

</details>

<details>
  <summary>Real App Flow</summary>

High-level flow:

1. App starts
2. `src/docs/catalog.ts` discovers markdown files
3. `src/docs/_sidebar.md` defines sidebar order
4. `src/docs/DocsLanguage.tsx` stores the selected language preference
5. `src/docs/DocsRouter.tsx` sets up the routes
6. `src/docs/DocsLayout.tsx` renders the shell
7. `src/docs/MarkdownDocumentPage.tsx` renders the active markdown page
8. `react-markdown` turns markdown into page UI
9. `HashRouter` keeps public URLs in `/#/` format for GitHub Pages

Simple memory line:

`Catalog understands the data, the router understands the page, and React displays it.`

</details>

<details>
  <summary>Important Config Files</summary>

### `eslint.config.js`

Controls:

- which files ESLint checks
- which rule packs are used
- which environment is assumed

Simple analogy:

`ESLint = grammar + hygiene checker for code`

### `tsconfig.json`

Top-level TypeScript coordinator.
It connects:

- `tsconfig.app.json`
- `tsconfig.node.json`

### `tsconfig.app.json`

TypeScript rulebook for app/browser code, mainly `src/`.

### `tsconfig.node.json`

TypeScript rulebook for Node-side config files such as `vite.config.ts`.

### `vite.config.ts`

Controls Vite's dev/build behavior.

Important current parts:

- `base: '/ai-understanding/'` for GitHub Pages asset paths
- React plugin support
- React Compiler Babel preset

</details>

<details>
  <summary>Packages Used</summary>

### Runtime Dependencies

- `react` = component UI library
- `react-dom` = mounts React into the browser DOM
- `react-router-dom` = routing
- `react-markdown` = renders markdown
- `remark-gfm` = GitHub-flavored markdown support
- `rehype-raw` = allows trusted raw HTML like `<details>` inside markdown

### Dev Dependencies

- `vite` = dev server + bundler
- `typescript` = type checking
- `eslint` = linting
- `@vitejs/plugin-react` = React support for Vite
- `@rolldown/plugin-babel` and `babel-plugin-react-compiler` = React Compiler integration

</details>

<details>
  <summary>GitHub Pages Deployment</summary>

Deployment relies on:

- `HashRouter`
- `vite.config.ts` with the correct `base`
- `/.github/workflows/deploy-pages.yml`

The workflow:

- runs on pushes to `main`
- can also be run manually
- builds the app
- uploads `dist/`
- deploys it to GitHub Pages

Expected public link:

`https://shubhansu-kumar.github.io/ai-understanding/#/`

</details>

<details>
  <summary>Bilingual Docs</summary>

The docs app supports optional bilingual content using this convention:

- `file.md` = default Hinglish variant
- `file.en.md` = English variant

Examples:

- `ai-rag/README.md`
- `ai-rag/README.en.md`

Behavior:

- route stays the same
- sidebar shows a single item
- the header toggle switches content language
- if an English file is missing, the app falls back to Hinglish

</details>
