import { Outlet } from 'react-router-dom'
import { sidebarItems } from './catalog'
import { DocsHeader } from './DocsHeader'
import { DocsSidebar } from './DocsSidebar'
import { useActiveMarkdownDoc } from './useActiveMarkdownDoc'
import './docs.css'

export function DocsLayout() {
  const activeDoc = useActiveMarkdownDoc()

  return (
    <div className="app-shell">
      <DocsSidebar items={sidebarItems} />

      <main className="docs-main">
        <DocsHeader activeDoc={activeDoc} />

        <section className="docs-panel">
          <Outlet />
        </section>
      </main>
    </div>
  )
}
