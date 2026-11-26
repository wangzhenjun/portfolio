import { Link, useParams } from 'react-router-dom'
import { cases, getCase, getCaseBody } from '../data/cases'
import PageShell from '../components/PageShell'
import { Tag, WarnTag } from '../components/Section'
import { Markdown } from '../lib/markdown'
import PipelineDiagram from '../components/PipelineDiagram'
import { diagrams } from '../data/diagrams'
import NotFound from './NotFound'

export function StatGrid({ items }: { items: { label: string; value: string; hint?: string }[] }) {
  return (
    <div className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-3">
      {items.map((m) => (
        <div key={m.label} className="bg-card px-4 py-3">
          <div className="font-mono text-lg font-medium text-ink">{m.value}</div>
          <div className="mt-0.5 text-xs leading-5 text-ink-3">
            {m.label}
            {m.hint && <span className="ml-1">（{m.hint}）</span>}
          </div>
        </div>
      ))}
    </div>
  )
}

export default function CaseDetail() {
  const { slug } = useParams()
  const c = getCase(slug)
  if (!c) return <NotFound />

  const body = getCaseBody(c.slug)
  const idx = cases.findIndex((x) => x.slug === c.slug)
  const prev = idx > 0 ? cases[idx - 1] : null
  const next = idx < cases.length - 1 ? cases[idx + 1] : null

  return (
    <PageShell wide>
      <div className="font-mono text-xs text-ink-3">
        <Link to="/cases" className="hover:text-accent">
          ~/cases
        </Link>
        <span className="mx-1">/</span>
        <span className="text-accent">{c.index}</span> {c.slug}
      </div>

      <header className="mt-3 border-b border-line pb-6">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-ink-3">
          <span className="text-accent">{c.index}</span>
          <span>{c.company}</span>
          <span>·</span>
          <span>{c.period}</span>
          <span>·</span>
          <span>{c.role}</span>
        </div>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">{c.title}</h1>
        <p className="mt-3 max-w-3xl text-base leading-7 text-ink-2">{c.summary}</p>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {c.tags.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
      </header>

      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
        <div className="min-w-0 space-y-8">
          <section>
            <h2 className="mb-3 font-mono text-xs text-ink-3">/ 背景约束</h2>
            <StatGrid items={c.constraints} />
          </section>

          <section>
            <h2 className="mb-3 font-mono text-xs text-ink-3">/ 架构</h2>
            <PipelineDiagram data={diagrams[c.diagram]} />
          </section>

          <section className="rounded-lg border border-line bg-card px-5 py-4 sm:px-7 sm:py-5">
            <h2 className="mb-3 font-mono text-xs text-ink-3">/ 详情</h2>
            <Markdown src={body} missing={`content/cases/${c.slug}.md`} />
          </section>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-20">
          <div className="rounded-lg border border-line bg-card p-4">
            <div className="mb-3 font-mono text-xs text-ink-3">/ 效果指标</div>
            <ul className="space-y-3">
              {c.metrics.map((m) => (
                <li key={m.label}>
                  <div className="font-mono text-base font-medium text-accent">{m.value}</div>
                  <div className="text-xs leading-5 text-ink-2">
                    {m.label}
                    {m.hint && <span className="text-ink-3"> · {m.hint}</span>}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-lg border border-line bg-card p-4 font-mono text-xs">
            <div className="mb-2 text-ink-3">/ 导航</div>
            <div className="space-y-1.5">
              {prev ? (
                <Link to={`/cases/${prev.slug}`} className="block truncate text-ink-2 hover:text-accent">
                  ← {prev.index} {prev.title}
                </Link>
              ) : (
                <Link to="/cases" className="block text-ink-2 hover:text-accent">
                  ← 案例列表
                </Link>
              )}
              {next ? (
                <Link to={`/cases/${next.slug}`} className="block truncate text-ink-2 hover:text-accent">
                  → {next.index} {next.title}
                </Link>
              ) : (
                <Link to="/architecture" className="block text-ink-2 hover:text-accent">
                  → 搜推架构专题
                </Link>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2 font-mono text-xs text-ink-3">
            <WarnTag>口径</WarnTag>
            <span>指标为相对变化，不含公司绝对金额</span>
          </div>
        </aside>
      </div>
    </PageShell>
  )
}
