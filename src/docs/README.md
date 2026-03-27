# Docs Module

Ye folder project ka poora docs app contain karta hai.

Iski responsibility hai:

- repo se markdown files discover karna
- unko routes me convert karna
- sidebar order banana
- markdown pages render karna
- right-side summary rail dikhana
- previous / next navigation handle karna

Ye `README.md` maintainers ke liye hai. Ye rendered note content ka part nahi hai.

---

<details open>
  <summary>High-Level Flow</summary>

1. `catalog.ts` markdown files discover karta hai aur routes, titles, sidebar items, aur reading metadata ka catalog banata hai.
2. `DocsRouter.tsx` us catalog ko React Router ke saath wire karta hai.
3. `DocsLayout.tsx` app shell render karta hai: left me sidebar, right me header + document panel.
4. `DocsLanguage.tsx` selected docs language ko globally hold karta hai.
5. `useDocsLanguage.ts` components ko current language preference access karne deta hai.
6. `useActiveMarkdownDoc.ts` current route ko active markdown document se map karta hai.
7. `MarkdownDocumentPage.tsx` current page ko compose karta hai:
   - rendered markdown article
   - right-side summary rail
   - previous / next pagination
8. `components/MarkdownArticle.tsx` markdown render karta hai custom link aur heading behavior ke saath.
9. `components/DocumentRail.tsx` document metadata, summary text, aur "On This Page" navigation render karta hai.

</details>

<details>
  <summary>File Map</summary>

### Top-Level Files

#### `DocsRouter.tsx`

Purpose:

- docs feature ka entry point
- app root ko default discovered markdown doc par redirect karta hai
- sab docs routes ke liye layout render karta hai

Ye file thin hi rehni chahiye.

#### `DocsLayout.tsx`

Purpose:

- shared page shell define karta hai
- sidebar, sticky header, aur content outlet render karta hai
- `docs.css` import karta hai

Jab overall app structure change karna ho tab is file ko touch karo, document-level rendering ke liye nahi.

#### `DocsHeader.tsx`

Purpose:

- top sticky header render karta hai
- breadcrumb-jaisa path, read-time metadata, aur language toggle dikhata hai

Logic simple hai. Zyada formatting ka kaam `lib/documentPresentation.ts` me delegated hai.

#### `DocsLanguage.tsx`

Purpose:

- selected docs language ko global state me rakhna
- user preference ko `localStorage` me persist karna
- poore docs app me same language preference apply karna

Important behavior:

- default language `hinglish` hai
- selected page ki translation missing ho to fallback content dikhaya jata hai

#### `docsLanguageContext.ts`

Purpose:

- shared React context define karta hai
- provider aur hook ke beech clean boundary rakhta hai

Ye file intentionally alag rakhi gayi hai taaki Fast Refresh lint rule satisfy ho aur `DocsLanguage.tsx` component-focused rahe.

#### `DocsSidebar.tsx`

Purpose:

- left navigation tree render karta hai
- local filtering/search support karta hai
- `src/docs/_sidebar.md` se aaye nested sidebar items handle karta hai

Non-obvious behavior:

- search recursive filter karta hai, isliye agar child match kare to parent item visible rehta hai

#### `MarkdownDocumentPage.tsx`

Purpose:

- single markdown document ke liye page-level composition
- active document fetch karta hai
- page summary ke inputs prepare karta hai
- render karta hai:
  - `MarkdownArticle`
  - `DocumentRail`
  - `DocsPagination`

Ye file intentionally orchestration-only rakhi gayi hai. Agar isme dubara string parsing, slug building, ya route normalization logic jama hone lage, to woh logic shayad `lib/` me move hona chahiye.

#### `DocsPagination.tsx`

Purpose:

- catalog order ke basis par previous / next document cards render karta hai

Logic simple hai.

#### `PanelState.tsx`

Purpose:

- shared empty aur not-found states
- fallback UI ko main page component ke bahar rakhta hai

#### `catalog.ts`

Purpose:

