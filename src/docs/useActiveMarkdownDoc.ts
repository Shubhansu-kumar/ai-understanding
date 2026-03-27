import { useLocation } from 'react-router-dom'
import { findMarkdownDocByRoute } from './catalog'

export function useActiveMarkdownDoc() {
  const { pathname } = useLocation()

  return findMarkdownDocByRoute(pathname)
}
