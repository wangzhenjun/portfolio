import { Link } from 'react-router-dom'
import { cases } from '../data/cases'
import PageShell from '../components/PageShell'
import { Section, Tag } from '../components/Section'

export default function CaseList() {
  return (
    <PageShell>
      <div className="font-mono text-xs text-ink-3">~/cases</div>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink">项目案例</h1>
      <p className="mt-2 max-w-3xl text-sm leading-6 text-ink-2">
        共 {cases.length} 个案例，覆盖多路召回、Query 理解、从 0 到 1 系统搭建与用户画像四个方向。每个案例按「背景与约束 →
        我的角色 → 关键决策与取舍 → 效果 → 复盘」展开，指标均为线上 A/B 或业务口径的相对变化。
      </p>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {cases.map((c) => (
          <Link
            key={c.slug}
            to={`/cases/${c.slug}`}
            className="group flex flex-col rounded-lg border border-line bg-card p-5 transition-colors hover:border-line-strong"
          >
            <div className="flex items-center justify-between font-mono text-xs text-ink-3">
              <span>
                <span className="text-accent">{c.index}</span> / {c.company}
              </span>
              <span>{c.period}</span>
            </div>
            <h2 className="mt-3 text-lg font-semibold leading-snug text-ink group-hover:text-accent">
              {c.title}
            </h2>
            <p className="mt-2 text-sm leading-6 text-ink-2">{c.summary}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {c.tags.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>
            <div className="mt-auto flex flex-wrap gap-x-5 gap-y-1 pt-4">
              {c.metrics.slice(0, 3).map((m) => (
                <span key={m.label} className="font-mono text-xs text-ink-2">
                  <span className="text-accent">{m.value}</span> {m.label}
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>

      <Section
        index="next"
        title="架构专题"
        desc="案例之外的系统性内容：L0 → L5 纵向漏斗、三条旁路系统与降级治理。"
      >
        <Link
          to="/architecture"
          className="inline-flex items-center gap-2 rounded-md border border-line-strong bg-card px-4 py-2 text-sm text-ink transition-colors hover:border-ink"
        >
          进入搜推架构专题 →
        </Link>
      </Section>
    </PageShell>
  )
}
