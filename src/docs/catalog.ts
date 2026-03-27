import {
  DEFAULT_DOCS_LANGUAGE,
  type DocsLanguage,
  type MarkdownDoc,
  type SidebarItem,
} from './types'
import {
  expandTabs,
  humanizePathSegment,
  isExternalTarget,
  normalizeDocTarget,
  normalizeRoute,
  stripWrappingQuotes,
  toRouteFromSourcePath,
} from './lib/pathUtils'

type MarkdownModules = Record<string, string>
type MarkdownDocVariants = Partial<Record<DocsLanguage, MarkdownDoc>>

type MarkdownCatalog = {
  defaultDoc: MarkdownDoc | null
  docs: MarkdownDoc[]
  docsByRoute: Map<string, MarkdownDoc>
  docVariantsByRoute: Map<string, MarkdownDocVariants>
  orderedDocs: MarkdownDoc[]
  sidebarItems: SidebarItem[]
}

const HIDDEN_DOC_SOURCE_PATHS = new Set([
  'ai-mcp-theory/00-source-conversation.md',
])

const markdownModules = import.meta.glob([
  '../../*.md',
  '../../*/*.md',
], {
  eager: true,
  import: 'default',
  query: '?raw',
}) as MarkdownModules

const sidebarModules = import.meta.glob('./_sidebar.md', {
  eager: true,
  import: 'default',
  query: '?raw',
}) as MarkdownModules

const markdownCatalog = buildMarkdownCatalog(
  markdownModules,
  Object.values(sidebarModules)[0] ?? null,
)

export const markdownDocs = markdownCatalog.docs
export const sidebarItems = markdownCatalog.sidebarItems
export const defaultMarkdownDoc = markdownCatalog.defaultDoc

export function findMarkdownDocByRoute(
  route: string,
  language: DocsLanguage = DEFAULT_DOCS_LANGUAGE,
) {
  const normalizedRoute = normalizeRoute(route)
  const variants = markdownCatalog.docVariantsByRoute.get(normalizedRoute)

  if (!variants) {
    return null
  }

  return (
    variants[language] ??
    variants[DEFAULT_DOCS_LANGUAGE] ??
    Object.values(variants)[0] ??
    null
  )
}

export function findAdjacentDocs(route: string) {
  const normalizedRoute = normalizeRoute(route)
  const currentIndex = markdownCatalog.orderedDocs.findIndex(
    (doc) => doc.route === normalizedRoute,
  )

  if (currentIndex === -1) {
    return {
      next: null,
      previous: null,
    }
  }

  return {
    next: markdownCatalog.orderedDocs[currentIndex + 1] ?? null,
    previous: markdownCatalog.orderedDocs[currentIndex - 1] ?? null,
  }
}

export function resolveDocRouteTarget(target: string, currentSourcePath?: string) {
  const normalizedSourcePath = normalizeDocTarget(target, currentSourcePath)

  if (!normalizedSourcePath) {
    return null
  }

  const route = toRouteFromSourcePath(normalizedSourcePath)

  return markdownCatalog.docsByRoute.has(route) ? route : null
}

function buildMarkdownCatalog(
  modules: MarkdownModules,
  sidebarSource: string | null,
): MarkdownCatalog {
  const rawDocs = Object.entries(modules)
    .filter(([sourcePath]) => !sourcePath.endsWith('/_sidebar.md'))
    .map(([sourcePath, content]) => createMarkdownDoc(sourcePath, content))
    .filter((doc) => !HIDDEN_DOC_SOURCE_PATHS.has(doc.canonicalSourcePath))
    .sort((left, right) =>
      left.canonicalSourcePath.localeCompare(right.canonicalSourcePath, undefined, {
        numeric: true,
      }),
    )

  const docsWithLanguages = attachAvailableLanguages(rawDocs)
  const docVariantsByRoute = buildDocVariantsByRoute(docsWithLanguages)
  const docs = selectPrimaryDocs(docVariantsByRoute).sort((left, right) =>
    left.displayPath.localeCompare(right.displayPath, undefined, {
      numeric: true,
    }),
  )
  const docsByRoute = new Map(docs.map((doc) => [doc.route, doc]))
  const sidebarItems = sidebarSource
    ? parseSidebar(sidebarSource, docsByRoute)
    : buildGeneratedSidebar(docs)
  const orderedDocs = buildOrderedDocs(
    sidebarItems,
    docsByRoute,
    docs,
    !sidebarSource,
  )

  return {
    defaultDoc: orderedDocs[0] ?? docsByRoute.get('/ai-rag') ?? docs[0] ?? null,
    docs,
    docsByRoute,
    docVariantsByRoute,
    orderedDocs,
    sidebarItems,
  }
}

