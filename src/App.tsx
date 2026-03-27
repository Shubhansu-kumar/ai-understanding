import { DocsLanguageProvider } from './docs/DocsLanguage'
import { DocsRouter } from './docs/DocsRouter'

function App() {
  return (
    <DocsLanguageProvider>
      <DocsRouter />
    </DocsLanguageProvider>
  )
}

export default App
