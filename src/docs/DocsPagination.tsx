import { Link } from 'react-router-dom'
import type { MarkdownDoc } from './types'

type DocsPaginationProps = {
  next: MarkdownDoc | null
  previous: MarkdownDoc | null
}

export function DocsPagination({ next, previous }: DocsPaginationProps) {
  if (!previous && !next) {
    return null
  }

  return (
    <nav className="docs-pagination" aria-label="Document pagination">
      {previous ? (
        <Link className="pagination-link" to={previous.route}>
          <span className="pagination-label">Previous</span>
          <span className="pagination-title">{previous.title}</span>
        </Link>
      ) : (
        <span className="pagination-spacer" aria-hidden="true"></span>
      )}

      {next ? (
        <Link className="pagination-link pagination-link-next" to={next.route}>
          <span className="pagination-label">Next</span>
          <span className="pagination-title">{next.title}</span>
        </Link>
      ) : (
        <span className="pagination-spacer" aria-hidden="true"></span>
      )}
    </nav>
  )
}