function createMarkdownDoc(sourcePath: string, content: string): MarkdownDoc {
  const relativePath = sourcePath.replace(/^(\.\.\/)+/, '')
  const { canonicalSourcePath, language } = parseDocVariant(relativePath)
  const pathSegments = canonicalSourcePath.split('/')
  const sectionId = pathSegments.length > 1 ? pathSegments[0] : 'root'

  return {
    availableLanguages: [],
    canonicalSourcePath,
    content,
    displayPath: canonicalSourcePath,
    isIndex:
      canonicalSourcePath === 'README.md' ||
      canonicalSourcePath.endsWith('/README.md'),
    language,
    readingMinutes: estimateReadingMinutes(content),
    route: toRouteFromSourcePath(canonicalSourcePath),
    sectionId,
    sourcePath: relativePath,
    title: extractTitle(content, canonicalSourcePath),
  }
}

function attachAvailableLanguages(docs: MarkdownDoc[]) {
  const languagesByRoute = docs.reduce((routeLanguages, doc) => {
    const existingLanguages = routeLanguages.get(doc.route)

    if (existingLanguages) {
      if (!existingLanguages.includes(doc.language)) {
        existingLanguages.push(doc.language)
      }

      return routeLanguages
    }

    routeLanguages.set(doc.route, [doc.language])
    return routeLanguages
  }, new Map<string, DocsLanguage[]>())

  return docs.map((doc) => ({
    ...doc,
    availableLanguages: [...(languagesByRoute.get(doc.route) ?? [])].sort(
      compareLanguagePriority,
    ),
  }))
}

function buildDocVariantsByRoute(docs: MarkdownDoc[]) {
  return docs.reduce((variantsByRoute, doc) => {
    const existingVariants = variantsByRoute.get(doc.route)

    if (existingVariants) {
      existingVariants[doc.language] = doc
      return variantsByRoute
    }

    variantsByRoute.set(doc.route, {
      [doc.language]: doc,
    })

    return variantsByRoute
  }, new Map<string, MarkdownDocVariants>())
}

function selectPrimaryDocs(docVariantsByRoute: Map<string, MarkdownDocVariants>) {
  return Array.from(docVariantsByRoute.values())
    .map(
      (variants) =>
        variants[DEFAULT_DOCS_LANGUAGE] ?? Object.values(variants)[0] ?? null,
    )
    .filter((doc): doc is MarkdownDoc => Boolean(doc))
}

function parseSidebar(
  sidebarSource: string,
  docsByRoute: Map<string, MarkdownDoc>,
) {
  const root = {
    children: [] as SidebarItem[],
    depth: -1,
  }
  const stack = [root]

  sidebarSource.split('\n').forEach((line) => {
    const match = line.match(/^(\s*)-\s+\[([^\]]+)\]\((.+?)\)\s*$/)

    if (!match) {
      return
    }

    const [, indentation, rawTitle, rawTarget] = match
    const depth = Math.floor(expandTabs(indentation).length / 2)
    const target = stripWrappingQuotes(rawTarget.trim())
    const route = resolveSidebarRoute(target, docsByRoute)
    const externalHref = isExternalTarget(target) ? target : null
    const item: SidebarItem = {
      children: [],
      externalHref,
      route,
      title: rawTitle.trim(),
    }

    while (stack.at(-1) && stack.at(-1)!.depth >= depth) {
      stack.pop()
    }

    stack.at(-1)!.children.push(item)
    stack.push({
      children: item.children,
      depth,
    })
  })

  return root.children
}

