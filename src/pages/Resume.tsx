import { useState } from 'react'
import { Link } from 'react-router-dom'
import { profile } from '../data/profile'
import { jobs } from '../data/jobs'
import PageShell from '../components/PageShell'
import { Markdown } from '../lib/markdown'

const sections = [
  { id: 'experience', label: '工作经历' },
  { id: 'skills', label: '专业技能' },
  { id: 'patent', label: '专利' },
  { id: 'education', label: '教育经历' },
  { id: 'awards', label: '获奖' },
]

export default function Resume() {
  const [printing, setPrinting] = useState(false)
  return (
    <PageShell wide>
      <div className="font-mono text-xs text-ink-3">~/resume</div>
      <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight text-ink">{profile.name}</h1>
          <p className="mt-1 text-sm text-ink-2">
            {profile.title} · {profile.location}
          </p>
        </div>
        <button
          onClick={() => {
            setPrinting(true)
            setTimeout(() => window.print(), 50)
            setTimeout(() => setPrinting(false), 4000)
          }}
          className="no-print rounded-md border border-line-strong bg-card px-4 py-2 text-sm text-ink transition-colors hover:border-ink"
        >
          {printing ? '正在调起打印…' : '打印 / 另存为 PDF'}
        </button>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[13rem_minmax(0,1fr)] lg:items-start">
        <nav className="no-print lg:sticky lg:top-20">
          <div className="mb-3 font-mono text-xs text-ink-3">/ index</div>
          <ul className="space-y-1 font-mono text-sm">
            {sections.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`} className="text-ink-2 hover:text-accent">
                  <span className="text-ink-3">#</span> {s.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-6 space-y-1.5 font-mono text-xs text-ink-2">
            <div>
              <span className="text-ink-3">email</span> {profile.email}
            </div>
            <div>
              <span className="text-ink-3">wechat</span> {profile.wechat}
            </div>
            <a href={profile.github} target="_blank" rel="noreferrer" className="block text-accent hover:underline">
              github.com/wangzhenjun
            </a>
            <div>
              <Link to="/cases" className="text-accent hover:underline">
                → 查看项目案例
              </Link>
            </div>
          </div>
        </nav>

        <div className="min-w-0 space-y-10">
          <section id="experience" className="scroll-mt-20">
            <h2 className="mb-4 border-b border-line pb-2 text-xl font-semibold text-ink">工作经历</h2>
            <div className="space-y-6">
              {jobs.map((j) => (
                <article key={j.id} className="print-block rounded-lg border border-line bg-card p-5 sm:p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="text-lg font-semibold text-ink">{j.company}</h3>
                    <span className="font-mono text-xs text-ink-3">
                      {j.location} · {j.period}
                    </span>
                  </div>
                  <div className="mt-1 font-mono text-xs text-ink-2">
                    {j.title}
                    {j.grade && <span className="text-ink-3"> · {j.grade}</span>}
                  </div>
                  <div className="text-xs text-ink-3">{j.org}</div>
                  <div className="mt-4">
                    <Markdown src={j.body} missing={`content/jobs/${j.id}.md`} />
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section id="skills" className="scroll-mt-20">
            <h2 className="mb-4 border-b border-line pb-2 text-xl font-semibold text-ink">专业技能</h2>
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
          </section>

          <section id="patent" className="scroll-mt-20">
            <h2 className="mb-4 border-b border-line pb-2 text-xl font-semibold text-ink">专利</h2>
            <div className="rounded-lg border border-line bg-card p-5">
              <div className="font-medium text-ink">{profile.patent.name}</div>
              <div className="mt-1 font-mono text-xs text-ink-3">{profile.patent.meta}</div>
            </div>
          </section>

          <section id="education" className="scroll-mt-20">
            <h2 className="mb-4 border-b border-line pb-2 text-xl font-semibold text-ink">教育经历</h2>
            <div className="grid gap-3 md:grid-cols-2">
              {profile.education.map((e) => (
                <div key={e.school} className="rounded-lg border border-line bg-card p-5">
                  <div className="font-medium text-ink">{e.school}</div>
                  <div className="mt-1 text-sm text-ink-2">
                    {e.major} · {e.degree}
                  </div>
                  <div className="mt-1 font-mono text-xs text-ink-3">
                    {e.period} · {e.place}
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section id="awards" className="scroll-mt-20">
            <h2 className="mb-4 border-b border-line pb-2 text-xl font-semibold text-ink">获奖</h2>
            <ul className="list-disc space-y-1 pl-5 text-sm leading-6 text-ink-2">
              {profile.awards.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </PageShell>
  )
}