- docs app ka core data layer
- `import.meta.glob` ke through markdown files discover karta hai
- `MarkdownDoc` objects create karta hai
- optional translation variants ko same route ke under group karta hai
- `src/docs/_sidebar.md` parse karta hai
- ye sab build karta hai:
  - route lookup
  - default doc
  - sidebar tree
  - previous / next ordering

Ye module ka sabse important files me se ek hai.

Non-simple logic:

- `import.meta.glob('../../*.md', '../../*/*.md')` sirf ye discover karta hai:
  - repo root ke markdown files
  - repo root ke first-level folders ke andar ke markdown files
- translation naming convention:
  - `file.md` = Hinglish/default variant
  - `file.en.md` = English variant
  - dono same route share karte hain
- `src/docs/_sidebar.md` optional hai:
  - agar present ho to wahi sidebar order define karta hai
  - agar missing ho to sidebar discovered docs se generate hota hai
- `HIDDEN_DOC_SOURCE_PATHS` hume markdown files ko disk par rakhne deta hai bina unhe sidebar/routes/prev-next me expose kiye
- `resolveDocRouteTarget()` markdown link rendering me use hota hai taaki relative `.md` links app routes ki tarah behave kar saken

Agar future me deeper folder nesting support karni ho jaise `folder/subfolder/file.md`, to sabse pehle change yahin lagega.

#### `docs.css`

Purpose:

- poori docs feature styling
- shell layout
- sidebar styles
- article styling
- right rail styling
- pagination styling

Ye CSS feature-scoped hai on purpose. Isme app-global reset logic nahi hona chahiye.

#### `types.ts`

Purpose:

- shared docs module types
- abhi ye hold karta hai:
  - `DocsLanguage`
  - `MarkdownDoc`
  - `DocumentSection`
  - `SidebarItem`

#### `useActiveMarkdownDoc.ts`

Purpose:

- chhota sa hook jo current router path ko active markdown doc se map karta hai

Ye mainly isliye hai taaki multiple components me route lookup duplicate na ho.
Ye current selected language bhi read karta hai, isliye same route par language-specific doc variant mil sakta hai.

#### `useDocsLanguage.ts`

Purpose:

- language context ko safely read karne ke liye dedicated hook

Ye file chhoti hai, but important hai kyunki components ko context import details se decouple rakhti hai.

</details>

<details>
  <summary><code>components/</code></summary>

### `components/MarkdownArticle.tsx`

Purpose:

- `react-markdown` ko wrap karta hai
- shared markdown component overrides apply karta hai
- markdown rendering ko page composition se alag rakhta hai

Ye raw markdown content ke liye rendering boundary hai.

### `components/DocumentRail.tsx`

Purpose:

- right-side sticky rail render karta hai
- ye dikhata hai:
  - section label
  - document type
  - read time
  - document metadata
  - summary
  - "On This Page" buttons

Non-obvious behavior:

- section buttons generated `h2` ids par scroll karte hain, isliye ye component `lib/markdownComponents.tsx` ke heading-id injection par depend karta hai

### `components/DocsLanguageToggle.tsx`

Purpose:

- Hinglish / English switch UI render karta hai
- header ko presentational toggle deta hai

</details>

<details>
  <summary><code>lib/</code></summary>

### `lib/documentPresentation.ts`

Purpose:

- document-view helper logic
- raw markdown text aur metadata ko UI-friendly values me convert karta hai

Yahan ke functions ye kaam karte hain:

- right rail ke liye visible `##` sections extract karna
- markdown se lead summary line extract karna
- breadcrumb labels format karna
- section labels generate karna jaise `AI MCP Theory`
- heading slugs generate karna

Non-simple logic:

- `extractLeadText()` intentionally headings, code fences, tables, bullets, aur separators skip karta hai taaki summary noisy na ho
- `extractDocumentSections()` sirf `##` headings use karta hai, kyunki right rail ko compact aur predictable rakhna hai
- `slugifyHeading()` ko markdown heading rendering me use hone wale ids ke saath compatible rehna chahiye

Agar yahan heading slug logic change karo, to `lib/markdownComponents.tsx` bhi check karo.

### `lib/markdownComponents.tsx`

Purpose:

- `react-markdown` ke liye custom component map

