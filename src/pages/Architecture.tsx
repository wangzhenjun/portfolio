import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  layers,
  sidecars,
  foundation,
  principles,
  degradeChain,
  releaseChain,
} from '../data/architecture'
import PageShell from '../components/PageShell'
import { Section, Chain } from '../components/Section'
import FunnelDiagram from '../components/FunnelDiagram'

export default function Architecture() {
  const [active, setActive] = useState(layers[0].id)
  const layer = layers.find((l) => l.id === active) ?? layers[0]

  return (
    <PageShell wide>
      <div className="font-mono text-xs text-ink-3">~/architecture</div>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink">搜推架构设计</h1>
      <p className="mt-3 max-w-4xl text-sm leading-6 text-ink-2">
        以「约束驱动 + 纵向漏斗 + 旁路系统」组织搜推中台：先立可快速迭代的最小闭环再平台化。设计重心在系统而非单点模型：分层职责、线上线下特征一致性、依赖挂掉如何降级。
      </p>

      <Section index="01" title="纵向漏斗 L0 → L5" desc="点击任一层查看职责、组成与降级策略。">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-start">
          <FunnelDiagram activeId={layer.id} onSelect={setActive} />
          <div className="rounded-lg border border-line bg-card p-5">
            <div className="flex items-baseline gap-3">
              <span className="font-mono text-sm text-accent">{layer.id}</span>
              <h3 className="text-lg font-semibold text-ink">{layer.name}</h3>
              <span className="text-sm text-ink-3">{layer.goal}</span>
            </div>

            <div className="mt-4 font-mono text-xs text-ink-3">/ 组成</div>
            <ul className="mt-1.5 flex flex-wrap gap-1.5">
              {layer.items.map((it) => (
                <li key={it} className="rounded border border-line bg-paper px-2 py-1 text-xs text-ink">
                  {it}
                </li>
              ))}
            </ul>

            <div className="mt-4 font-mono text-xs text-ink-3">/ 设计要点</div>
            <p className="mt-1.5 text-sm leading-6 text-ink-2">
              {layer.note ?? '该层暂无补充说明，待完善。'}
            </p>

            <div className="mt-4 font-mono text-xs text-ink-3">/ 相关案例</div>
            <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 font-mono text-sm">
              {relatedCases(layer.id).map((r) => (
                <Link key={r.to} to={r.to} className="text-accent hover:underline">
                  {r.label} →
                </Link>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section index="02" title="三条纵向旁路" desc="与主链路解耦、独立演进，支撑主链路快速迭代。">
        <div className="grid gap-4 md:grid-cols-3">
          {sidecars.map((s) => (
            <div key={s.name} className="rounded-lg border border-line bg-card p-5">
              <h3 className="font-mono text-sm text-ink">{s.name}</h3>
              <ul className="mt-3 space-y-1.5">
                {s.points.map((p) => (
                  <li key={p} className="flex gap-2 text-sm leading-6 text-ink-2">
                    <span className="mt-px text-ink-3">·</span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <Section index="03" title="统一数据底座" desc="实时与离线共用一套行为流与向量底座。">
        <div className="grid gap-4 md:grid-cols-2">
          {foundation.map((f) => (
            <div key={f.name} className="rounded-lg border border-line bg-card p-5">
              <div className="font-mono text-sm text-ink">{f.name}</div>
              <p className="mt-1.5 text-sm leading-6 text-ink-2">{f.desc}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section index="04" title="稳定性与发布治理" desc="降级与发布都是架构设计的一部分。">
        <div className="space-y-5">
          <div>
            <div className="mb-2 font-mono text-xs text-ink-3">/ 依赖降级链路</div>
            <Chain items={degradeChain} />
          </div>
          <div>
            <div className="mb-2 font-mono text-xs text-ink-3">/ 模型发布流程</div>
            <Chain items={releaseChain} note="全量阶段支持一键回滚" />
          </div>
        </div>
      </Section>

      <Section index="05" title="设计原则">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {principles.map((p) => (
            <div key={p.title} className="rounded-lg border border-line bg-card p-5">
              <h3 className="font-mono text-sm text-accent">{p.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink-2">{p.desc}</p>
            </div>
          ))}
        </div>
      </Section>
    </PageShell>
  )
}

function relatedCases(id: string) {
  const map: Record<string, { to: string; label: string }[]> = {
    L0: [{ to: '/cases/lexin-recall', label: '案例 01 样本与多路召回' }],
    L1: [
      { to: '/cases/lexin-recall', label: '案例 01 多路召回与融合' },
      { to: '/cases/vipshop-overseas-rec', label: '案例 03 海外推荐 0 → 1' },
    ],
    L2: [{ to: '/cases/lexin-recall', label: '案例 01 新品筛选' }],
    L3: [
      { to: '/cases/lexin-recall', label: '案例 01 分场景 MMoE' },
      { to: '/cases/tencent-video-profile', label: '案例 04 兴趣抽象模型' },
    ],
    L4: [
      { to: '/cases/lexin-search-qp', label: '案例 02 相关性分层' },
      { to: '/cases/vipshop-overseas-rec', label: '案例 03 MMR 多样性' },
    ],
    L5: [{ to: '/cases/lexin-search-qp', label: '案例 02 可解释排查' }],
  }
  return map[id] ?? []
}
