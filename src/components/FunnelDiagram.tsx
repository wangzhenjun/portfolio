import { useState } from 'react'
import { Link } from 'react-router-dom'
import { layers } from '../data/architecture'

interface Props {
  compact?: boolean
  activeId?: string
  onSelect?: (id: string) => void
}

/** 搜推纵向漏斗 L0 → L5。compact 用于首页缩略；完整模式可点击查看分层详情。 */
export default function FunnelDiagram({ compact, activeId, onSelect }: Props) {
  const [hover, setHover] = useState<string | null>(null)
  const active = activeId ?? hover

  return (
    <div className="overflow-hidden rounded-lg border border-line bg-card">
      <div className="flex items-center justify-between border-b border-line px-4 py-2 font-mono text-xs text-ink-3">
        <span>pipeline / L0 → L5</span>
        <span>{compact ? <Link to="/architecture" className="hover:text-accent">架构专题 →</Link> : '点击分层查看详情'}</span>
      </div>
      <div className="dot-grid p-3 sm:p-4">
        {layers.map((l, i) => {
          const inset = i * (compact ? 4 : 10)
          const isActive = active === l.id
          const interactive = Boolean(onSelect)
          return (
            <div
              key={l.id}
              className={`mb-1.5 flex items-center gap-3 rounded-md border px-3 py-2 transition-colors ${
                compact ? '' : 'cursor-default'
              } ${interactive ? 'cursor-pointer' : ''} ${
                isActive ? 'border-accent bg-accent-soft' : 'border-line bg-card hover:border-line-strong'
              }`}
              style={{ width: `calc(100% - ${inset}px)`, marginLeft: inset }}
              onMouseEnter={() => setHover(l.id)}
              onMouseLeave={() => setHover(null)}
              onClick={() => onSelect?.(l.id)}
            >
              <span className="w-7 shrink-0 font-mono text-xs text-accent">{l.id}</span>
              <span className={`shrink-0 font-medium text-ink ${compact ? 'text-sm' : 'text-sm sm:text-base'}`}>
                {l.name}
              </span>
              <span className="hidden truncate text-xs text-ink-2 sm:inline">{l.goal}</span>
            </div>
          )
        })}
      </div>
      {compact && (
        <div className="flex flex-wrap gap-1.5 border-t border-line px-4 py-2.5">
          {['特征平台', '样本与模型平台', '实验与稳定性治理', 'Kafka + Milvus 数据底座'].map((s) => (
            <span key={s} className="rounded bg-paper px-2 py-0.5 font-mono text-xs text-ink-3">
              {s}
            </span>
          ))}
        </div>
      )}
    </div>
  )
}
