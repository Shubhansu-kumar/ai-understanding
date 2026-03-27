import type { ReactNode } from 'react'
import { NavLink } from 'react-router-dom'
import { defaultMarkdownDoc } from './catalog'

type PanelStateProps = {
  action?: ReactNode
  children: ReactNode
  eyebrow: string
  title: string
}

function PanelState({ action, children, eyebrow, title }: PanelStateProps) {
  return (
    <div className="panel-state">
      <p className="eyebrow">{eyebrow}</p>
      <h3>{title}</h3>
      <p>{children}</p>
      {action}
    </div>
  )
}

export function EmptyDocsState() {
  return (
    <PanelState eyebrow="No Markdown found" title="Add notes to the folder">
      Add markdown files and define their order in <code>src/docs/_sidebar.md</code>{' '}
      to get a docs experience like the reference site.
    </PanelState>
  )
}

export function NotFoundState() {
  const fallbackRoute = defaultMarkdownDoc?.route ?? '/'

  return (
    <PanelState
      eyebrow="Route not found"
      title="That Markdown page does not exist yet"
      action={
        <NavLink className="state-link" to={fallbackRoute}>
          Open available note
        </NavLink>
      }
    >
      Try one of the discovered routes from the sidebar, or jump back to the
      first available note.
    </PanelState>
  )
}
