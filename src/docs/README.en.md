# Docs Module

This folder contains the entire docs application for the project.

Its responsibilities are:

- discover markdown files from the repo
- convert them into routes
- build sidebar ordering
- render markdown pages
- show the right-side summary rail
- handle previous / next navigation
- support optional Hinglish / English document variants

This `README.md` is for maintainers. It is not part of the rendered note content.

---

<details open>
  <summary>High-Level Flow</summary>

1. `catalog.ts` discovers markdown files and builds a catalog of routes, titles, sidebar items, and reading metadata.
2. `DocsRouter.tsx` wires that catalog into React Router.
3. `DocsLayout.tsx` renders the app shell: sidebar on the left, header and document panel on the right.
4. `DocsLanguage.tsx` stores the selected docs language globally.
5. `useDocsLanguage.ts` exposes that language preference to components.
6. `useActiveMarkdownDoc.ts` maps the current route to the active markdown document.
7. `MarkdownDocumentPage.tsx` composes the current page:
   - rendered markdown article
   - right-side summary rail
   - previous / next pagination
8. `components/MarkdownArticle.tsx` renders markdown with custom links and heading behavior.
9. `components/DocumentRail.tsx` renders document metadata, summary text, and "On This Page" navigation.

</details>

<details>
  <summary>Key Files</summary>

### `catalog.ts`

Core data layer for the docs app.

It:

- discovers markdown files with `import.meta.glob`
- creates `MarkdownDoc` objects
- parses `src/docs/_sidebar.md`
- builds route lookup, default doc, sidebar tree, and ordering
- groups optional translation variants under the same route

Translation convention:

- `file.md` = default Hinglish variant
- `file.en.md` = English variant

### `DocsLanguage.tsx`

Global provider for document language preference.

It:

- stores the current docs language
- persists it in `localStorage`
- provides the value to the app

### `useDocsLanguage.ts`

Small hook that reads the language context safely.

### `useActiveMarkdownDoc.ts`

Maps the current route and selected language to the document that should be displayed.

If a selected translation is missing, the app falls back to the default Hinglish file.

### `DocsHeader.tsx`

Renders:

- breadcrumb-like path
- metadata chips
- Hinglish / English toggle

### `components/DocsLanguageToggle.tsx`

Presentational switch component for language selection.

</details>

<details>
  <summary>Important Constraints</summary>

- discovery currently covers repo-root markdown files and markdown files inside first-level folders
- `src/docs/_sidebar.md` controls sidebar order when present
- hidden markdown files can stay on disk without appearing in the docs UI
- the raw source conversation is intentionally hidden from the rendered reading path

</details>

<details>
  <summary>Safe Extension Guide</summary>

### Add a new visible docs folder

1. Create a folder at repo root, for example `ai-agents/`
2. Add `README.md` to act as the section landing page
3. Add more `.md` files inside that folder
4. Update `src/docs/_sidebar.md` if you want custom ordering

### Add English translation for a page

1. Keep the original file as `file.md`
2. Add the English variant as `file.en.md`
3. Do not change the route
4. The app will automatically group both files under the same sidebar entry

</details>
