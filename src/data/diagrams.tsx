import type { ReactNode } from 'react'
import type { DiagramKey } from './cases'
import type { PipelineData } from '../components/PipelineDiagram'
import { ShareBar } from '../components/PipelineDiagram'

const qpShare: ReactNode = (
  <div>
    <div className="mb-1.5 font-mono text-xs text-ink-3">精排候选构成 · 五级相关性分层</div>
    <ShareBar
      segments={[
        { label: 'L4 高相关', pct: 70 },
        { label: 'L3 – L0', pct: 30, muted: true },
      ]}
    />
  </div>
)

export const diagrams: Record<DiagramKey, PipelineData> = {
  'recall-fusion': {
    title: 'recall / multi-channel → fusion',
    caption: '多路并行召回与融合层（乐信推荐）',
    lanes: [
      {
        group: '兴趣扩展 · 回应长期兴趣缺失',
        items: ['30 天行为 ItemCF', '30 天行为 ALS', '点击序列重定向', '实时兴趣', '分实物 / 虚拟热门'],
      },
      {
        group: '向量与协同 · 回应向量召回薄弱',
        items: ['DSSM 双塔 U2I（Milvus Top100）', '实时 item2vec（30d / 48h）', 'ItemCF（30d / 48h）', 'Qwen3-Embedding 语义召回', 'EGES 图召回'],
      },
      {
        group: '画像与新品 · 回应新品曝光',
        items: ['用户兴趣画像召回（品牌 / 类目 / 价格带）', '新品倒排召回（评分卡入池）'],
      },
    ],
    stages: [
      {
        name: '融合层',
        accent: true,
        notes: [
          '各路配额 quota（可配）',
          '截断到候选上限，截断先于轮询，避免热门路撑爆服务',
          '蛇形 Round-Robin + SPU 维度稳定去重（同 ID 保最高分 / 同品类 ≤ N）',
          '合并召回来源标签，供下游做初始分档',
        ],
      },
      { name: '粗排', notes: ['轻量双塔', '新品中高相关性筛选'] },
      {
        name: '精排',
        notes: ['分场景 MMoE', '新品加权', '「曝光达标退出 / 低效退出」闭环'],
      },
      { name: '重排', notes: ['多样性 + 相关性分层 + 风控硬过滤'] },
    ],
  },
  'search-qp': {
    title: 'search / query understanding → relevance',
    caption: 'QP 三层意图识别与相关性分层（乐信搜索）',
    lanes: [
      { group: '搜前', items: ['暗纹词', '联想词多源召回', 'Suggest 纠错'] },
      { group: 'Query 预处理', items: ['LSTM 统一分词', '中心词提取', '纠错', '类目 / 品牌标注'] },
    ],
    stages: [
      {
        name: '意图识别 · 三层混合架构',
        accent: true,
        notes: ['① 人工规则', '② 用户行为统计', '③ textCNN + Qwen 大模型'],
      },
      { name: 'QP 输出', notes: ['品牌 Top5', '类目 Top3', '分级相关性分数'] },
      {
        name: '多路召回 + 相关性分层',
        notes: ['五级相关性分层（L4 → L0）', '大幅降低空结果率'],
      },
      {
        name: '蛇形轮询融合',
        notes: ['带相关性分层的轮询融合', '高相关商品不被低相关候选淹没'],
      },
      { name: '精排 / 重排', notes: ['相关性约束下排序'] },
    ],
    extra: qpShare,
  },
  'overseas-rec': {
    title: 'recommendation / multi-site, 0 → 1',
    caption: '海外多站点推荐系统全链路（唯品会）',
    lanes: [
      { group: '多站点', items: ['新加坡', '马来西亚', '泰国', '中国香港'] },
      {
        group: '召回 · 8+ 路',
        items: ['新热商品', '价格段', 'Content-Based', 'UserCF', 'Item2Vec', 'DeepWalk 图召回', 'DSSM 双塔'],
      },
    ],
    stages: [
      { name: '统一向量召回引擎', accent: true, notes: ['Milvus 统一承载各路向量检索'] },
      {
        name: '排序演进',
        notes: ['LR 基线 → LightGBM → 多任务学习（CTR / CVR）', '保障线上线下特征一致性'],
      },
      { name: '重排', notes: ['MMR 多样性算法', '品类 / 品牌 / 价格段多维打散'] },
      {
        name: 'A/B 与分析',
        notes: ['拆分新老客、拆分站点', '分析特征相关性与各站点用户兴趣差异'],
      },
    ],
  },
  'interest-profile': {
    title: 'profile / interest abstraction, two paths',
    caption: '用户兴趣画像与行为序列建模（腾讯视频）',
    lanes: [
      { group: '输入特征', items: ['用户属性', '统计长短期兴趣', '播放行为', '演职人员', '标签维度'] },
      { group: '隐式兴趣模型', items: ['Item2Vec', 'DSSM', 'Attention'] },
    ],
    stages: [
      {
        name: '兴趣抽象模型',
        accent: true,
        notes: ['MLP / XGBoost 显式判别', '可复用至 PC 端 / TV 端'],
      },
      { name: '判别式路径', notes: ['对候选标签打分'] },
      {
        name: '生成式路径',
        notes: ['用户侧编码器 → 兴趣 Embedding → 向量检索匹配标签'],
      },
      {
        name: '产出与下游',
        notes: ['User / Item Embedding', 'U2I、I2I 召回与排序特征', '长视频推荐 / 智能运营 / 商业化 / 智能 Push'],
      },
    ],
  },
}
