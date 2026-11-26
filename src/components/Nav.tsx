import { Link, NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: '~/', end: true },
  { to: '/resume', label: 'resume' },
  { to: '/cases', label: 'cases' },
  { to: '/architecture', label: 'architecture' },
]

export default function Nav() {
  return (
    <header className="no-print sticky top-0 z-20 border-b border-line bg-paper/90 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-5">
        <Link to="/" className="shrink-0 font-mono text-sm text-ink">
          wangzhenjun<span className="text-ink-3">@portfolio</span>
        </Link>
        <nav className="flex items-center gap-1 overflow-x-auto font-mono text-sm">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) =>
                `whitespace-nowrap rounded px-3 py-1.5 transition-colors ${
                  isActive ? 'bg-accent-soft text-accent' : 'text-ink-2 hover:bg-black/5 hover:text-ink'
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
