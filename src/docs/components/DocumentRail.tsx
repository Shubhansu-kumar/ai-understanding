import { Link } from 'react-router-dom'
import { getDocumentKindLabel } from '../lib/documentPresentation'
import type { DocumentSection, MarkdownDoc } from '../types'

type DocumentRailProps = {
  activeDoc: MarkdownDoc
  overviewDoc: MarkdownDoc | null
  sectionLabel: string
  sections: DocumentSection[]
  summary: string | null
}

export function DocumentRail({
  activeDoc,
  overviewDoc,
  sectionLabel,
  sections,
  summary,
}: DocumentRailProps) {
  return (
    <aside className="doc-page-rail" aria-label="Document summary">
      <div className="doc-context-card doc-context-card-rail">
        <span className="doc-context-chip">{sectionLabel}</span>
        <span className="doc-context-chip">{getDocumentKindLabel(activeDoc)}</span>
        <span className="doc-context-chip">{activeDoc.readingMinutes} min read</span>
      </div>

      <section className="doc-rail-card">
        <p className="doc-rail-label">Document</p>
        <p className="doc-rail-title">{activeDoc.title}</p>
        <p className="doc-rail-path">{activeDoc.displayPath}</p>
        {overviewDoc && overviewDoc.route !== activeDoc.route ? (
          <Link className="doc-rail-link" to={overviewDoc.route}>
            Open {sectionLabel} overview
          </Link>
        ) : null}
      </section>

      {summary ? (
        <section className="doc-rail-card">
          <p className="doc-rail-label">Summary</p>
          <p>{summary}</p>
        </section>
      ) : null}

      {sections.length > 0 ? (
        <section className="doc-rail-card">
          <p className="doc-rail-label">On This Page</p>
          <div className="doc-rail-nav">
            {sections.map((section) => (
              <button
                key={section.id}
                className="doc-rail-button"
                type="button"
                onClick={() => scrollToHeading(section.id)}
              >
                {section.title}
              </button>
            ))}
          </div>
        </section>
      ) : null}
    </aside>
  )
}

function scrollToHeading(id: string) {
  const heading = document.getElementById(id)

  if (!heading) {
    return
  }

  const top = heading.getBoundingClientRect().top + window.scrollY - 120

  window.scrollTo({
    top,
    behavior: 'smooth',
  })
}
