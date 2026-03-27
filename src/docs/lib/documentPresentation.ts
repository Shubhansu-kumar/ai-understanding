import type { MarkdownDoc, DocumentSection } from '../types'

const ACRONYMS = new Set(['ai', 'api', 'bff', 'db', 'llm', 'mcp', 'rag', 'ui'])

export function extractDocumentSections(content: string): DocumentSection[] {
  return Array.from(
    new Set(
      content
        .split('\n')
        .map((line) => line.match(/^##\s+(.+)$/)?.[1]?.trim() ?? null)
        .filter((section): section is string => Boolean(section))
        .map((section) => normalizeSectionTitle(section)),
    ),
  )
    .slice(0, 8)
    .map((title) => ({
      id: slugifyHeading(title),
      title,
    }))
}

export function extractLeadText(content: string) {
  return (
    content
      .split('\n')
      .map((line) => line.trim())
      .find(
        (line) =>
          Boolean(line) &&
          !line.startsWith('#') &&
          !line.startsWith('```') &&
          !line.startsWith('|') &&
          !line.startsWith('- ') &&
          !line.startsWith('* ') &&
          !/^\d+\.\s/.test(line) &&
          !/^---+$/.test(line),
      )
      ?.replace(/^>\s*/, '')
      .replace(/[`*_]/g, '')
      .trim() ?? null
  )
}

export function formatBreadcrumb(displayPath: string) {
  return (
    displayPath
      .replace(/README\.md$/i, '')
      .replace(/\.md$/i, '')
      .replace(/\/$/, '') || '/'
  )
}

export function getDocumentArticleClassName(doc: MarkdownDoc) {
  return [
    'markdown-body',
    'markdown-body-panel',
    doc.sectionId === 'ai-mcp-theory' ? 'markdown-body-theory' : '',
  ]
    .filter(Boolean)
    .join(' ')
}

export function getDocumentKindLabel(doc: MarkdownDoc) {
  return doc.isIndex ? 'Overview' : 'Document'
}

export function getSectionLabel(sectionId: string) {
  if (sectionId === 'root') {
    return 'Workspace'
  }

  return sectionId
    .split(/[-_]+/)
    .filter(Boolean)
    .map((segment) => {
      const normalizedSegment = segment.toLowerCase()

      if (ACRONYMS.has(normalizedSegment)) {
        return normalizedSegment.toUpperCase()
      }

      return normalizedSegment.charAt(0).toUpperCase() + normalizedSegment.slice(1)
    })
    .join(' ')
}

export function getSectionOverviewRoute(sectionId: string) {
  return sectionId === 'root' ? '/' : `/${sectionId}`
}

export function slugifyHeading(value: string) {
  return value
    .toLowerCase()
    .replace(/[`']/g, '')
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

function normalizeSectionTitle(value: string) {
  return value
    .replace(/^\d+\.\s*/, '')
    .replace(/^Step\s+\d+\s+[—-]\s+/i, '')
    .replace(/^[^A-Za-z0-9]+/, '')
    .trim()
}
