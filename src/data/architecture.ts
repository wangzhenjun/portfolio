export interface Layer {
  id: string
  name: string
  goal: string
  items: string[]
  note?: string
}

export const layers: Layer[] = [
  {
    id: 'L0',
    name: '接入',
    goal: '一次请求的入口治理',
    items: ['场景路由', 'AB 分流', '限流熔断', '算力预算分配器'],
    note: '请求级算力预算分配器对高价值 / 长尾用户分链路；风控策略前置到流量层调控。',
  },
  {
    id: 'L1',
    name: '召回',
    goal: '多路并行 + 融合',
    items: ['多路并行召回', '融合层（配额 / 截断 / 蛇形轮询）', 'Milvus 向量检索', '新品冷启动入池'],
    note: 'U2I / I2I 统一走 Milvus：HNSW 索引、分片 + 副本、标量前置过滤。',
  },
  {
    id: 'L2',
    name: '粗排',
    goal: '万 → 千',
    items: ['轻量双塔', '新品中高相关性筛选'],
  },
  {
    id: 'L3',
    name: '精排',
    goal: '多目标打分',
    items: ['分场景 MMoE', 'pCTR · pCVR · 留存', 'match-in / 强意图 / 高价值交叉特征', '行为序列特征'],
    note: '从全场景混合模型升级为分场景多目标模型。',
  },
  {
    id: 'L4',
    name: '重排',
    goal: '多样性与硬约束',
    items: ['多样性打散', '相关性分层', '风控硬过滤'],
  },
  {
    id: 'L5',
    name: '响应组装',
    goal: '可解释与可排查',
    items: ['trace_id', '全链路埋点', '异步写 Kafka'],
  },
]

export const sidecars = [
  {
    name: '特征平台',
    points: ['Kafka → Flink 滑窗实时特征', '离线 Spark 批特征', '统一 DSL 双跑一致', 'PIT 快照防穿越'],
  },
  {
    name: '样本与模型平台',
    points: ['样本工厂 PIT join', 'PyTorch 训练 → ONNX 导出', '灰度 → 影子 → 全量', '一键回滚'],
  },
  {
    name: '实验与稳定性治理',
    points: ['AB 正交分层', 'SRM 校验', 'CUPED 降方差', '熔断 → 限流 → 砍召回路 → 热门兜底'],
  },
]

export const foundation = [
  { name: 'Kafka', desc: '统一行为流，实时特征与埋点的数据源' },
  {
    name: 'Milvus',
    desc: '统一向量底座：HNSW 索引、分片 + 副本、标量前置过滤，P99 < 25ms',
  },
]

export const principles = [
  {
    title: '约束驱动',
    desc: '先立可快速迭代的最小闭环再平台化；先识别真实约束（如 43% 用户无真实样本），再决定架构投入。',
  },
  {
    title: '纵向漏斗',
    desc: 'L0 → L5 每层职责单一，叙事重心从单点模型迁移到系统。',
  },
  {
    title: '旁路系统',
    desc: '特征、样本与模型、实验与稳定性三条纵向旁路独立演进，支撑主链路快速迭代。',
  },
  {
    title: '一致性',
    desc: '统一 DSL 双跑保证线上线下特征一致，PIT 快照与 PIT join 防止特征 / 样本穿越。',
  },
  {
    title: '可降级',
    desc: '依赖挂掉如何降级是设计的一部分：熔断 → 限流 → 砍召回路 → 热门兜底。',
  },
]

export const degradeChain = ['熔断', '限流', '砍召回路', '热门兜底']
export const releaseChain = ['灰度', '影子', '全量']
