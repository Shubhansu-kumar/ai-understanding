import { Navigate, Route, Routes } from 'react-router-dom'
import { defaultMarkdownDoc } from './catalog'
import { DocsLayout } from './DocsLayout'
import { EmptyDocsState } from './PanelState'
import { MarkdownDocumentPage } from './MarkdownDocumentPage'

export function DocsRouter() {
  const homeElement = defaultMarkdownDoc ? (
    <Navigate to={defaultMarkdownDoc.route} replace />
  ) : (
    <EmptyDocsState />
  )

  return (
    <Routes>
      <Route element={<DocsLayout />}>
        <Route index element={homeElement} />
        <Route path="*" element={<MarkdownDocumentPage />} />
      </Route>
    </Routes>
  )
}
