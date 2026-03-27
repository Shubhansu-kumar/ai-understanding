import { createContext } from 'react'
import type { DocsLanguage } from './types'

export type DocsLanguageContextValue = {
  language: DocsLanguage
  setLanguage: (language: DocsLanguage) => void
}

export const DocsLanguageContext =
  createContext<DocsLanguageContextValue | null>(null)
