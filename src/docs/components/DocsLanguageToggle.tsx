import type { DocsLanguage } from '../types'

type DocsLanguageToggleProps = {
  currentLanguage: DocsLanguage
  onChange: (language: DocsLanguage) => void
}

const LANGUAGE_OPTIONS: Array<{ label: string; value: DocsLanguage }> = [
  {
    label: 'Hinglish',
    value: 'hinglish',
  },
  {
    label: 'English',
    value: 'english',
  },
]

export function DocsLanguageToggle({
  currentLanguage,
  onChange,
}: DocsLanguageToggleProps) {
  return (
    <div className="language-toggle" aria-label="Document language">
      {LANGUAGE_OPTIONS.map((option) => {
        const isActive = option.value === currentLanguage

        return (
          <button
            key={option.value}
            className={
              isActive
                ? 'language-toggle-button language-toggle-button-active'
                : 'language-toggle-button'
            }
            type="button"
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
