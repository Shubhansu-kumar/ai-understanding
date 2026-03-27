import type { MarkdownDoc, SidebarItem } from './types'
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

type MarkdownCatalog = {
  defaultDoc: MarkdownDoc | null
  docs: MarkdownDoc[]
  docsByRoute: Map<string, MarkdownDoc>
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

export function findMarkdownDocByRoute(route: string) {
  return markdownCatalog.docsByRoute.get(normalizeRoute(route)) ?? null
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
  const docs = Object.entries(modules)
    .filter(([sourcePath]) => !sourcePath.endsWith('/_sidebar.md'))
    .map(([sourcePath, content]) => createMarkdownDoc(sourcePath, content))
    .filter((doc) => !HIDDEN_DOC_SOURCE_PATHS.has(doc.sourcePath))
    .sort((left, right) =>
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
    orderedDocs,
    sidebarItems,
  }
}

function createMarkdownDoc(sourcePath: string, content: string): MarkdownDoc {
  const relativePath = sourcePath.replace(/^(\.\.\/)+/, '')
  const pathSegments = relativePath.split('/')
  const sectionId = pathSegments.length > 1 ? pathSegments[0] : 'root'

  return {
    content,
    displayPath: relativePath,
    isIndex: relativePath === 'README.md' || relativePath.endsWith('/README.md'),
    readingMinutes: estimateReadingMinutes(content),
    route: toRouteFromSourcePath(relativePath),
    sectionId,
    sourcePath: relativePath,
    title: extractTitle(content, relativePath),
  }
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
