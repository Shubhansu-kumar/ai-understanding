export type MarkdownDoc = {
  content: string
  displayPath: string
  isIndex: boolean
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
