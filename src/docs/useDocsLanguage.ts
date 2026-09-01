import { useContext } from 'react'
import { DocsLanguageContext } from './docsLanguageContext'

export function useDocsLanguage() {
  const context = useContext(DocsLanguageContext)

  if (!context) {
    throw new Error('useDocsLanguage must be used within DocsLanguageProvider')
  }

  return context
}