Non-simple logic:

- internal markdown links ko React Router links me convert kiya jata hai jab target kisi discovered doc se resolve ho
- external links normal anchors hi rehte hain with `target="_blank"`
- `h2` headings ko ids milti hain taaki right rail sections par jump kar sake

Ye file docs-specific hai kyunki ye docs catalog aur route resolution rules par depend karti hai.

### `lib/pathUtils.ts`

Purpose:

- low-level path aur route normalization helpers jo catalog ke saath share hote hain

Non-simple logic:

- `toRouteFromSourcePath()` markdown paths ko app routes me convert karta hai
  - `README.md -> /`
  - `ai-rag/README.md -> /ai-rag`
  - `ai-rag/foo.md -> /ai-rag/foo`
- `normalizeDocTarget()` relative markdown links resolve karta hai jaise:
  - `./foo.md`
  - `../bar.md`
  - `/ai-rag/README.md`
- path normalization `.` ko remove karta hai aur `..` segments ko safely resolve karta hai route lookup se pehle

Agar markdown links kabhi sahi route na karein, debugging yahin se start karo.

</details>

<details>
  <summary>Important Constraints</summary>

### Discovery Scope

Abhi docs app sirf ye discover karta hai:

- repo-root markdown files
- repo-root ke first-level folders ke andar markdown files

Ye is line se aata hai:

```ts
import.meta.glob(['../../*.md', '../../*/*.md'])
```

Agar deeper nesting add karni hai, to discovery aur shayad sidebar generation dono update karne padenge.

### Sidebar Source of Truth

Agar `src/docs/_sidebar.md` exist karta hai, to wahi sidebar ordering control karta hai.

Agar woh exist nahi karta, to app discovered docs se generated ordering par fallback karta hai.

### Hidden Notes

Agar koi markdown file disk par rehni chahiye but app me show nahi honi chahiye, to use ye jagah add karo:

```ts
HIDDEN_DOC_SOURCE_PATHS
```

ye `catalog.ts` ke andar hai.

### Translation Files

Optional translation add karni ho to same file ka `.en.md` variant banao.

Examples:

- `ai-rag/README.md`
- `ai-rag/README.en.md`
- `ai-mcp-theory/01-mcp-client-basics.md`
- `ai-mcp-theory/01-mcp-client-basics.en.md`

App behavior:

- route same rahega
- sidebar me ek hi item dikhega
- user toggle ke hisaab se correct variant dikhaya jayega
- English missing ho to Hinglish fallback use hoga

</details>

<details>
  <summary>Safe Extension Guide</summary>

### Naya top-level docs folder add karna ho

1. Repo root me ek folder banao, for example `ai-agents/`
2. Uske andar section landing page ke liye `README.md` add karo
3. Us folder ke andar aur `.md` files add karo
4. Custom ordering chahiye to `src/docs/_sidebar.md` update karo

Ye automatically tab tak kaam karega jab tak folder sirf one level deep ho.

### Right rail ka behavior change karna ho

Ye files saath me check karo:

- `MarkdownDocumentPage.tsx`
- `components/DocumentRail.tsx`
- `lib/documentPresentation.ts`
- `lib/markdownComponents.tsx`

Ye chaar files ek logical unit banati hain.

### Route ya link behavior change karna ho

Ye files saath me check karo:

- `catalog.ts`
- `lib/pathUtils.ts`
- `lib/markdownComponents.tsx`

Ye files define karti hain ki markdown files routes kaise banti hain aur markdown links app ke andar kaise resolve hote hain.

</details>

<details>
  <summary>Recommended Rule of Thumb</summary>

- agar logic discovered markdown data ke baare me hai, to use `catalog.ts` ya `lib/pathUtils.ts` me rakho
- agar logic display-ready text ya headings ke baare me hai, to use `lib/documentPresentation.ts` me rakho
- agar logic markdown rendering behavior ke baare me hai, to use `lib/markdownComponents.tsx` me rakho
- agar logic mostly UI hai, to use `components/` ya small top-level page components me rakho

Ye split docs module ko grow hone par bhi readable rakhta hai.

</details>
