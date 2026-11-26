export const profile = {
  name: '王振军',
  title: '推荐算法 / 搜索算法 / AI 算法',
  tagline:
    '9 年+ 推荐 / 搜索算法经验，横跨新闻资讯、游戏社区、长视频、跨境电商、分期电商五个领域。三次从 0 到 1 搭建推荐系统，擅长以全链路 owner 视角组织搜推架构：分层职责、样本可信度、线上线下特征一致性与降级治理。',
  location: '深圳 · 意向城市不限',
  email: '315404132@qq.com',
  wechat: 'wzhj361',
  github: 'https://github.com/wangzhenjun',
  kpis: [
    { value: '9 年+', label: '推荐 / 搜索算法经验' },
    { value: '3 次', label: '从 0 到 1 搭建推荐系统' },
    { value: '+29.5pt', label: '搜推 GMV 占比提升' },
    { value: '+36%', label: '推荐 UVCTR（累计）' },
  ],
  skills: [
    { area: '算法方向', items: '召回 / 粗排 / 精排 / 重排全链路、Query 理解、相关性分层、用户画像、多目标建模（ESMM / MMoE / PLE）、序列建模（DIN / DIEN）、生成式推荐' },
    { area: '向量召回', items: 'Milvus、I2I 语义召回、U2I 双塔召回、图召回、Qwen3-Embedding' },
    { area: '深度学习', items: 'TensorFlow、PyTorch、DSSM 双塔、DIN / DIEN、Wide & Deep / DeepFM、MMoE / PLE、TextCNN / BERT' },
    { area: 'LLM 与生成式', items: 'Qwen3-Embedding、LoRA 微调、RQ-VAE / RQ-KMeans 语义 ID、OneRec 端到端推荐、Agent 工具调用' },
    { area: '实验与工程', items: 'A/B 实验体系、多队列 abt 分析系统、DAG 链路架构、在线推理服务、线上线下特征一致性保障' },
    { area: '大数据', items: 'Hadoop、Spark、Hive、HBase、Flink 实时数仓、SparkStreaming、MapReduce' },
    { area: '开发语言', items: 'Python、Java、Scala' },
  ],
  jobs: [
    { id: 'lexin', company: '乐信集团', org: '科技零售事业部 · 电商流量效率与策略中心', location: '深圳', period: '2024.08 – 至今', title: '搜索算法负责人', grade: '专业职级 8 级 / 管理职级 L1-1' },
    { id: 'vipshop', company: '唯品会', org: '运营中心 · 创新中台', location: '广州', period: '2023.03 – 2024.07', title: '资深算法工程师', grade: '职级 v6' },
    { id: 'tencent', company: '腾讯', org: '平台与内容事业群（PCG）· 腾讯视频业务线', location: '深圳', period: '2020.10 – 2023.01', title: '高级算法研究员', grade: '' },
    { id: 'netease', company: '网易', org: '互动娱乐事业群 · 网易大神社区', location: '广州', period: '2018.06 – 2020.10', title: '高级算法工程师', grade: '' },
    { id: 'meizu', company: '魅族科技', org: 'Flyme 平台研发部', location: '珠海', period: '2017.07 – 2018.06', title: '算法工程师', grade: '' },
  ],
  education: [
    { school: '贵州大学（211）', major: '计算机应用技术', degree: '硕士 · 全日制', period: '2014.09 – 2017.07', place: '贵州 · 贵阳' },
    { school: '山东第一医科大学（原泰山医学院）', major: '计算机科学与技术', degree: '本科 · 全日制', period: '2010.08 – 2014.06', place: '山东 · 泰安' },
  ],
  patent: {
    name: '一种多目标推荐方法、多目标推荐模型生成方法以及装置',
    meta: '发明专利（已授权）· 专利号 CN109408731B · 申请人：网易（杭州）网络有限公司 · 授权日 2021-03-16',
  },
  awards: ['乐信：BG 数据驱动奖；所在部门获公司年度价值贡献奖', '腾讯：部门半年技术进步奖（推荐解释平台）'],
}

export type Job = (typeof profile.jobs)[number]