function buildGeneratedSidebar(docs: MarkdownDoc[]) {
  const rootDocs = docs.filter((doc) => !doc.sourcePath.includes('/'))
  const sectionDocs = docs.filter((doc) => doc.sourcePath.includes('/'))
  const groupedDocs = new Map<string, MarkdownDoc[]>()

  sectionDocs.forEach((doc) => {
    const docsInSection = groupedDocs.get(doc.sectionId)

    if (docsInSection) {
      docsInSection.push(doc)
      return
    }

    groupedDocs.set(doc.sectionId, [doc])
  })

  const sidebar: SidebarItem[] = rootDocs.map((doc) => ({
    children: [],
    externalHref: null,
    route: doc.route,
    title: doc.title,
  }))

  groupedDocs.forEach((docsInSection, sectionId) => {
    const overviewDoc = docsInSection.find((doc) => doc.isIndex) ?? null

    sidebar.push({
      children: docsInSection
        .filter((doc) => !doc.isIndex)
        .map((doc) => ({
          children: [],
          externalHref: null,
          route: doc.route,
          title: doc.title,
        })),
      externalHref: null,
      route: overviewDoc?.route ?? null,
      title: overviewDoc?.title ?? humanizePathSegment(sectionId),
    })
  })

  return sidebar
}

function buildOrderedDocs(
  items: SidebarItem[],
  docsByRoute: Map<string, MarkdownDoc>,
  docs: MarkdownDoc[],
  includeUnlistedDocs: boolean,
) {
  const seenRoutes = new Set<string>()
  const orderedDocs: MarkdownDoc[] = []

  flattenSidebarItems(items).forEach((item) => {
    if (!item.route || seenRoutes.has(item.route)) {
      return
    }

    const doc = docsByRoute.get(item.route)

    if (!doc) {
      return
    }

    seenRoutes.add(item.route)
    orderedDocs.push(doc)
  })

  if (!includeUnlistedDocs) {
    return orderedDocs
  }

  docs.forEach((doc) => {
    if (seenRoutes.has(doc.route)) {
      return
    }

    seenRoutes.add(doc.route)
    orderedDocs.push(doc)
  })

  return orderedDocs
}

function flattenSidebarItems(items: SidebarItem[]): SidebarItem[] {
  return items.flatMap((item) => [item, ...flattenSidebarItems(item.children)])
}

function resolveSidebarRoute(
  target: string,
  docsByRoute: Map<string, MarkdownDoc>,
) {
  if (isExternalTarget(target)) {
    return null
  }

  const normalizedSourcePath = normalizeDocTarget(target)

  if (!normalizedSourcePath) {
    return null
  }

  const route = toRouteFromSourcePath(normalizedSourcePath)

  return docsByRoute.has(route) ? route : null
}

function extractTitle(content: string, sourcePath: string) {
  const titleMatch = content.match(/^#\s+(.+)$/m)

  if (titleMatch) {
    return titleMatch[1].trim()
  }

  const fileName = sourcePath.split('/').pop() ?? sourcePath
  const fileStem = fileName.replace(/\.md$/i, '')

  if (fileStem.toLowerCase() === 'readme') {
    const parentSegment = sourcePath.split('/').at(-2)

    return parentSegment ? humanizePathSegment(parentSegment) : 'Overview'
  }

  return humanizePathSegment(fileStem)
}

function estimateReadingMinutes(content: string) {
  const wordCount = content
    .replace(/[`*_>#()[\]-]/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length

  return Math.max(1, Math.ceil(wordCount / 180))
}

function parseDocVariant(relativePath: string): {
  canonicalSourcePath: string
  language: DocsLanguage
} {
  if (relativePath.endsWith('.en.md')) {
    return {
      canonicalSourcePath: relativePath.replace(/\.en\.md$/i, '.md'),
      language: 'english' as const,
    }
  }

  return {
    canonicalSourcePath: relativePath,
    language: DEFAULT_DOCS_LANGUAGE,
  }
}

function compareLanguagePriority(left: DocsLanguage, right: DocsLanguage) {
  if (left === right) {
    return 0
  }

  if (left === DEFAULT_DOCS_LANGUAGE) {
    return -1
  }

  if (right === DEFAULT_DOCS_LANGUAGE) {
    return 1
  }

  return left.localeCompare(right)
}
