export interface Metric {
  label: string
  value: string
  /** 改造前 / 基线等信息 */
  hint?: string
}

export type DiagramKey = 'recall-fusion' | 'search-qp' | 'overseas-rec' | 'interest-profile'

export interface CaseMeta {
  slug: string
  index: string
  company: string
  period: string
  role: string
  title: string
  summary: string
  /** 一句话问题定义 */
  problem: string
  tags: string[]
  diagram: DiagramKey
  /** 约束条件：业务规模、改造前基线 */
  constraints: Metric[]
  /** 结果指标 */
  metrics: Metric[]
}

const meta: CaseMeta[] = [
  {
    slug: 'lexin-recall',
    index: '01',
    company: '乐信集团',
    period: '2024.08 – 至今',
    role: '搜索 + 推荐全链路算法负责人',
    title: '推荐系统：样本体系重构与多路召回',
    summary: '在 43% 用户未见真实样本、长尾曝光仅 5%～8% 的条件下，先重建样本可信度，再以多路并行召回与融合层把向量召回从 0.44% 的边缘通道做成主力。',
    problem: '长尾与新品曝光不足，且样本不可信，模型在学被稀释的信号。',
    tags: ['多路召回', 'DSSM 双塔', 'Qwen3-Embedding', 'Milvus', '样本体系'],
    diagram: 'recall-fusion',
    constraints: [
      { label: '可推荐物料', value: '30 万+' },
      { label: '长尾商品曝光 PV 占比', value: '5%～8%', hint: '改造前' },
      { label: 'U2I 向量召回独占比', value: '0.44%', hint: '改造前' },
      { label: '未见真实样本的用户', value: '43%', hint: '改造前' },
      { label: 'Milvus 向量检索', value: 'P99 < 25ms' },
    ],
    metrics: [
      { label: '整体成交金额', value: '+14.22%' },
      { label: 'CTR / CVR', value: '+15%' },
      { label: '新品长尾曝光', value: '+20%+' },
      { label: '购物首页成交金额', value: '+28.28%', hint: '样本体系重构后' },
      { label: 'DSSM 购物页 / 日历页', value: '+6.46% / +17.09%' },
      { label: '多路兴趣召回', value: '+7.45%' },
      { label: '蛇形融合（上下文推荐）', value: '+9.31%' },
    ],
  },
  {
    slug: 'lexin-search-qp',
    index: '02',
    company: '乐信集团',
    period: '2024.08 – 至今',
    role: '搜索算法负责人',
    title: '搜索：QP 三层意图识别与相关性分层',
    summary: '以「规则 → 行为统计 → textCNN + Qwen」三层架构重写 Query 理解，并用五级相关性分层约束候选构成，让高相关商品稳定占据精排候选的 70%。',
    problem: '搜索意图识别不准、空结果率高，高相关商品被低相关候选淹没。',
    tags: ['Query 理解', 'textCNN', 'Qwen 大模型', '相关性分层', '蛇形融合'],
    diagram: 'search-qp',
    constraints: [
      { label: '意图识别', value: '三层混合架构' },
      { label: '相关性分档', value: '五级（L4 → L0）' },
      { label: 'L4 高相关商品占精排候选', value: '70%' },
      { label: 'QP 输出', value: '品牌 Top5 + 类目 Top3' },
    ],
    metrics: [
      { label: '搜索 CTR', value: '+12%+' },
      { label: '搜索 GMV', value: '+15%+', hint: '累计' },
      { label: '搜索 UVCTR', value: '+14.9%' },
      { label: '搜索成交金额', value: '+5.26%', hint: '样本体系重构后' },
    ],
  },
  {
    slug: 'vipshop-overseas-rec',
    index: '03',
    company: '唯品会',
    period: '2023.03 – 2024.07',
    role: '海外业务算法负责人',
    title: '海外多站点推荐系统：从 0 到 1',
    summary: '为新加坡、马来西亚、泰国、中国香港等站点从零搭建完整推荐系统：8+ 路召回、Milvus 统一向量引擎、三阶段排序演进，相对人工运营基线 CTR +85%。',
    problem: '海外站点没有个性化推荐能力，货品曝光依赖人工运营策略。',
    tags: ['0 → 1', '多站点', 'Milvus', 'LightGBM', '多任务学习', 'MMR'],
    diagram: 'overseas-rec',
    constraints: [
      { label: '覆盖站点', value: '新加坡 / 马来西亚 / 泰国 / 中国香港等' },
      { label: '召回通道', value: '8+ 路' },
      { label: '对比基线', value: '人工运营策略' },
    ],
    metrics: [
      { label: 'CTR', value: '+85%', hint: '相对人工运营策略基线' },
      { label: 'GMV', value: '+100%', hint: '相对人工运营策略基线' },
      { label: '场景覆盖', value: '全业务场景' },
    ],
  },
  {
    slug: 'tencent-video-profile',
    index: '04',
    company: '腾讯',
    period: '2020.10 – 2023.01',
    role: '高级算法研究员',
    title: '腾讯视频：用户兴趣画像与行为序列建模',
    summary: '为亿级用户重建兴趣画像：把统计式显式画像升级为可复用的兴趣抽象模型，并以双塔同时实现判别式打分与生成式向量检索两条路径。',
    problem: '统计式显式画像无法综合长短期兴趣，也挖不出标签之间的关系。',
    tags: ['用户画像', '双塔', 'XGBoost', 'Item2Vec', 'Attention', 'TensorFlow'],
    diagram: 'interest-profile',
    constraints: [
      { label: '用户规模', value: '亿级' },
      { label: '覆盖终端', value: '长视频 / 中视频 / TV 端 / PC 端' },
    ],
    metrics: [
      { label: '感兴趣标签 Top10 准确度', value: '+13%', hint: '问卷离线评估' },
      { label: '人均播放时长', value: '+1.54%', hint: '召回 A/B 整桶' },
      { label: '有效 CTR', value: '+1.36%', hint: '召回 A/B 整桶' },
      { label: '曝光人均 VV', value: '+23.62%', hint: '序列建模累计' },
      { label: '游戏场景人均播放时长', value: '+16.71%' },
      { label: '中视频全局人均时长', value: '+10%' },
      { label: 'TV 端中视频人均播放时长', value: '+9.7%' },
    ],
  },
]

// 案例正文在构建期内联进 bundle，不做运行时 fetch —— 从源头消除内容 404。
const bodies = import.meta.glob('../../content/cases/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

export const cases: CaseMeta[] = meta

export function getCase(slug: string | undefined) {
  return meta.find((c) => c.slug === slug)
}

export function getCaseBody(slug: string): string | undefined {
  return bodies[`../../content/cases/${slug}.md`]
}
