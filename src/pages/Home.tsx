import { useState } from 'react'
import { Link } from 'react-router-dom'
import { profile } from '../data/profile'
import { cases } from '../data/cases'
import PageShell from '../components/PageShell'
import { Section, Tag } from '../components/Section'
import FunnelDiagram from '../components/FunnelDiagram'

function CopyChip({ label, value, href }: { label: string; value: string; href?: string }) {
  const [copied, setCopied] = useState(false)
  const cls =
    'inline-flex items-center gap-2 rounded-md border border-line bg-card px-3 py-1.5 font-mono text-sm text-ink transition-colors hover:border-line-strong'
  if (href) {
    return (
      <a className={cls} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
        <span className="text-ink-3">{label}</span>
        <span>{value}</span>
      </a>
    )
  }
  return (
    <button
      className={cls}
      onClick={() => {
        navigator.clipboard?.writeText(value).then(
          () => {
            setCopied(true)
            setTimeout(() => setCopied(false), 1500)
          },
          () => setCopied(false),
        )
      }}
    >
      <span className="text-ink-3">{label}</span>
      <span>{value}</span>
      <span className="text-xs text-accent">{copied ? '已复制' : '复制'}</span>
    </button>
  )
}

export default function Home() {
  return (
    <PageShell>
      <section className="grid gap-10 py-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:items-start">
        <div>
          <p className="font-mono text-xs text-accent">
            // search &amp; recommendation algorithm engineer
          </p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            {profile.name}
          </h1>
          <p className="mt-2 font-mono text-sm text-ink-3">{profile.title}</p>
          <p className="mt-6 max-w-xl text-base leading-7 text-ink-2">{profile.tagline}</p>

          <div className="mt-6 flex flex-wrap gap-2">
            <CopyChip label="email" value={profile.email} href={`mailto:${profile.email}`} />
            <CopyChip label="wechat" value={profile.wechat} />
            <CopyChip label="github" value="wangzhenjun" href={profile.github} />
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/cases"
              className="rounded-md bg-accent px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90"
            >
              查看项目案例 →
            </Link>
            <Link
              to="/architecture"
              className="rounded-md border border-line-strong bg-card px-4 py-2 text-sm text-ink transition-colors hover:border-ink"
            >
              搜推架构专题
            </Link>
            <Link
              to="/resume"
              className="rounded-md border border-line-strong bg-card px-4 py-2 text-sm text-ink transition-colors hover:border-ink"
            >
              完整简历
            </Link>
          </div>
        </div>

        <FunnelDiagram compact />
      </section>

      <Section index="00" title="核心数据" desc="以下为各段经历中的代表性业务结果，口径详见对应案例。">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line md:grid-cols-4">
          {profile.kpis.map((k) => (
            <div key={k.label} className="bg-card px-5 py-5">
              <div className="font-mono text-3xl font-medium tracking-tight text-ink">{k.value}</div>
              <div className="mt-1.5 text-xs leading-5 text-ink-3">{k.label}</div>
            </div>
          ))}
        </div>
      </Section>

      <Section
        index="01"
        title="精选案例"
        desc="每个案例按「背景与约束 → 我的角色 → 关键决策与取舍 → 架构 → 效果 → 复盘」展开。"
        action={
          <Link to="/cases" className="font-mono text-sm text-accent hover:underline">
            全部案例 →
          </Link>
        }
      >
        <div className="grid gap-4 md:grid-cols-2">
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
              <h3 className="mt-3 text-lg font-semibold leading-snug text-ink group-hover:text-accent">
                {c.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-ink-2">{c.problem}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {c.tags.slice(0, 4).map((t) => (
                  <Tag key={t}>{t}</Tag>
                ))}
              </div>
              <div className="mt-auto flex flex-wrap gap-x-5 gap-y-1 pt-4">
                {c.metrics.slice(0, 2).map((m) => (
                  <span key={m.label} className="font-mono text-xs text-ink-2">
                    <span className="text-accent">{m.value}</span> {m.label}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </Section>

      <Section index="02" title="能力矩阵">
        <div className="overflow-hidden rounded-lg border border-line">
          <dl className="divide-y divide-line bg-card">
            {profile.skills.map((s) => (
              <div key={s.area} className="grid gap-1 px-5 py-3.5 sm:grid-cols-[9rem_minmax(0,1fr)] sm:gap-6">
                <dt className="font-mono text-sm text-ink">{s.area}</dt>
                <dd className="text-sm leading-6 text-ink-2">{s.items}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>
    </PageShell>
  )
}
