import type { ReactNode } from 'react'

export interface PipelineData {
  title: string
  caption: string
  lanes: { group: string; items: string[] }[]
  stages: { name: string; notes: string[]; accent?: boolean }[]
  extra?: ReactNode
}

/**
 * 通用「多路输入 → 多级处理」流程图。
 * 左侧为输入通道（按组归类），右侧为处理阶段；纯 CSS 实现，无运行时图形库。
 */
export default function PipelineDiagram({ data }: { data: PipelineData }) {
  return (
    <figure className="overflow-hidden rounded-lg border border-line bg-card">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-2 border-b border-line px-4 py-2.5">
        <span className="font-mono text-xs text-accent">{data.title}</span>
        <span className="text-xs text-ink-3">{data.caption}</span>
      </figcaption>
      <div className="grid gap-4 p-4 lg:grid-cols-[minmax(0,1fr)_2.25rem_minmax(0,1.1fr)]">
        <div className="space-y-3">
          {data.lanes.map((lane) => (
            <div key={lane.group}>
              <div className="mb-1.5 font-mono text-xs text-ink-3">{lane.group}</div>
              <div className="flex flex-wrap gap-1.5">
                {lane.items.map((it) => (
                  <span
                    key={it}
                    className="rounded border border-line bg-paper px-2 py-1 text-xs text-ink"
                  >
                    {it}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="hidden items-center justify-center font-mono text-xl text-ink-3 lg:flex">
          →
        </div>
        <div className="flex items-center justify-center font-mono text-ink-3 lg:hidden">↓</div>

        <ol className="relative space-y-2 border-l border-line-strong pl-4">
          {data.stages.map((s) => (
            <li key={s.name} className="relative">
              <span
                className={`absolute -left-[21px] top-2 h-2.5 w-2.5 rounded-full ${
                  s.accent ? 'bg-accent' : 'bg-line-strong'
                }`}
              />
              <div className={`rounded-md border px-3 py-2 ${s.accent ? 'border-accent/50 bg-accent-soft' : 'border-line bg-paper'}`}>
                <div className="text-sm font-medium text-ink">{s.name}</div>
                <ul className="mt-1 space-y-0.5">
                  {s.notes.map((n) => (
                    <li key={n} className="text-xs leading-5 text-ink-2">
                      {n}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
      {data.extra && <div className="border-t border-line px-4 py-3">{data.extra}</div>}
    </figure>
  )
}

/** 分层占比条：例如 L4 占精排候选 70%。 */
export function ShareBar({
  segments,
}: {
  segments: { label: string; pct: number; muted?: boolean }[]
}) {
  return (
    <div>
      <div className="flex h-9 w-full overflow-hidden rounded-md font-mono text-xs">
        {segments.map((s) => (
          <div
            key={s.label}
            style={{ width: `${s.pct}%` }}
            className={`flex items-center justify-center ${
              s.muted ? 'bg-line text-ink-2' : 'bg-accent text-white'
            }`}
          >
            {s.label} · {s.pct}%
          </div>
        ))}
      </div>
    </div>
  )
}
