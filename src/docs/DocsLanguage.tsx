import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { DEFAULT_DOCS_LANGUAGE, type DocsLanguage } from './types'
import { DocsLanguageContext } from './docsLanguageContext'

const STORAGE_KEY = 'docs-language-preference'

type DocsLanguageProviderProps = {
  children: ReactNode
}

export function DocsLanguageProvider({ children }: DocsLanguageProviderProps) {
  const [language, setLanguage] = useState<DocsLanguage>(() => {
    if (typeof window === 'undefined') {
      return DEFAULT_DOCS_LANGUAGE
    }

    const storedLanguage = window.localStorage.getItem(STORAGE_KEY)

    return isDocsLanguage(storedLanguage) ? storedLanguage : DEFAULT_DOCS_LANGUAGE
  })

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, language)
  }, [language])

  const value = useMemo(
    () => ({
      language,
      setLanguage,
    }),
    [language],
  )

  return (
    <DocsLanguageContext.Provider value={value}>
      {children}
    </DocsLanguageContext.Provider>
  )
}

function isDocsLanguage(value: string | null): value is DocsLanguage {
  return value === 'hinglish' || value === 'english'
}
