import type { ReactNode } from 'react'

export function Section({
  id,
  index,
  title,
  desc,
  action,
  children,
}: {
  id?: string
  index?: string
  title: string
  desc?: string
  action?: ReactNode
  children: ReactNode
}) {
  return (
    <section id={id} className="mt-16 scroll-mt-20">
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3 border-b border-line pb-3">
        <div>
          {index && (
            <div className="font-mono text-xs text-accent">/{index}</div>
          )}
          <h2 className="text-xl font-semibold tracking-tight text-ink">{title}</h2>
          {desc && <p className="mt-1 max-w-3xl text-sm text-ink-3">{desc}</p>}
        </div>
        {action}
      </div>
      {children}
    </section>
  )
}

export function Kbd({ children }: { children: ReactNode }) {
  return (
    <span className="rounded border border-line bg-card px-1.5 py-0.5 font-mono text-xs text-ink-2">
      {children}
    </span>
  )
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="rounded border border-line bg-card px-2 py-0.5 font-mono text-xs text-ink-2">
      {children}
    </span>
  )
}

export function WarnTag({ children, title }: { children: ReactNode; title?: string }) {
  return (
    <span
      title={title}
      className="rounded bg-warn-soft px-1.5 py-0.5 font-mono text-xs text-warn"
    >
      {children}
    </span>
  )
}

export function Chain({ items, note }: { items: string[]; note?: string }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      {items.map((it, i) => (
        <span key={it} className="flex items-center gap-2">
          <span className="rounded-md border border-line bg-card px-3 py-1.5 font-mono text-sm text-ink">
            {it}
          </span>
          {i < items.length - 1 && <span className="font-mono text-ink-3">→</span>}
        </span>
      ))}
      {note && <span className="font-mono text-xs text-ink-3">{note}</span>}
    </div>
  )
}
