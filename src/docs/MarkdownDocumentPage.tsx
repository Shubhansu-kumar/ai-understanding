import { DocumentRail } from './components/DocumentRail'
import { MarkdownArticle } from './components/MarkdownArticle'
import { DocsPagination } from './DocsPagination'
import { findAdjacentDocs, findMarkdownDocByRoute } from './catalog'
import {
  extractDocumentSections,
  extractLeadText,
  getDocumentArticleClassName,
  getSectionLabel,
  getSectionOverviewRoute,
} from './lib/documentPresentation'
import { NotFoundState } from './PanelState'
import { useActiveMarkdownDoc } from './useActiveMarkdownDoc'
import { useDocsLanguage } from './useDocsLanguage'

export function MarkdownDocumentPage() {
  const activeDoc = useActiveMarkdownDoc()
  const { language } = useDocsLanguage()

  if (!activeDoc) {
    return <NotFoundState />
  }

  const adjacentDocs = findAdjacentDocs(activeDoc.route)
  const documentSections = extractDocumentSections(activeDoc.content)
  const sectionLabel = getSectionLabel(activeDoc.sectionId)
  const summary = extractLeadText(activeDoc.content)
  const overviewDoc = findMarkdownDocByRoute(
    getSectionOverviewRoute(activeDoc.sectionId),
    language,
  )
  const articleClassName = getDocumentArticleClassName(activeDoc)

  return (
    <div className="doc-page">
      <div className="doc-page-primary">
        <MarkdownArticle
          className={articleClassName}
          content={activeDoc.content}
          sourcePath={activeDoc.sourcePath}
        />

        <DocsPagination
          next={adjacentDocs.next}
          previous={adjacentDocs.previous}
        />
      </div>

      <DocumentRail
        activeDoc={activeDoc}
        overviewDoc={overviewDoc}
        sectionLabel={sectionLabel}
        sections={documentSections}
        summary={summary}
      />
    </div>
  )
}
