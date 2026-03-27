import { useLocation } from 'react-router-dom'
import { findMarkdownDocByRoute } from './catalog'
import { useDocsLanguage } from './useDocsLanguage'

export function useActiveMarkdownDoc() {
  const { pathname } = useLocation()
  const { language } = useDocsLanguage()

  return findMarkdownDocByRoute(pathname, language)
}
