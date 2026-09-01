export const DOCS_LANGUAGES = ['hinglish', 'english'] as const
export const DEFAULT_DOCS_LANGUAGE = 'hinglish'

export type DocsLanguage = (typeof DOCS_LANGUAGES)[number]

export type MarkdownDoc = {
  availableLanguages: DocsLanguage[]
  canonicalSourcePath: string
  content: string
  displayPath: string
  isIndex: boolean
  language: DocsLanguage
  readingMinutes: number
  route: string
  sectionId: string
  sourcePath: string
  title: string
}

export type DocumentSection = {
  id: string
  title: string
}

export type SidebarItem = {
  children: SidebarItem[]
  externalHref: string | null
  route: string | null
  title: string
}
