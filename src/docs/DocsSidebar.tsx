import { useDeferredValue, useState } from 'react'
import { NavLink } from 'react-router-dom'
import type { SidebarItem } from './types'

type DocsSidebarProps = {
  items: SidebarItem[]
}

export function DocsSidebar({ items }: DocsSidebarProps) {
  const [query, setQuery] = useState('')
  const deferredQuery = useDeferredValue(query)
  const filteredItems = filterSidebarItems(items, deferredQuery)

  return (
    <aside className="docs-sidebar">
      <div className="sidebar-brand">
        <p className="eyebrow">AI Notes</p>
        <h1>AI Learning Notes</h1>
        <p>
          Practical notes, theory, and mental models across different AI topics,
          organized as a simple reading path.
        </p>
      </div>

      <label className="sidebar-search">
        <span className="sidebar-search-label">Search</span>
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Filter notes..."
        />
      </label>

      <nav className="docs-nav" aria-label="Project documents">
        {filteredItems.length > 0 ? (
          <SidebarTree items={filteredItems} />
        ) : (
          <div className="sidebar-empty">
            No documents matched <code>{deferredQuery}</code>.
          </div>
        )}
      </nav>
    </aside>
  )
}

type SidebarTreeProps = {
  items: SidebarItem[]
}

function SidebarTree({ items }: SidebarTreeProps) {
  return (
    <ul className="sidebar-tree">
      {items.map((item) => (
        <li key={`${item.title}-${item.route ?? item.externalHref ?? 'group'}`}>
          <SidebarItemLink item={item} />
          {item.children.length > 0 ? <SidebarTree items={item.children} /> : null}
        </li>
      ))}
    </ul>
  )
}

type SidebarItemLinkProps = {
  item: SidebarItem
}

function SidebarItemLink({ item }: SidebarItemLinkProps) {
  if (item.externalHref) {
    return (
      <a
        className="sidebar-link"
        href={item.externalHref}
        rel="noreferrer"
        target="_blank"
      >
        {item.title}
      </a>
    )
  }

  if (item.route) {
    return (
      <NavLink
        to={item.route}
        className={({ isActive }) =>
          isActive ? 'sidebar-link sidebar-link-active' : 'sidebar-link'
        }
        end
      >
        {item.title}
      </NavLink>
    )
  }

  return <span className="sidebar-group-label">{item.title}</span>
}

function filterSidebarItems(items: SidebarItem[], query: string): SidebarItem[] {
  const normalizedQuery = query.trim().toLowerCase()

  if (!normalizedQuery) {
    return items
  }

  return items.reduce<SidebarItem[]>((filteredItems, item) => {
    const filteredChildren = filterSidebarItems(item.children, normalizedQuery)
    const matchesCurrentItem = item.title.toLowerCase().includes(normalizedQuery)

    if (!matchesCurrentItem && filteredChildren.length === 0) {
      return filteredItems
    }

    filteredItems.push({
      ...item,
      children: filteredChildren,
    })

    return filteredItems
  }, [])
}
