import type { MarkdownDoc } from './types'
import { DocsLanguageToggle } from './components/DocsLanguageToggle'
import { formatBreadcrumb } from './lib/documentPresentation'
import { useDocsLanguage } from './useDocsLanguage'

type DocsHeaderProps = {
  activeDoc: MarkdownDoc | null
}

export function DocsHeader({ activeDoc }: DocsHeaderProps) {
  const { language, setLanguage } = useDocsLanguage()
  const breadcrumb = activeDoc
    ? formatBreadcrumb(activeDoc.displayPath)
    : 'Select a document'
  const isFallbackLanguage = Boolean(
    activeDoc &&
      activeDoc.availableLanguages.length > 0 &&
      activeDoc.language !== language,
  )

  return (
    <header className="docs-header">
      <div className="docs-header-copy">
        <p className="docs-breadcrumb">{breadcrumb}</p>
        {isFallbackLanguage ? (
          <p className="docs-language-note">
            English version abhi is page ke liye available nahi hai, isliye
            fallback Hinglish content dikh raha hai.
          </p>
        ) : null}
      </div>

      <div className="docs-header-actions">
        <DocsLanguageToggle currentLanguage={language} onChange={setLanguage} />

        {activeDoc ? (
          <div className="doc-meta">
            <span>{activeDoc.route}</span>
            <span>{activeDoc.readingMinutes} min read</span>
            <span>{activeDoc.language === 'english' ? 'English' : 'Hinglish'}</span>
          </div>
        ) : null}
      </div>
    </header>
  )
}
