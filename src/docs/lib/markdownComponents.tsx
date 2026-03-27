import { Children, isValidElement, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import type { Components } from 'react-markdown'
import { resolveDocRouteTarget } from '../catalog'
import { slugifyHeading } from './documentPresentation'

export function createMarkdownComponents(currentSourcePath: string): Components {
  return {
    a({ children, href, ...props }) {
      if (!href) {
        return <a {...props}>{children}</a>
      }

      const internalRoute = resolveDocRouteTarget(href, currentSourcePath)

      if (internalRoute) {
        return (
          <Link className="markdown-link" to={internalRoute}>
            {children}
          </Link>
        )
      }

      if (/^(?:https?:)?\/\//.test(href)) {
        return (
          <a {...props} href={href} rel="noreferrer" target="_blank">
            {children}
          </a>
        )
      }

      return (
        <a {...props} href={href}>
          {children}
        </a>
      )
    },
    h2({ children, ...props }) {
      const id = slugifyHeading(getNodeText(children))

      return (
        <h2 id={id} {...props}>
          {children}
        </h2>
      )
    },
  }
}

function getNodeText(node: ReactNode): string {
  return Children.toArray(node)
    .map((child) => {
      if (typeof child === 'string' || typeof child === 'number') {
        return String(child)
      }

      if (isValidElement<{ children?: ReactNode }>(child)) {
        return getNodeText(child.props.children)
      }

      return ''
    })
    .join(' ')
    .trim()
}
