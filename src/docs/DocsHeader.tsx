import type { MarkdownDoc } from './types'
import { formatBreadcrumb } from './lib/documentPresentation'

type DocsHeaderProps = {
  activeDoc: MarkdownDoc | null
}

export function DocsHeader({ activeDoc }: DocsHeaderProps) {
  const breadcrumb = activeDoc
    ? formatBreadcrumb(activeDoc.displayPath)
    : 'Select a document'

  return (
    <header className="docs-header">
      <p className="docs-breadcrumb">{breadcrumb}</p>
      {activeDoc ? (
        <div className="doc-meta">
          <span>{activeDoc.route}</span>
          <span>{activeDoc.readingMinutes} min read</span>
        </div>
      ) : null}
    </header>
  )
}
