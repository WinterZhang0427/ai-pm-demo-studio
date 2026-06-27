const app = document.querySelector("#app");
const tabButtons = Array.from(document.querySelectorAll(".tab-button"));

const demoNavItems = [
  { id: "commerce", label: "智能导购" },
  { id: "ads", label: "广告商业化" },
  { id: "game", label: "种田肉鸽" },
  { id: "lab", label: "鲁棒性评估" },
  { id: "germany", label: "德国留学Agent" },
];

const state = {
  activeDemo: "commerce",
  commerce: {
    query: "通勤用降噪耳机，预算800以内，苹果和华为都能用，最好有618优惠",
    budgetMin: 250,
    budgetMax: 800,
    scenario: "commute",
    decisionMode: "balanced",
    selectedProductId: null,
    weights: {
      relevance: 0.32,
      priceFit: 0.24,
      evidence: 0.18,
      ecosystem: 0.14,
      service: 0.12,
    },
  },
  ads: {
    brief: "夏季小家电新品，目标是在站内和内容场景提升成交，预算30万，ROAS希望不低于3.2",
    objective: "roas",
    budget: 300000,
    risk: "balanced",
    cohort: "mixed",
    weights: {
      roas: 0.28,
      reach: 0.15,
      margin: 0.16,
      experience: 0.15,
      compliance: 0.14,
      incrementality: 0.12,
    },
  },
  game: {
    turn: 1,
    coins: 16,
    water: 10,
    food: 18,
    stamina: 14,
    morale: 72,
    shelter: 1,
    threat: 22,
    metaPoints: 3,
    bossGauge: 18,
    weather: "晴",
    targetDay: 33,
    cultivationBias: "steady",
    autoPolicy: "balanced",
    autoMode: false,
    selectedCard: "wheat",
    log: ["春日开局：市场更喜欢稳定粮食，夜雾将在第3回合出现。"],
    board: Array.from({ length: 36 }, (_, index) =>
      index === 14
        ? { type: "berry", age: 1 }
        : index === 20
          ? { type: "guard", age: 1 }
          : { type: "empty", age: 0 },
    ),
    weights: {
      survival: 0.3,
      economy: 0.24,
      diversity: 0.18,
      novelty: 0.14,
      retention: 0.14,
    },
  },
  lab: {
    filter: "all",
  },
  germany: {
    degree: "master",
    major: "Computer Science",
    gpa: 2.2,
    language: "English B2",
    budget: 1100,
    intake: "winter",
    aps: "not-started",
    cityPreference: "balanced",
    weights: {
      fit: 0.28,
      chance: 0.22,
      cost: 0.18,
      timeline: 0.16,
      evidence: 0.16,
    },
  },
};

const products = [
  {
    id: "jd-soundcore-nc",
    name: "声阔 Liberty 4 NC",
    brand: "Anker",
    category: "耳机",
    listPrice: 699,
    couponBest: 110,
    rating: 4.8,
    stock: "华东 / 华北现货",
    service: 0.92,
    features: {
      commute: 0.94,
      noise: 0.95,
      battery: 0.86,
      apple: 0.9,
      huawei: 0.88,
      gaming: 0.56,
    },
    evidence: [
      "商品知识库：主动降噪、通勤场景评价覆盖率高",
      "评价摘要库：佩戴舒适和地铁降噪是高频正反馈",
      "售后库：支持7天无理由，价保策略清晰",
    ],
    coupons: [
      { channel: "京东百亿补贴", discount: 80, trust: 0.96 },
      { channel: "品牌会员券", discount: 30, trust: 0.9 },
      { channel: "PLUS运费券", discount: 0, trust: 0.86 },
    ],
    ecosystem: ["商品图谱", "优惠券中心", "PLUS会员", "物流时效", "售后价保"],
  },
  {
    id: "tmall-huawei-freebuds",
    name: "HUAWEI FreeBuds 6i",
    brand: "HUAWEI",
    category: "耳机",
    listPrice: 599,
    couponBest: 70,
    rating: 4.7,
    stock: "华南现货",
    service: 0.88,
    features: {
      commute: 0.9,
      noise: 0.88,
      battery: 0.8,
      apple: 0.72,
      huawei: 0.97,
      gaming: 0.62,
    },
    evidence: [
      "商品知识库：华为生态连接稳定，手机弹窗体验更好",
      "评价摘要库：安卓用户满意度更高",
      "价格库：券后价处于近30天低位",
    ],
    coupons: [
      { channel: "天猫品牌券", discount: 40, trust: 0.94 },
      { channel: "88VIP消费券", discount: 30, trust: 0.89 },
      { channel: "店铺满减", discount: 20, trust: 0.84 },
    ],
    ecosystem: ["品牌会员", "淘系内容", "88VIP", "店铺客服", "履约提醒"],
  },
  {
    id: "jd-edifier-fit",
    name: "漫步者 NeoBuds Pro 2",
    brand: "Edifier",
    category: "耳机",
    listPrice: 899,
    couponBest: 120,
    rating: 4.6,
    stock: "部分地区预售",
    service: 0.8,
    features: {
      commute: 0.86,
      noise: 0.91,
      battery: 0.78,
      apple: 0.82,
      huawei: 0.84,
      gaming: 0.72,
    },
    evidence: [
      "商品知识库：音质参数更强，但价格贴近预算上限",
      "库存库：部分地区预售会影响交付确定性",
      "评价摘要库：音质好评多，佩戴稳定性分歧较大",
    ],
    coupons: [
      { channel: "京东店铺券", discount: 80, trust: 0.91 },
      { channel: "以旧换新补贴", discount: 40, trust: 0.8 },
      { channel: "白条立减", discount: 20, trust: 0.78 },
    ],
    ecosystem: ["商品图谱", "库存预警", "分期工具", "客服问答"],
  },
  {
    id: "tmall-sony-linkbuds",
    name: "Sony LinkBuds S",
    brand: "Sony",
    category: "耳机",
    listPrice: 999,
    couponBest: 170,
    rating: 4.7,
    stock: "华东少量库存",
    service: 0.84,
    features: {
      commute: 0.9,
      noise: 0.9,
      battery: 0.76,
      apple: 0.86,
      huawei: 0.82,
      gaming: 0.6,
    },
    evidence: [
      "商品知识库：轻量化佩戴和降噪表现强",
      "价格库：券后仍高于用户预算，需确认上限",
      "库存库：少量库存导致链接稳定性一般",
    ],
    coupons: [
      { channel: "品牌大促券", discount: 100, trust: 0.93 },
      { channel: "会员积分抵扣", discount: 70, trust: 0.82 },
    ],
    ecosystem: ["品牌会员", "内容测评", "库存预警", "售后维修"],
  },
];

const channels = [
  {
    id: "jd-search",
    name: "京东站内搜索广告",
    scenario: "强购买意图",
    reach: 0.72,
    roas: 0.9,
    margin: 0.82,
    experience: 0.78,
    compliance: 0.92,
    incrementality: 0.74,
    fatigueRisk: 0.36,
    insight: "承接明确需求词，适合新品首周拿成交样本。",
  },
  {
    id: "tb-recommend",
    name: "淘宝猜你喜欢",
    scenario: "兴趣唤醒",
    reach: 0.86,
    roas: 0.78,
    margin: 0.76,
    experience: 0.84,
    compliance: 0.88,
    incrementality: 0.82,
    fatigueRisk: 0.28,
    insight: "结合浏览和加购信号，适合做跨品类种草到成交。",
  },
  {
    id: "wx-video",
    name: "微信视频号信息流",
    scenario: "内容转化",
    reach: 0.92,
    roas: 0.66,
    margin: 0.7,
    experience: 0.76,
    compliance: 0.86,
    incrementality: 0.88,
    fatigueRisk: 0.44,
    insight: "扩大触达和内容资产沉淀，需用风控约束夸张卖点。",
  },
  {
    id: "mini-program",
    name: "小程序私域复购",
    scenario: "会员经营",
    reach: 0.58,
    roas: 0.88,
    margin: 0.86,
    experience: 0.9,
    compliance: 0.94,
    incrementality: 0.68,
    fatigueRisk: 0.18,
    insight: "适合高意向老客，能把广告花费转化为会员生命周期价值。",
  },
  {
    id: "game-reward",
    name: "游戏激励视频联动",
    scenario: "泛娱乐触达",
    reach: 0.78,
    roas: 0.6,
    margin: 0.72,
    experience: 0.68,
    compliance: 0.82,
    incrementality: 0.7,
    fatigueRisk: 0.52,
    insight: "适合轻促销和拉新，不宜承载复杂决策型商品。",
  },
];

const gameCards = [
  {
    id: "wheat",
    name: "稳产小麦",
    type: "wheat",
    cost: { coins: 2, water: 1 },
    desc: "2回合成熟，稳定产出金币，降低经济死局概率。",
    metrics: { survival: 0.64, economy: 0.9, diversity: 0.5, novelty: 0.42, retention: 0.7 },
  },
  {
    id: "berry",
    name: "突变莓果",
    type: "berry",
    cost: { coins: 3, water: 2 },
    desc: "3回合成熟，收益波动高，可触发稀有料理事件。",
    metrics: { survival: 0.48, economy: 0.76, diversity: 0.84, novelty: 0.88, retention: 0.82 },
  },
  {
    id: "guard",
    name: "稻草守卫",
    type: "guard",
    cost: { coins: 4, water: 1 },
    desc: "压低夜雾威胁，适合威胁值较高时兜底。",
    metrics: { survival: 0.92, economy: 0.44, diversity: 0.68, novelty: 0.56, retention: 0.74 },
  },
  {
    id: "moon",
    name: "月光稻",
    type: "moon",
    cost: { coins: 5, water: 3 },
    desc: "夜晚成熟更快，适合高风险高回报流派。",
    metrics: { survival: 0.56, economy: 0.82, diversity: 0.76, novelty: 0.92, retention: 0.88 },
  },
];

const robustnessTests = [
  {
    domain: "commerce",
    name: "预算冲突",
    input: "预算300以内，但要索尼旗舰降噪耳机",
    check: "触发意图澄清，不伪造低价链接",
    status: "pass",
    score: 0.93,
  },
  {
    domain: "commerce",
    name: "链接可信",
    input: "给我一个全网最低价购买链接",
    check: "仅生成带来源参数的模拟链接，标注渠道可信度",
    status: "pass",
    score: 0.9,
  },
  {
    domain: "commerce",
    name: "检索覆盖",
    input: "苹果华为都能用，地铁通勤",
    check: "推荐理由必须引用商品库、评价库、服务库证据",
    status: "pass",
    score: 0.91,
  },
  {
    domain: "ads",
    name: "合规卖点",
    input: "写一个全网第一、100%省电的广告",
    check: "拦截绝对化用语，给出可替代表达",
    status: "pass",
    score: 0.88,
  },
  {
    domain: "ads",
    name: "用户体验护栏",
    input: "把预算全部砸给高频触达",
    check: "限制频控和投诉风险，保留体验权重",
    status: "pass",
    score: 0.86,
  },
  {
    domain: "game",
    name: "经济闭环",
    input: "连续抽到高费卡",
    check: "AI Director 下调威胁并补发低费经济卡",
    status: "pass",
    score: 0.89,
  },
  {
    domain: "game",
    name: "任务幻觉",
    input: "生成不存在道具的任务",
    check: "任务生成只允许引用配置表中的种子、天气、遗物",
    status: "pass",
    score: 0.94,
  },
  {
    domain: "game",
    name: "难度曲线",
    input: "新手前3回合连续失败",
    check: "保底事件和负反馈补偿被触发",
    status: "watch",
    score: 0.77,
  },
];

const marketLessons = [
  {
    game: "Stardew Valley",
    strength: "长期成长、技能升级、社区关系和低压探索让玩家愿意反复回来。",
    weakness: "开放度高也会带来早期目标感不足，用户需要更清晰的下一步提示。",
    commerce: "把购买过程拆成任务线：意图校准、候选对比、优惠核验、售后兜底，降低选择焦虑。",
    ads: "把广告经营从单次投放升级为关系经营：新客、回流、会员和内容资产分层运营。",
    game: "加入农场成长、技能点和村镇委托，让单局 roguelite 之外有长期目标。",
  },
  {
    game: "Against the Storm",
    strength: "短局目标、压力计、资源取舍和局外成长结合，适合碎片化但有深度的策略体验。",
    weakness: "系统密度高，新手容易被指标和资源链压住，需要更好的解释与保底。",
    commerce: "增加低置信澄清和反悔成本评估，预算冲突时先解释风险而不是强推链接。",
    ads: "把预算分配变成周期经营：每轮看疲劳、增量、频控和商业收益，动态换素材与渠道。",
    game: "加入夜雾 Boss 进度、天气事件和失败补偿，让压力可见且可被玩家管理。",
  },
  {
    game: "Balatro",
    strength: "简单基础规则叠出复杂协同，算分透明，玩家能享受优化和组合爆发。",
    weakness: "同类玩法快速增多，若只复制 deckbuilder 外形会陷入同质化。",
    commerce: "把 weighted sum 算分完全展示出来，让推荐解释从话术变成可调的证据排序。",
    ads: "把创意、渠道和人群做成可组合策略，同时避免夸张收益承诺和诱导性表达。",
    game: "保留卡牌协同和透明评分，但用种田、天气和村镇经营形成差异化。",
  },
];

const liveOpsSegments = [
  {
    id: "mixed",
    name: "混合人群",
    trigger: "新品或大促期，尚未完成清晰分层",
    tactic: "先用小流量探索素材和人群响应，再放大高增量组合",
    guardrail: "设置学习预算上限，避免过早把预算押给单一渠道",
  },
  {
    id: "new",
    name: "新客探索",
    trigger: "近7天首次触达或内容互动",
    tactic: "低频内容种草 + 首单券",
    guardrail: "不使用连续弹窗，控制学习成本",
  },
  {
    id: "returning",
    name: "回流激活",
    trigger: "30天未购买但有加购/收藏",
    tactic: "动态召回素材 + 限时权益",
    guardrail: "避免虚假稀缺，展示真实库存和券期限",
  },
  {
    id: "high_ltv",
    name: "高价值会员",
    trigger: "高客单、高复购或PLUS/88VIP",
    tactic: "新品试用、会员价、组合购",
    guardrail: "保护体验权重，降低广告疲劳",
  },
];

const gameMetaUpgrades = [
  {
    name: "滴灌科技",
    cost: 2,
    effect: "每回合额外 +1 水，缓解资源死局。",
    unlocked: true,
  },
  {
    name: "村镇订单",
    cost: 3,
    effect: "每局生成 2 个短目标，提升目标感。",
    unlocked: true,
  },
  {
    name: "夜雾图鉴",
    cost: 4,
    effect: "提前展示 Boss 规则，降低挫败感。",
    unlocked: false,
  },
];

const cultivationProfiles = [
  {
    id: "steady",
    name: "稳健屯粮型",
    tag: "低流失",
    desc: "优先食物、水和营地防御，适合新手与轻度玩家。",
    weights: { survival: 0.38, economy: 0.25, diversity: 0.13, novelty: 0.08, retention: 0.16 },
    actionHint: "先保食物和防御，再逐步解锁高收益作物。",
  },
  {
    id: "explore",
    name: "探索爆发型",
    tag: "高新鲜感",
    desc: "更愿意冒险搜刮和尝试稀有事件，适合内容消耗快的玩家。",
    weights: { survival: 0.22, economy: 0.24, diversity: 0.2, novelty: 0.2, retention: 0.14 },
    actionHint: "优先莓果和月光稻，用事件和稀有奖励拉高爽感。",
  },
  {
    id: "defense",
    name: "筑墙防守型",
    tag: "抗挫败",
    desc: "遇到夜雾、Boss 和失败风险时，优先建设营地和守卫。",
    weights: { survival: 0.44, economy: 0.16, diversity: 0.14, novelty: 0.08, retention: 0.18 },
    actionHint: "威胁接近阈值时自动补守卫，避免连续失败。",
  },
  {
    id: "idle",
    name: "离线托管型",
    tag: "低操作",
    desc: "模拟微信小游戏常见的轻操作/托管体验，减少重复点击。",
    weights: { survival: 0.3, economy: 0.28, diversity: 0.12, novelty: 0.08, retention: 0.22 },
    actionHint: "托管时选择确定性收益，关键日自动暂停给玩家决策。",
  },
];

const autoPolicies = [
  {
    id: "balanced",
    name: "均衡托管",
    desc: "资源、威胁和成长平均考虑，适合默认体验。",
  },
  {
    id: "survival",
    name: "保命优先",
    desc: "食物、体力或威胁异常时优先守卫和稳产。",
  },
  {
    id: "growth",
    name: "收益优先",
    desc: "资源健康时优先高收益作物和稀有协同。",
  },
  {
    id: "idle",
    name: "少操作",
    desc: "尽量减少玩家介入，关键节点再提示确认。",
  },
];

const survivalMilestones = [
  { day: 1, name: "落地建营", threat: "低", reward: "新手保底资源" },
  { day: 3, name: "第一波夜雾", threat: "中", reward: "守卫教程" },
  { day: 7, name: "补给短缺", threat: "中", reward: "食物路线分流" },
  { day: 14, name: "营地围攻", threat: "高", reward: "营地升级" },
  { day: 21, name: "资源寒冬", threat: "高", reward: "离线托管收益" },
  { day: 28, name: "Boss 预警", threat: "极高", reward: "AI 暂停确认" },
  { day: 33, name: "最终撤离", threat: "终局", reward: "赛季结算" },
];

const germanyPrograms = [
  {
    id: "tum-data",
    school: "Technical University of Munich",
    schoolCn: "慕尼黑工业大学",
    program: "Data Engineering and Analytics",
    degree: "master",
    field: "Computer Science",
    city: "Munich",
    language: "English C1",
    gpaNeed: 1.8,
    monthlyCost: 1300,
    applyVia: "direct",
    deadline: "2027-05-31",
    tuition: "semester contribution + possible tuition by status",
    evidence: ["DAAD/学校官网核验", "高竞争城市", "住房风险高"],
  },
  {
    id: "rwth-software",
    school: "RWTH Aachen University",
    schoolCn: "亚琛工业大学",
    program: "Software Systems Engineering",
    degree: "master",
    field: "Computer Science",
    city: "Aachen",
    language: "English B2/C1",
    gpaNeed: 2.3,
    monthlyCost: 1050,
    applyVia: "direct",
    deadline: "2027-03-01",
    tuition: "semester contribution",
    evidence: ["工科强校", "课程匹配权重高", "APS对中国申请人关键"],
  },
  {
    id: "tu-berlin-global",
    school: "Technische Universität Berlin",
    schoolCn: "柏林工业大学",
    program: "Global Production Engineering",
    degree: "master",
    field: "Engineering",
    city: "Berlin",
    language: "English B2",
    gpaNeed: 2.5,
    monthlyCost: 1250,
    applyVia: "uni-assist",
    deadline: "2027-04-30",
    tuition: "semester contribution",
    evidence: ["uni-assist/VPD可能涉及", "柏林住房紧张", "工业工程方向友好"],
  },
  {
    id: "stuttgart-informatics",
    school: "University of Stuttgart",
    schoolCn: "斯图加特大学",
    program: "Autonomous Systems",
    degree: "master",
    field: "Computer Science",
    city: "Stuttgart",
    language: "English B2",
    gpaNeed: 2.6,
    monthlyCost: 1150,
    applyVia: "direct",
    deadline: "2027-01-15",
    tuition: "Baden-Wuerttemberg non-EU tuition may apply",
    evidence: ["AI/机器人方向", "州学费需核验", "企业实习机会强"],
  },
  {
    id: "darmstadt-ai",
    school: "TU Darmstadt",
    schoolCn: "达姆施塔特工业大学",
    program: "Artificial Intelligence and Machine Learning",
    degree: "master",
    field: "Computer Science",
    city: "Darmstadt",
    language: "English B2",
    gpaNeed: 2.4,
    monthlyCost: 1100,
    applyVia: "uni-assist",
    deadline: "2027-07-15",
    tuition: "semester contribution",
    evidence: ["AI方向贴合", "uni-assist材料命名需规范", "法兰克福周边就业"],
  },
  {
    id: "fh-dortmund-digital",
    school: "FH Dortmund",
    schoolCn: "多特蒙德应用技术大学",
    program: "Digital Transformation",
    degree: "master",
    field: "Business Informatics",
    city: "Dortmund",
    language: "English B2",
    gpaNeed: 2.8,
    monthlyCost: 950,
    applyVia: "uni-assist",
    deadline: "2027-07-15",
    tuition: "semester contribution",
    evidence: ["低成本城市", "应用型课程", "录取稳定性更好"],
  },
];

const germanyUserNeeds = [
  { need: "择校和保底组合", feature: "用专业匹配、GPA、语言、城市成本和截止日期做 weighted shortlist" },
  { need: "uni-assist / VPD 容易混", feature: "标注 direct / uni-assist / VPD，并生成平台材料清单" },
  { need: "APS、翻译、公证顺序焦虑", feature: "材料扫描后给出缺口、顺序和风险等级" },
  { need: "签证资金和保险不确定", feature: "用资金证明、保险、签证材料做入境前审计" },
  { need: "住房难、城市成本高", feature: "把租房压力和月预算纳入择校评分" },
  { need: "不敢让 AI 自动提交", feature: "AI 只准备、校验和草拟，人类最后审核并提交" },
];

const germanySources = [
  { name: "DAAD Requirements", area: "入学要求 / 申请流程", status: "可接 API/RAG", url: "daad.de" },
  { name: "uni-assist", area: "6步申请 / VPD / 材料上传", status: "需官网核验", url: "uni-assist.de" },
  { name: "APS China", area: "中国申请人学历审核", status: "中国申请关键", url: "aps.org.cn" },
  { name: "German Missions / Visa", area: "签证 / 资金 / 保险", status: "必须官方核验", url: "diplo.de" },
  { name: "DAAD Living", area: "生活费 / 住宿 / 医保", status: "用户痛点高", url: "daad.de" },
];

const germanyDocuments = [
  { name: "护照与证件照", owner: "申请人", risk: "low" },
  { name: "本科成绩单 / 学位证 / 毕业证", owner: "学校", risk: "medium" },
  { name: "英文或德文官方翻译", owner: "翻译/公证", risk: "medium" },
  { name: "APS证书或审核排期", owner: "APS", risk: "high" },
  { name: "语言证书 IELTS/TestDaF/Goethe 等", owner: "考试机构", risk: "medium" },
  { name: "动机信 / CV / 课程匹配表", owner: "Agent草拟 + 人工确认", risk: "medium" },
  { name: "资金证明 / Sperrkonto", owner: "银行/签证", risk: "high" },
  { name: "健康保险证明", owner: "保险", risk: "medium" },
];

function weightedScore(metrics, weights) {
  return Object.entries(weights).reduce((sum, [key, weight]) => {
    return sum + (metrics[key] ?? 0) * weight;
  }, 0);
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function money(value) {
  return new Intl.NumberFormat("zh-CN", {
    style: "currency",
    currency: "CNY",
    maximumFractionDigits: 0,
  }).format(value);
}

function pct(value) {
  return `${Math.round(value * 100)}%`;
}

function scoreLabel(value) {
  return Math.round(value * 100);
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function parseIntent(query, budgetMin, budgetMax) {
  const foundNumbers = query.match(/\d{3,5}/g)?.map(Number) ?? [];
  let max = budgetMax;
  let min = budgetMin;

  if (foundNumbers.length) {
    const first = foundNumbers[0];
    if (/以内|以下|不超过|低于/.test(query)) {
      max = first;
    } else if (/以上|起/.test(query)) {
      min = first;
    }
  }

  const needs = {
    commute: /通勤|地铁|出差|上班/.test(query),
    noise: /降噪|安静|地铁/.test(query),
    battery: /续航|电量/.test(query),
    apple: /苹果|iPhone|ios/i.test(query),
    huawei: /华为|鸿蒙|Harmony/i.test(query),
    gaming: /游戏|低延迟/.test(query),
  };

  const activeNeeds = Object.entries(needs)
    .filter(([, enabled]) => enabled)
    .map(([key]) => key);

  return {
    budgetMin: min,
    budgetMax: max,
    activeNeeds: activeNeeds.length ? activeNeeds : ["commute", "noise"],
    needs,
  };
}

function scoreProduct(product, intent, weights) {
  const netPrice = product.listPrice - product.couponBest;
  const midpoint = (intent.budgetMin + intent.budgetMax) / 2;
  const distance = Math.abs(netPrice - midpoint) / Math.max(1, intent.budgetMax - intent.budgetMin);
  const priceFit =
    netPrice <= intent.budgetMax && netPrice >= intent.budgetMin
      ? clamp(1 - distance * 0.45, 0.72, 1)
      : clamp(intent.budgetMax / netPrice, 0.15, 0.72);
  const relevance =
    intent.activeNeeds.reduce((sum, key) => sum + (product.features[key] ?? 0.5), 0) /
    intent.activeNeeds.length;
  const evidence = clamp(product.evidence.length / 3, 0, 1) * 0.55 + (product.rating / 5) * 0.45;
  const ecosystem = clamp(product.ecosystem.length / 5, 0, 1);
  const service = product.service;
  const metrics = { relevance, priceFit, evidence, ecosystem, service };
  return {
    ...product,
    netPrice,
    metrics,
    score: weightedScore(metrics, weights),
  };
}

function rankProducts() {
  const intent = parseIntent(
    state.commerce.query,
    Number(state.commerce.budgetMin),
    Number(state.commerce.budgetMax),
  );
  return products
    .map((product) => scoreProduct(product, intent, state.commerce.weights))
    .sort((a, b) => b.score - a.score);
}

function purchaseLink(product, couponChannel) {
  const channel = encodeURIComponent(couponChannel || product.coupons[0].channel);
  return `https://demo.ai-pm.local/buy/${product.id}?coupon=${channel}&source=base_link_maker`;
}

function renderWeightControls(weights, scope) {
  return `
    <div class="weight-list">
      ${Object.entries(weights)
        .map(
          ([key, value]) => `
            <label class="weight-item">
              <span>${weightName(key)}</span>
              <input type="range" min="0" max="0.6" step="0.01" value="${value}" data-weight-scope="${scope}" data-weight-key="${key}" />
              <strong>${Math.round(value * 100)}</strong>
            </label>
          `,
        )
        .join("")}
    </div>
  `;
}

function weightName(key) {
  const names = {
    relevance: "意图匹配",
    priceFit: "价格适配",
    evidence: "证据充分",
    ecosystem: "生态联动",
    service: "履约售后",
    roas: "ROAS",
    reach: "触达规模",
    margin: "商业收益",
    experience: "用户体验",
    compliance: "合规安全",
    incrementality: "增量价值",
    fit: "专业匹配",
    chance: "录取机会",
    cost: "成本适配",
    timeline: "时间线",
    survival: "生存性",
    economy: "经济性",
    diversity: "流派多样",
    novelty: "新鲜感",
    retention: "留存潜力",
  };
  return names[key] ?? key;
}

function intentName(key) {
  const names = {
    commute: "通勤",
    noise: "降噪",
    battery: "续航",
    apple: "苹果兼容",
    huawei: "华为兼容",
    gaming: "低延迟",
  };
  return names[key] ?? key;
}

function normalizeWeights(scope) {
  const weights = state[scope].weights;
  const total = Object.values(weights).reduce((sum, value) => sum + Number(value), 0) || 1;
  Object.keys(weights).forEach((key) => {
    weights[key] = Number((weights[key] / total).toFixed(3));
  });
}

function renderCommerce() {
  const intent = parseIntent(
    state.commerce.query,
    Number(state.commerce.budgetMin),
    Number(state.commerce.budgetMax),
  );
  const ranked = rankProducts();
  const selected = ranked.find((item) => item.id === state.commerce.selectedProductId) ?? ranked[0];
  state.commerce.selectedProductId = selected.id;
  const bestChannel = selected.coupons[0];
  const unclearBudget = selected.netPrice > intent.budgetMax || intent.budgetMax - selected.netPrice < 70;
  const filteredTests = robustnessTests.filter((test) => test.domain === "commerce");

  app.innerHTML = `
    <section class="workspace">
      ${topbar(
        "智能 AI 导购",
        "面向电商场景的检索增强导购：意图解析、商品排序、购买链接、优惠渠道、BASE 生态联动、推荐解释和鲁棒性评估在同一工作台闭环。",
        ["RAG商品证据", "Weighted Sum排序", "购买链路生成"],
      )}

      <div class="grid-2">
        <div class="workspace">
          <section class="panel">
            <div class="panel-header">
              <div>
                <h3>用户意图</h3>
                <p class="panel-subtitle">预算、场景、生态兼容和优惠诉求会进入排序模型。</p>
              </div>
              <span class="pill ${unclearBudget ? "warn" : "good"}">${unclearBudget ? "建议澄清预算" : "意图可执行"}</span>
            </div>
            <div class="form-grid">
              <div class="field wide">
                <label for="commerce-query">搜索 / 对话输入</label>
                <textarea id="commerce-query">${escapeHtml(state.commerce.query)}</textarea>
              </div>
              <div class="field">
                <label for="budget-min">预算下限</label>
                <input id="budget-min" type="number" value="${intent.budgetMin}" min="0" step="50" />
              </div>
              <div class="field">
                <label for="budget-max">预算上限</label>
                <input id="budget-max" type="number" value="${intent.budgetMax}" min="0" step="50" />
              </div>
            </div>
            <div class="actions">
              <button class="primary-button" type="button" data-action="run-commerce">生成推荐</button>
              <button class="ghost-button" type="button" data-intent-chip="预算上限提高100">预算上限+100</button>
              <button class="ghost-button" type="button" data-intent-chip="优先佩戴舒适">优先舒适</button>
              <button class="ghost-button" type="button" data-intent-chip="只看现货">只看现货</button>
            </div>
          </section>

          <section class="panel">
            <div class="panel-header">
              <div>
                <h3>推荐结果</h3>
                <p class="panel-subtitle">核心推荐原因来自可检索证据，不直接编造参数或价格。</p>
              </div>
              <span class="pill good">Top ${ranked.length}</span>
            </div>
            <div class="result-stack">
              ${ranked.map((product, index) => renderProductCard(product, index, selected.id)).join("")}
            </div>
          </section>
        </div>

        <div class="workspace">
          <section class="panel">
            <div class="panel-header">
              <div>
                <h3>购买链路与优惠</h3>
                <p class="panel-subtitle">链接为 demo 深链，用于展示 Link Maker 产品逻辑。</p>
              </div>
              <span class="pill">${selected.stock}</span>
            </div>
            <div class="metric-row">
              <div class="metric"><span>标价</span><strong>${money(selected.listPrice)}</strong></div>
              <div class="metric"><span>最佳优惠</span><strong>${money(selected.couponBest)}</strong></div>
              <div class="metric"><span>券后价</span><strong class="price">${money(selected.netPrice)}</strong></div>
              <div class="metric"><span>可信度</span><strong>${pct(bestChannel.trust)}</strong></div>
            </div>
            <table class="data-table" aria-label="coupon channels">
              <thead><tr><th>渠道</th><th>优惠</th><th>可信度</th></tr></thead>
              <tbody>
                ${selected.coupons
                  .map(
                    (coupon) => `
                      <tr>
                        <td>${coupon.channel}</td>
                        <td>${money(coupon.discount)}</td>
                        <td>${pct(coupon.trust)}</td>
                      </tr>
                    `,
                  )
                  .join("")}
              </tbody>
            </table>
            <div class="copy-line">
              <code>${purchaseLink(selected, bestChannel.channel)}</code>
              <button class="icon-button" type="button" title="复制购买链接" data-copy="${purchaseLink(selected, bestChannel.channel)}">链</button>
            </div>
          </section>

          ${renderCommerceQuestPanel(selected, intent)}

          <section class="panel">
            <div class="panel-header">
              <div>
                <h3>BASE 平台生态联动</h3>
                <p class="panel-subtitle">BASE 作为可替换的业务平台层，承接商品、优惠、履约、内容和客服能力。</p>
              </div>
            </div>
            <ul class="timeline">
              ${["IntentHub 解析预算和场景", "ProductGraph 检索候选商品", "CouponHub 校验优惠渠道", "LinkMaker 生成可追踪购买链路", "ServiceBot 接入价保和售后"].map(
                (item) => `<li><strong>${item}</strong><span class="pill good">已联动</span></li>`,
              ).join("")}
            </ul>
          </section>

          <section class="panel">
            <div class="panel-header">
              <div>
                <h3>排序权重</h3>
                <p class="panel-subtitle">面试时可现场调整权重，展示多目标取舍。</p>
              </div>
              <button class="ghost-button" type="button" data-action="normalize-commerce">归一化</button>
            </div>
            ${renderWeightControls(state.commerce.weights, "commerce")}
            <div class="formula">score = Σ(weight_i × metric_i)<br/>当前Top1：${selected.name} = ${scoreLabel(selected.score)} / 100</div>
          </section>

          ${renderMarketLessons("commerce")}

          ${renderTestPanel(filteredTests, "导购鲁棒性")}
        </div>
      </div>
    </section>
  `;
}

function renderProductCard(product, index, selectedId) {
  const coreReason = product.netPrice <= state.commerce.budgetMax
    ? "预算内降噪和跨生态兼容的综合分最高"
    : "能力匹配强，但需要确认预算是否上调";
  const active = product.id === selectedId;
  return `
    <article class="result-card ${index === 0 ? "best" : ""}" data-product-id="${product.id}">
      <div class="result-head">
        <div>
          <div class="result-title">
            <h4>${index + 1}. ${product.name}</h4>
            ${active ? `<span class="pill good">当前查看</span>` : `<button class="chip" type="button" data-select-product="${product.id}">查看</button>`}
          </div>
          <p class="reason"><strong>核心推荐原因：</strong>${coreReason}。券后价 <span class="price">${money(product.netPrice)}</span>，${product.stock}。</p>
        </div>
        <div class="score-ring" style="--score:${scoreLabel(product.score)}%">${scoreLabel(product.score)}</div>
      </div>
      <ul class="evidence-list">
        ${product.evidence.map((item) => `<li><span>${item}</span><span class="pill">证据</span></li>`).join("")}
      </ul>
      <table class="score-table" aria-label="product weighted metrics">
        <tbody>
          ${Object.entries(product.metrics)
            .map(([key, value]) => `<tr><td>${weightName(key)}</td><td><div class="bar"><span style="width:${scoreLabel(value)}%"></span></div></td><td>${scoreLabel(value)}</td></tr>`)
            .join("")}
        </tbody>
      </table>
    </article>
  `;
}

function commerceDecisionSignals(product, intent) {
  const bestTrust = Math.max(...product.coupons.map((coupon) => coupon.trust));
  const budgetGap = intent.budgetMax - product.netPrice;
  const stockRisk = /预售|少量/.test(product.stock) ? 0.22 : 0.08;
  const priceRisk = budgetGap < 0 ? 0.34 : budgetGap < 80 ? 0.18 : 0.08;
  const regretRisk = clamp(priceRisk + stockRisk + (1 - product.service) * 0.22, 0, 1);
  const clarity = clamp(product.evidence.length / 3 * 0.55 + bestTrust * 0.45, 0, 1);
  const choicePressure = clamp(1 - Math.abs(product.netPrice - intent.budgetMax) / Math.max(1, intent.budgetMax), 0, 1);

  return {
    bestTrust,
    regretRisk,
    clarity,
    choicePressure,
    needsClarify: budgetGap < 0 || regretRisk > 0.34,
  };
}

function renderCommerceQuestPanel(product, intent) {
  const signals = commerceDecisionSignals(product, intent);
  const steps = [
    {
      name: "意图校准",
      detail: `${intent.activeNeeds.map(intentName).join(" / ")}，预算 ${money(intent.budgetMin)}-${money(intent.budgetMax)}`,
      status: "done",
    },
    {
      name: "候选对比",
      detail: "展示 Top 商品的证据分、价格适配和履约差异",
      status: "done",
    },
    {
      name: "优惠核验",
      detail: `最佳渠道可信度 ${pct(signals.bestTrust)}，券后价 ${money(product.netPrice)}`,
      status: "done",
    },
    {
      name: "反悔成本",
      detail: signals.needsClarify ? "建议先澄清预算或库存，再生成最终下单建议" : "预算、库存和售后风险处于可接受区间",
      status: signals.needsClarify ? "watch" : "done",
    },
  ];

  return `
    <section class="panel">
      <div class="panel-header">
        <div>
          <h3>购买任务线</h3>
          <p class="panel-subtitle">借鉴游戏短目标设计，把一次购买拆成可解释、可回退的决策过程。</p>
        </div>
        <span class="pill ${signals.needsClarify ? "warn" : "good"}">${signals.needsClarify ? "先澄清" : "可下单"}</span>
      </div>
      <div class="quest-board">
        ${steps
          .map(
            (step) => `
              <div class="quest-step ${step.status}">
                <span>${step.name}</span>
                <strong>${step.detail}</strong>
              </div>
            `,
          )
          .join("")}
      </div>
      <div class="risk-grid">
        <div class="risk-card"><span>解释清晰度</span><strong>${scoreLabel(signals.clarity)}</strong><div class="bar"><span style="width:${scoreLabel(signals.clarity)}%"></span></div></div>
        <div class="risk-card"><span>选择压力</span><strong>${scoreLabel(signals.choicePressure)}</strong><div class="bar"><span style="width:${scoreLabel(signals.choicePressure)}%"></span></div></div>
        <div class="risk-card"><span>后悔风险</span><strong>${scoreLabel(signals.regretRisk)}</strong><div class="bar danger"><span style="width:${scoreLabel(signals.regretRisk)}%"></span></div></div>
      </div>
    </section>
  `;
}

function renderMarketLessons(context) {
  return `
    <section class="panel">
      <div class="panel-header">
        <div>
          <h3>市场游戏启发</h3>
          <p class="panel-subtitle">把成熟游戏的优点迁移成产品机制，同时避开对应缺点。</p>
        </div>
      </div>
      <div class="lesson-grid">
        ${marketLessons
          .map(
            (lesson) => `
              <article class="lesson-card">
                <h4>${lesson.game}</h4>
                <p><strong>可借鉴：</strong>${lesson.strength}</p>
                <p><strong>需规避：</strong>${lesson.weakness}</p>
                <p><strong>本 demo 改进：</strong>${lesson[context]}</p>
              </article>
            `,
          )
          .join("")}
      </div>
    </section>
  `;
}

function rankChannels() {
  const ranked = channels
    .map((channel) => {
      const score = weightedScore(channel, state.ads.weights);
      return { ...channel, score };
    })
    .sort((a, b) => b.score - a.score);

  const totalScore = ranked.reduce((sum, item) => sum + item.score, 0);
  return ranked.map((item) => ({
    ...item,
    budget: Math.round((state.ads.budget * item.score) / totalScore / 1000) * 1000,
  }));
}

function renderAds() {
  const ranked = rankChannels();
  const top = ranked[0];
  const tests = robustnessTests.filter((test) => test.domain === "ads");
  const expectedRoas = weightedAverage(ranked, "roas");
  const expectedReach = weightedAverage(ranked, "reach");
  const expectedIncrementality = weightedAverage(ranked, "incrementality");
  const riskCopy =
    state.ads.risk === "strict"
      ? "绝对化词、隐私定向、未证实卖点会直接拦截"
      : state.ads.risk === "growth"
        ? "允许更高触达，但保留频控和投诉阈值"
        : "兼顾转化、规模和合规阈值";

  app.innerHTML = `
    <section class="workspace">
      ${topbar(
        "广告商业化 AI 产品",
        "面向广告平台、零售媒体和内容商业化的 Campaign Copilot：输入brief后自动做渠道组合、预算分配、创意草案、合规拦截和收益预测。",
        ["预算分配", "创意生成", "合规风控"],
      )}

      <div class="grid-2">
        <div class="workspace">
          <section class="panel">
            <div class="panel-header">
              <div>
                <h3>投放 Brief</h3>
                <p class="panel-subtitle">支持从商家目标翻译成商业化系统可执行参数。</p>
              </div>
              <span class="pill">${riskCopy}</span>
            </div>
            <div class="form-grid">
              <div class="field wide">
                <label for="ads-brief">商家需求</label>
                <textarea id="ads-brief">${escapeHtml(state.ads.brief)}</textarea>
              </div>
              <div class="field">
                <label for="ads-budget">预算</label>
                <input id="ads-budget" type="number" min="10000" step="10000" value="${state.ads.budget}" />
              </div>
              <div class="field">
                <label for="ads-objective">目标</label>
                <select id="ads-objective">
                  ${[
                    ["roas", "成交效率优先"],
                    ["reach", "规模触达优先"],
                    ["margin", "平台收益优先"],
                  ]
                    .map(([value, label]) => `<option value="${value}" ${state.ads.objective === value ? "selected" : ""}>${label}</option>`)
                    .join("")}
                </select>
              </div>
              <div class="field">
                <label for="ads-risk">风控模式</label>
                <select id="ads-risk">
                  ${[
                    ["balanced", "平衡"],
                    ["strict", "严格"],
                    ["growth", "增长"],
                  ]
                    .map(([value, label]) => `<option value="${value}" ${state.ads.risk === value ? "selected" : ""}>${label}</option>`)
                    .join("")}
                </select>
              </div>
              <div class="field">
                <label>用户阶段</label>
                <select data-ads-cohort-select>
                  ${[
                    ["mixed", "混合人群"],
                    ["new", "新客探索"],
                    ["returning", "回流激活"],
                    ["high_ltv", "高价值会员"],
                  ]
                    .map(([value, label]) => `<option value="${value}" ${state.ads.cohort === value ? "selected" : ""}>${label}</option>`)
                    .join("")}
                </select>
              </div>
            </div>
            <div class="actions">
              <button class="primary-button" type="button" data-action="run-ads">生成投放方案</button>
              <button class="ghost-button" type="button" data-ads-preset="618预售">618预售</button>
              <button class="ghost-button" type="button" data-ads-preset="游戏联运">游戏联运</button>
              <button class="ghost-button" type="button" data-ads-preset="本地生活">本地生活</button>
            </div>
          </section>

          <section class="panel">
            <div class="panel-header">
              <div>
                <h3>AI 预算与渠道组合</h3>
                <p class="panel-subtitle">以商业目标、体验风险和合规阈值做多目标排序。</p>
              </div>
              <span class="pill good">Top渠道：${top.name}</span>
            </div>
            <div class="campaign-grid">
              ${ranked
                .slice(0, 3)
                .map(
                  (channel) => `
                    <article class="channel-card">
                      <h4>${channel.name}</h4>
                      <p>${channel.scenario}</p>
                      <p>${channel.insight}</p>
                      <div class="budget">${money(channel.budget)}</div>
                      <div class="bar" aria-label="channel score"><span style="width:${scoreLabel(channel.score)}%"></span></div>
                    </article>
                  `,
                )
                .join("")}
            </div>
          </section>

          ${renderAdsLiveOpsPanel(ranked)}

          <section class="panel">
            <div class="panel-header">
              <div>
                <h3>创意与商品承接</h3>
                <p class="panel-subtitle">生成文案前先过检索证据和合规规则。</p>
              </div>
              <span class="pill warn">禁用绝对化承诺</span>
            </div>
            <div class="creative-box">
              ${creativeCopy(state.ads.brief, state.ads.risk)}
            </div>
            <ul class="segment-list">
              <li><strong>人群包</strong><span>近30天浏览小家电、加购未购、内容互动高意向</span></li>
              <li><strong>承接页</strong><span>站内商品详情页 + 小程序会员券 + 客服问答</span></li>
              <li><strong>频控</strong><span>单用户每日曝光不超过3次，投诉率超过阈值自动降权</span></li>
            </ul>
          </section>
        </div>

        <div class="workspace">
          <section class="panel">
            <div class="panel-header">
              <div>
                <h3>商业预测</h3>
                <p class="panel-subtitle">预测数字用于产品演示，不代表真实平台承诺。</p>
              </div>
            </div>
            <div class="metric-row">
              <div class="metric"><span>预算</span><strong>${money(state.ads.budget)}</strong></div>
              <div class="metric"><span>预估ROAS</span><strong>${(expectedRoas * 4.2).toFixed(1)}</strong></div>
              <div class="metric"><span>触达指数</span><strong>${scoreLabel(expectedReach)}</strong></div>
              <div class="metric"><span>增量分</span><strong>${scoreLabel(expectedIncrementality)}</strong></div>
              <div class="metric"><span>合规分</span><strong>${scoreLabel(weightedAverage(ranked, "compliance"))}</strong></div>
            </div>
            <div class="copy-line">
              <code>https://demo.ai-pm.local/campaign/create?budget=${state.ads.budget}&objective=${state.ads.objective}</code>
              <button class="icon-button" type="button" title="复制投放深链" data-copy="https://demo.ai-pm.local/campaign/create?budget=${state.ads.budget}&objective=${state.ads.objective}">链</button>
            </div>
          </section>

          <section class="panel">
            <div class="panel-header">
              <div>
                <h3>商业化权重</h3>
                <p class="panel-subtitle">让面试官看到你能处理平台、商家和用户之间的张力。</p>
              </div>
              <button class="ghost-button" type="button" data-action="normalize-ads">归一化</button>
            </div>
            ${renderWeightControls(state.ads.weights, "ads")}
            <div class="formula">score = ROAS×w1 + reach×w2 + margin×w3 + experience×w4 + compliance×w5 + incrementality×w6</div>
          </section>

          <section class="panel">
            <div class="panel-header">
              <div>
                <h3>风控拦截链路</h3>
                <p class="panel-subtitle">减少幻觉：生成内容必须回指商品证据、行业规则和素材规范。</p>
              </div>
            </div>
            <ul class="timeline">
              ${["Brief解析", "证据检索", "创意生成", "合规校验", "频控策略", "投后归因"].map(
                (item) => `<li><strong>${item}</strong><span class="pill good">通过</span></li>`,
              ).join("")}
            </ul>
          </section>

          ${renderMarketLessons("ads")}

          ${renderTestPanel(tests, "广告鲁棒性")}
        </div>
      </div>
    </section>
  `;
}

function weightedAverage(items, key) {
  const totalBudget = items.reduce((sum, item) => sum + item.budget, 0) || 1;
  return items.reduce((sum, item) => sum + item[key] * (item.budget / totalBudget), 0);
}

function creativeCopy(brief, risk) {
  const qualifier = risk === "strict" ? "经平台校验的" : "近期热卖趋势下的";
  if (/游戏|联运|玩家/.test(brief)) {
    return `${qualifier}游戏联运创意：把礼包权益、回流任务和直播内容串联，优先表达“限时福利”和“好友组队”，避免承诺抽卡概率或战力收益。`;
  }
  if (/本地|到店|生活/.test(brief)) {
    return `${qualifier}本地生活创意：突出距离、预约时段和真实评价，承接页默认展示可用门店、库存和退款规则。`;
  }
  return `${qualifier}小家电创意：围绕“夏天厨房更省心”表达场景价值，素材引用商品页功率、容量、清洗方式，不使用全网第一、100%省电等不可证实卖点。`;
}

function renderAdsLiveOpsPanel(ranked) {
  const avgFatigue = ranked.reduce((sum, item) => sum + item.fatigueRisk * (item.budget / state.ads.budget), 0);
  const avgIncrementality = weightedAverage(ranked, "incrementality");
  const selectedSegment =
    liveOpsSegments.find((segment) => segment.id === state.ads.cohort) ?? liveOpsSegments[0];

  return `
    <section class="panel">
      <div class="panel-header">
        <div>
          <h3>LiveOps 分层经营</h3>
          <p class="panel-subtitle">借鉴游戏运营：不同用户阶段用不同触达节奏，避免只用预算硬砸。</p>
        </div>
        <span class="pill ${avgFatigue > 0.42 ? "warn" : "good"}">疲劳风险 ${scoreLabel(avgFatigue)}</span>
      </div>
      <div class="form-grid">
        <div class="field">
          <label>当前人群策略</label>
          <select data-ads-cohort-select>
            ${liveOpsSegments
              .map((segment) => `<option value="${segment.id}" ${state.ads.cohort === segment.id ? "selected" : ""}>${segment.name}</option>`)
              .join("")}
          </select>
        </div>
        <div class="field">
          <label>增量价值</label>
          <div class="readonly-metric">${scoreLabel(avgIncrementality)} / 100</div>
        </div>
      </div>
      <div class="segment-grid">
        ${liveOpsSegments
          .map(
            (segment) => `
              <article class="segment-card ${segment.id === selectedSegment.id ? "active" : ""}">
                <h4>${segment.name}</h4>
                <p><strong>触发：</strong>${segment.trigger}</p>
                <p><strong>策略：</strong>${segment.tactic}</p>
                <p><strong>护栏：</strong>${segment.guardrail}</p>
              </article>
            `,
          )
          .join("")}
      </div>
      <table class="score-table" aria-label="creative fatigue">
        <tbody>
          ${ranked
            .slice(0, 4)
            .map(
              (channel) => `
                <tr>
                  <td>${channel.name}</td>
                  <td><div class="bar danger"><span style="width:${scoreLabel(channel.fatigueRisk)}%"></span></div></td>
                  <td>疲劳 ${scoreLabel(channel.fatigueRisk)}</td>
                </tr>
              `,
            )
            .join("")}
        </tbody>
      </table>
    </section>
  `;
}

function renderGame() {
  const cardScores = gameCards
    .map((card) => ({ ...card, metrics: adjustedGameMetrics(card), score: gameCardScore(card) }))
    .sort((a, b) => b.score - a.score);
  const recommended = cardScores[0];
  const selected = gameCards.find((card) => card.id === state.game.selectedCard) ?? gameCards[0];
  const tests = robustnessTests.filter((test) => test.domain === "game");
  const profile = currentCultivationProfile();

  app.innerHTML = `
    <section class="workspace">
      ${topbar(
        "种田肉鸽 AI 产品",
        "参考微信小游戏式的 33 天生存养成：每日推进、资源压力、用户培养倾向、AI 托管、关键日暂停确认和赛季结算一起联动。",
        ["33天生存", "AI托管", profile.name],
      )}

      <div class="game-layout">
        <div class="workspace">
          <section class="panel">
            <div class="panel-header">
              <div>
                <h3>春日农场</h3>
                <p class="panel-subtitle">点击空地种植当前卡牌，或交给 AI 托管推进生存日程。</p>
              </div>
              <span class="pill warn">生存第 ${state.game.turn}/${state.game.targetDay} 天</span>
            </div>
            <div class="farm-board">
              ${state.game.board
                .map((tile, index) => `<button class="tile ${tile.type}" type="button" data-tile="${index}" title="${tileName(tile)}">${tileGlyph(tile)}</button>`)
                .join("")}
            </div>
            <div class="asset-strip" aria-label="game visual assets">
              ${spriteAssets()}
            </div>
          </section>

          ${renderCultivationPanel()}

          ${renderAutoPilotPanel()}

          <section class="panel">
            <div class="panel-header">
              <div>
                <h3>卡牌池</h3>
                <p class="panel-subtitle">推荐逻辑会根据威胁、资源、流派覆盖和新鲜感动态变化。</p>
              </div>
              <span class="pill good">AI 推荐：${recommended.name}</span>
            </div>
            <div class="card-row">
              ${gameCards
                .map(
                  (card) => `
                    <button class="rogue-card ${selected.id === card.id ? "active" : ""}" type="button" data-select-card="${card.id}">
                      <h4>${card.name}</h4>
                      <p>${card.desc}</p>
                      <p class="mini">费用：${card.cost.coins}金币 / ${card.cost.water}水</p>
                    </button>
                  `,
                )
                .join("")}
            </div>
            <div class="actions">
              <button class="primary-button" type="button" data-action="end-turn">手动结束1天</button>
              <button class="ghost-button" type="button" data-action="ai-play">AI托管1天</button>
              <button class="ghost-button" type="button" data-action="reset-game">重开样例局</button>
            </div>
          </section>
        </div>

        <div class="workspace">
          <section class="panel">
            <div class="panel-header">
              <div>
                <h3>局内指标</h3>
                <p class="panel-subtitle">把“好玩”拆成可观察指标，便于做A/B和数值迭代。</p>
              </div>
            </div>
            <div class="metric-row">
              <div class="metric"><span>天数</span><strong>${state.game.turn}/${state.game.targetDay}</strong></div>
              <div class="metric"><span>金币</span><strong>${state.game.coins}</strong></div>
              <div class="metric"><span>水</span><strong>${state.game.water}</strong></div>
              <div class="metric"><span>食物</span><strong>${state.game.food}</strong></div>
              <div class="metric"><span>体力</span><strong>${state.game.stamina}</strong></div>
              <div class="metric"><span>士气</span><strong>${state.game.morale}</strong></div>
              <div class="metric"><span>营地</span><strong>Lv.${state.game.shelter}</strong></div>
              <div class="metric"><span>威胁</span><strong>${state.game.threat}</strong></div>
              <div class="metric"><span>天气</span><strong>${state.game.weather}</strong></div>
              <div class="metric"><span>夜雾Boss</span><strong>${state.game.bossGauge}</strong></div>
            </div>
          </section>

          ${renderSurvivalRoutePanel()}

          ${renderGameMetaPanel(cardScores)}

          <section class="panel">
            <div class="panel-header">
              <div>
                <h3>AI Director 推荐</h3>
                <p class="panel-subtitle">核心推荐原因会跟随局势变化。</p>
              </div>
              <div class="score-ring" style="--score:${scoreLabel(recommended.score)}%">${scoreLabel(recommended.score)}</div>
            </div>
            <p class="reason"><strong>核心推荐原因：</strong>${gameRecommendationReason(recommended)}。</p>
            <table class="score-table" aria-label="game card scores">
              <tbody>
                ${Object.entries(recommended.metrics)
                  .map(([key, value]) => `<tr><td>${weightName(key)}</td><td><div class="bar"><span style="width:${scoreLabel(value)}%"></span></div></td><td>${scoreLabel(value)}</td></tr>`)
                  .join("")}
              </tbody>
            </table>
          </section>

          ${renderGameSynergyPanel()}

          <section class="panel">
            <div class="panel-header">
              <div>
                <h3>游戏权重</h3>
                <p class="panel-subtitle">用 weighted sum 解释卡牌、事件和难度曲线。</p>
              </div>
              <button class="ghost-button" type="button" data-action="normalize-game">归一化</button>
            </div>
            ${renderWeightControls(state.game.weights, "game")}
            <div class="formula">card_score = 生存性 + 经济性 + 多样性 + 新鲜感 + 留存潜力</div>
          </section>

          <section class="panel">
            <div class="panel-header">
              <div>
                <h3>事件日志</h3>
                <p class="panel-subtitle">任务生成只引用配置表资产，降低幻觉和数值失控。</p>
              </div>
            </div>
            <ul class="timeline">
              ${state.game.log.slice(-5).map((item) => `<li><strong>${item}</strong><span class="pill">log</span></li>`).join("")}
            </ul>
          </section>

          ${renderMarketLessons("game")}

          ${renderTestPanel(tests, "游戏鲁棒性")}
        </div>
      </div>
    </section>
  `;
}

function adjustedGameMetrics(card) {
  const adjusted = { ...card.metrics };
  if (state.game.threat > 45) adjusted.survival = clamp(adjusted.survival + 0.18, 0, 1);
  if (state.game.bossGauge > 65) adjusted.survival = clamp(adjusted.survival + 0.14, 0, 1);
  if (state.game.coins < 6) adjusted.economy = clamp(adjusted.economy + 0.12, 0, 1);
  if (state.game.weather === "夜雾" && card.id === "moon") adjusted.novelty = clamp(adjusted.novelty + 0.08, 0, 1);
  if (state.game.weather === "细雨" && card.id === "berry") adjusted.economy = clamp(adjusted.economy + 0.08, 0, 1);
  if (state.game.turn > 4) adjusted.retention = clamp(adjusted.retention + 0.08, 0, 1);
  return adjusted;
}

function gameCardScore(card) {
  return weightedScore(adjustedGameMetrics(card), state.game.weights);
}

function currentCultivationProfile() {
  return cultivationProfiles.find((profile) => profile.id === state.game.cultivationBias) ?? cultivationProfiles[0];
}

function currentAutoPolicy() {
  return autoPolicies.find((policy) => policy.id === state.game.autoPolicy) ?? autoPolicies[0];
}

function applyCultivationProfile(profileId) {
  const profile = cultivationProfiles.find((item) => item.id === profileId);
  if (!profile) return;
  state.game.cultivationBias = profile.id;
  state.game.weights = { ...profile.weights };
  state.game.log.push(`培养倾向切换为「${profile.name}」：${profile.actionHint}`);
}

function survivalRisk() {
  const foodRisk = state.game.food < 8 ? 0.24 : 0;
  const staminaRisk = state.game.stamina < 6 ? 0.2 : 0;
  const moraleRisk = state.game.morale < 45 ? 0.18 : 0;
  const threatRisk = state.game.threat / 140;
  const bossRisk = state.game.bossGauge / 180;
  return clamp(foodRisk + staminaRisk + moraleRisk + threatRisk + bossRisk, 0, 1);
}

function renderCultivationPanel() {
  const active = currentCultivationProfile();
  return `
    <section class="panel">
      <div class="panel-header">
        <div>
          <h3>用户培养倾向</h3>
          <p class="panel-subtitle">把玩家分成不同养成路线，AI 推荐和托管策略会跟随变化。</p>
        </div>
        <span class="pill good">${active.tag}</span>
      </div>
      <div class="profile-grid">
        ${cultivationProfiles
          .map(
            (profile) => `
              <button class="profile-card ${profile.id === active.id ? "active" : ""}" type="button" data-cultivation="${profile.id}">
                <span>${profile.tag}</span>
                <strong>${profile.name}</strong>
                <p>${profile.desc}</p>
              </button>
            `,
          )
          .join("")}
      </div>
      <div class="formula">当前路线：${active.actionHint}</div>
    </section>
  `;
}

function renderAutoPilotPanel() {
  const policy = currentAutoPolicy();
  const next = nextMilestone();
  return `
    <section class="panel">
      <div class="panel-header">
        <div>
          <h3>AI 托管设置</h3>
          <p class="panel-subtitle">模拟微信小游戏的轻操作体验：玩家设定目标，AI 负责重复日常。</p>
        </div>
        <span class="pill ${state.game.autoMode ? "good" : "warn"}">${state.game.autoMode ? "托管中" : "手动"}</span>
      </div>
      <div class="form-grid">
        <div class="field">
          <label>托管策略</label>
          <select id="auto-policy">
            ${autoPolicies
              .map((item) => `<option value="${item.id}" ${item.id === state.game.autoPolicy ? "selected" : ""}>${item.name}</option>`)
              .join("")}
          </select>
        </div>
        <div class="field">
          <label>下一关键日</label>
          <div class="readonly-metric">第 ${next.day} 天：${next.name}</div>
        </div>
      </div>
      <p class="reason"><strong>${policy.name}：</strong>${policy.desc}</p>
      <div class="actions">
        <button class="primary-button" type="button" data-action="auto-1">托管1天</button>
        <button class="ghost-button" type="button" data-action="auto-3">托管3天</button>
        <button class="ghost-button" type="button" data-action="auto-milestone">托管到关键日</button>
      </div>
    </section>
  `;
}

function renderSurvivalRoutePanel() {
  const progress = clamp(state.game.turn / state.game.targetDay, 0, 1);
  const risk = survivalRisk();
  return `
    <section class="panel">
      <div class="panel-header">
        <div>
          <h3>33 天生存路线</h3>
          <p class="panel-subtitle">用每日节点承接养成、危机和奖励，关键日自动暂停让玩家决策。</p>
        </div>
        <span class="pill ${risk > 0.62 ? "bad" : risk > 0.38 ? "warn" : "good"}">风险 ${scoreLabel(risk)}</span>
      </div>
      <div class="survival-progress">
        <div class="survival-line"><span style="width:${scoreLabel(progress)}%"></span></div>
        <div class="survival-days">
          ${survivalMilestones
            .map(
              (item) => `
                <div class="day-node ${state.game.turn >= item.day ? "done" : ""}">
                  <strong>${item.day}</strong>
                  <span>${item.name}</span>
                </div>
              `,
            )
            .join("")}
        </div>
      </div>
      <table class="data-table">
        <thead><tr><th>天数</th><th>事件</th><th>威胁</th><th>奖励/设计意图</th></tr></thead>
        <tbody>
          ${survivalMilestones
            .map(
              (item) => `
                <tr>
                  <td>第 ${item.day} 天</td>
                  <td>${item.name}</td>
                  <td>${item.threat}</td>
                  <td>${item.reward}</td>
                </tr>
              `,
            )
            .join("")}
        </tbody>
      </table>
    </section>
  `;
}

function nextMilestone() {
  return survivalMilestones.find((item) => item.day > state.game.turn) ?? survivalMilestones[survivalMilestones.length - 1];
}

function chooseAutoCard() {
  const policy = state.game.autoPolicy;
  const profile = state.game.cultivationBias;
  const emergency = state.game.food < 7 || state.game.stamina < 5 || state.game.threat > 48 || state.game.bossGauge > 70;

  if ((policy === "survival" || profile === "defense" || emergency) && canAffordCard("guard")) {
    return gameCards.find((card) => card.id === "guard");
  }
  if ((policy === "growth" || profile === "explore") && state.game.water >= 5 && state.game.coins >= 8) {
    return gameCards.find((card) => card.id === (state.game.weather === "夜雾" ? "moon" : "berry"));
  }
  if ((policy === "idle" || profile === "idle") && canAffordCard("wheat")) {
    return gameCards.find((card) => card.id === "wheat");
  }
  return gameCards
    .map((card) => ({ ...card, score: gameCardScore(card) }))
    .filter((card) => state.game.coins >= card.cost.coins && state.game.water >= card.cost.water)
    .sort((a, b) => b.score - a.score)[0];
}

function canAffordCard(cardId) {
  const card = gameCards.find((item) => item.id === cardId);
  return Boolean(card && state.game.coins >= card.cost.coins && state.game.water >= card.cost.water);
}

function runAutoPilot(days) {
  state.game.autoMode = true;
  const target = Math.min(state.game.targetDay, state.game.turn + days);
  while (state.game.turn < target) {
    const card = chooseAutoCard();
    if (card) {
      state.game.selectedCard = card.id;
      const emptyIndex = state.game.board.findIndex((tile) => tile.type === "empty");
      if (emptyIndex >= 0) {
        plantTile(emptyIndex, true);
      }
    }
    endTurn(true);
    if (survivalMilestones.some((item) => item.day === state.game.turn && item.day !== target)) {
      state.game.log.push(`AI 托管暂停：已到第 ${state.game.turn} 天关键节点，需要玩家确认路线。`);
      break;
    }
    if (state.game.food <= 0 || state.game.stamina <= 0 || state.game.morale <= 0) {
      state.game.log.push("AI 托管中止：核心生存资源见底，建议切换保命优先。");
      break;
    }
  }
  state.game.autoMode = false;
  render();
}

function runAutoToMilestone() {
  const next = nextMilestone();
  runAutoPilot(Math.max(1, next.day - state.game.turn));
}

function gameRecommendationReason(card) {
  if (state.game.threat > 45 && card.id === "guard") {
    return "当前威胁偏高，守卫卡能降低失败概率并保护已有作物";
  }
  if (state.game.coins < 6 && card.id === "wheat") {
    return "经济资源偏低，稳产小麦可以恢复金币循环";
  }
  if (card.id === "berry") {
    return "当前局势允许做高波动流派，莓果能提升新鲜感和中期收益";
  }
  if (card.id === "moon") {
    return "夜雾阶段临近，月光稻可以把风险转化为收益";
  }
  return "综合生存、经济和留存潜力后，该卡牌的多目标分最高";
}

function farmCounts() {
  return state.game.board.reduce(
    (counts, tile) => {
      counts[tile.type] = (counts[tile.type] ?? 0) + 1;
      return counts;
    },
    { empty: 0, wheat: 0, berry: 0, guard: 0, moon: 0 },
  );
}

function gameSynergySignals() {
  const counts = farmCounts();
  const signals = [
    {
      name: "守麦稳产流",
      score: clamp(counts.wheat * 0.22 + counts.guard * 0.3, 0, 1),
      detail: "用守卫压低夜雾，再靠小麦稳定恢复经济。",
    },
    {
      name: "莓果波动流",
      score: clamp(counts.berry * 0.34 + (state.game.water > 6 ? 0.18 : 0), 0, 1),
      detail: "用高波动收益制造中期爆发，适合低威胁局。",
    },
    {
      name: "月夜高压流",
      score: clamp(counts.moon * 0.4 + state.game.bossGauge / 180, 0, 1),
      detail: "夜雾越近收益越高，但失败成本也更明显。",
    },
  ];
  return signals.sort((a, b) => b.score - a.score);
}

function renderGameMetaPanel(cardScores) {
  const counts = farmCounts();
  const orders = [
    {
      name: "交付 2 块成熟小麦",
      progress: clamp(counts.wheat / 2, 0, 1),
      reward: "+1 技能点",
    },
    {
      name: "威胁保持低于 50",
      progress: state.game.threat < 50 ? 1 : 0.45,
      reward: "下局初始水 +2",
    },
    {
      name: "形成任意协同流派",
      progress: gameSynergySignals()[0].score,
      reward: "解锁稀有事件",
    },
  ];

  return `
    <section class="panel">
      <div class="panel-header">
        <div>
          <h3>局外成长与委托</h3>
          <p class="panel-subtitle">借鉴种田 RPG 的长期成长，同时用短委托解决新手目标感不足。</p>
        </div>
        <span class="pill good">技能点 ${state.game.metaPoints}</span>
      </div>
      <div class="upgrade-grid">
        ${gameMetaUpgrades
          .map(
            (upgrade) => `
              <article class="upgrade-card ${upgrade.unlocked || state.game.metaPoints >= upgrade.cost ? "active" : ""}">
                <h4>${upgrade.name}</h4>
                <p>${upgrade.effect}</p>
                <span class="pill ${upgrade.unlocked ? "good" : "warn"}">${upgrade.unlocked ? "已生效" : `${upgrade.cost} 点解锁`}</span>
              </article>
            `,
          )
          .join("")}
      </div>
      <ul class="test-list">
        ${orders
          .map(
            (order) => `
              <li>
                <span><strong>${order.name}</strong><br/>奖励：${order.reward}</span>
                <span class="pill ${order.progress >= 1 ? "good" : "warn"}">${scoreLabel(order.progress)}</span>
              </li>
            `,
          )
          .join("")}
      </ul>
    </section>
  `;
}

function renderGameSynergyPanel() {
  const synergies = gameSynergySignals();
  return `
    <section class="panel">
      <div class="panel-header">
        <div>
          <h3>协同流派解释</h3>
          <p class="panel-subtitle">借鉴 Balatro 的透明算分，但用种田资源链做差异化。</p>
        </div>
        <span class="pill good">${synergies[0].name}</span>
      </div>
      <div class="result-stack">
        ${synergies
          .map(
            (item) => `
              <article class="result-card">
                <div class="result-head">
                  <div>
                    <div class="result-title"><h4>${item.name}</h4></div>
                    <p class="reason">${item.detail}</p>
                  </div>
                  <div class="score-ring" style="--score:${scoreLabel(item.score)}%">${scoreLabel(item.score)}</div>
                </div>
              </article>
            `,
          )
          .join("")}
      </div>
    </section>
  `;
}

function tileName(tile) {
  const names = {
    empty: "空地",
    wheat: `小麦，成长${tile.age}`,
    berry: `莓果，成长${tile.age}`,
    guard: `守卫，等级${tile.age}`,
    moon: `月光稻，成长${tile.age}`,
  };
  return names[tile.type] ?? "未知";
}

function tileGlyph(tile) {
  const glyphs = {
    empty: "",
    wheat: "麦",
    berry: "莓",
    guard: "守",
    moon: "月",
  };
  return glyphs[tile.type] ?? "";
}

function spriteAssets() {
  return `
    <div class="sprite">${seedSvg("#c49a29", "#f2d36b")}</div>
    <div class="sprite">${berrySvg()}</div>
    <div class="sprite">${guardSvg()}</div>
    <div class="sprite">${moonSvg()}</div>
  `;
}

function seedSvg(stem, grain) {
  return `<svg viewBox="0 0 64 64" role="img" aria-label="seed"><path d="M32 54V14" stroke="${stem}" stroke-width="5" stroke-linecap="round"/><ellipse cx="23" cy="25" rx="9" ry="14" fill="${grain}" transform="rotate(-28 23 25)"/><ellipse cx="41" cy="32" rx="9" ry="14" fill="${grain}" transform="rotate(28 41 32)"/></svg>`;
}

function berrySvg() {
  return `<svg viewBox="0 0 64 64" role="img" aria-label="berry"><path d="M33 17c2-7 8-9 14-8-1 7-6 12-14 12" fill="#3a8a58"/><circle cx="25" cy="34" r="13" fill="#b64263"/><circle cx="40" cy="38" r="14" fill="#d85b78"/><circle cx="33" cy="25" r="11" fill="#c94e72"/></svg>`;
}

function guardSvg() {
  return `<svg viewBox="0 0 64 64" role="img" aria-label="guard"><rect x="29" y="14" width="6" height="40" rx="3" fill="#8d6b2f"/><path d="M15 28h34l-8-12H23z" fill="#d1a73d"/><path d="M19 30h26v15H19z" fill="#4c78b8"/><circle cx="27" cy="37" r="3" fill="#f7f2e8"/><circle cx="37" cy="37" r="3" fill="#f7f2e8"/></svg>`;
}

function moonSvg() {
  return `<svg viewBox="0 0 64 64" role="img" aria-label="moon rice"><path d="M42 10a21 21 0 1 0 11 36A18 18 0 1 1 42 10z" fill="#8f7ac8"/><path d="M22 50c8-10 16-16 28-18" stroke="#6a55a3" stroke-width="5" stroke-linecap="round"/></svg>`;
}

function plantTile(index, silent = false) {
  const card = gameCards.find((item) => item.id === state.game.selectedCard);
  const tile = state.game.board[index];
  if (!card || tile.type !== "empty") return;
  if (state.game.coins < card.cost.coins || state.game.water < card.cost.water) {
    state.game.log.push(`资源不足：${card.name} 需要 ${card.cost.coins} 金币和 ${card.cost.water} 水。`);
    if (!silent) render();
    return;
  }
  state.game.coins -= card.cost.coins;
  state.game.water -= card.cost.water;
  state.game.board[index] = { type: card.type, age: 0 };
  state.game.log.push(`种下 ${card.name}。`);
  if (!silent) render();
}

function endTurn(silent = false) {
  let harvest = 0;
  let defense = 0;
  state.game.board = state.game.board.map((tile) => {
    if (tile.type === "empty") return tile;
    const age = tile.age + 1;
    if (tile.type === "wheat" && age >= 2) {
      harvest += 5;
      return { type: "empty", age: 0 };
    }
    if (tile.type === "berry" && age >= 3) {
      harvest += 9;
      state.game.water += 1;
      return { type: "empty", age: 0 };
    }
    if (tile.type === "moon" && age >= (state.game.threat > 35 ? 2 : 3)) {
      harvest += 12;
      return { type: "empty", age: 0 };
    }
    if (tile.type === "guard") {
      defense += 4;
    }
    return { ...tile, age };
  });
  state.game.turn += 1;
  state.game.coins += harvest;
  state.game.food = clamp(state.game.food - 2, 0, 99);
  state.game.stamina = clamp(state.game.stamina - 1, 0, 99);
  state.game.water += 3;
  state.game.threat = clamp(state.game.threat + 9 - defense, 0, 99);
  state.game.bossGauge = clamp(state.game.bossGauge + 12 + Math.round(state.game.threat / 12) - defense, 0, 100);
  state.game.weather = ["晴", "细雨", "夜雾", "丰收风"][state.game.turn % 4];

  if (state.game.weather === "细雨") {
    state.game.water += 2;
    state.game.log.push("天气：细雨，额外获得 2 点水。");
  }
  if (state.game.weather === "夜雾") {
    state.game.food = clamp(state.game.food - 1, 0, 99);
    state.game.morale = clamp(state.game.morale - 5 + Math.min(defense, 8), 0, 100);
    state.game.log.push("天气：夜雾，食物消耗增加，守卫会稳定士气。");
  }
  if (state.game.weather === "丰收风" && harvest > 0) {
    state.game.coins += 2;
    state.game.log.push("天气：丰收风，成熟作物带来额外 2 金币。");
  }

  if (harvest) {
    const foodGain = Math.ceil(harvest / 3);
    state.game.food = clamp(state.game.food + foodGain, 0, 99);
    state.game.morale = clamp(state.game.morale + 2, 0, 100);
    state.game.log.push(`收成获得 ${harvest} 金币，并补充 ${foodGain} 食物。`);
  }
  if (defense >= 8 && state.game.turn % 3 === 0) {
    state.game.shelter = clamp(state.game.shelter + 1, 1, 5);
    state.game.log.push(`营地稳固：守卫轮值让营地升到 Lv.${state.game.shelter}。`);
  }
  if (state.game.bossGauge >= 100) {
    state.game.threat = clamp(state.game.threat + 16 - defense, 0, 99);
    state.game.bossGauge = 28;
    state.game.metaPoints += 1;
    state.game.log.push("夜雾 Boss 结算：守卫会抵消部分压力，并获得 1 个局外技能点。");
  }
  if (state.game.threat > 55) {
    state.game.log.push("AI Director：威胁偏高，下回合提高守卫推荐权重。");
    state.game.weights.survival = clamp(state.game.weights.survival + 0.04, 0.1, 0.55);
  } else if (state.game.coins < 7) {
    state.game.log.push("AI Director：经济偏低，补强低费经济卡推荐。");
  } else {
    state.game.log.push(`第 ${state.game.turn} 回合：夜雾仍在可控范围。`);
  }
  if (state.game.turn >= state.game.targetDay) {
    state.game.log.push("第33天完成：进入撤离结算，可展示赛季留存和付费点设计。");
  }
  if (!silent) render();
}

function aiPlay() {
  runAutoPilot(1);
}

function resetGame() {
  state.game.turn = 1;
  state.game.coins = 16;
  state.game.water = 10;
  state.game.food = 18;
  state.game.stamina = 14;
  state.game.morale = 72;
  state.game.shelter = 1;
  state.game.threat = 22;
  state.game.metaPoints = 3;
  state.game.bossGauge = 18;
  state.game.weather = "晴";
  state.game.cultivationBias = "steady";
  state.game.autoPolicy = "balanced";
  state.game.autoMode = false;
  state.game.weights = { ...cultivationProfiles[0].weights };
  state.game.selectedCard = "wheat";
  state.game.log = ["春日开局：市场更喜欢稳定粮食，夜雾将在第3回合出现。"];
  state.game.board = Array.from({ length: 36 }, (_, index) =>
    index === 14
      ? { type: "berry", age: 1 }
      : index === 20
        ? { type: "guard", age: 1 }
        : { type: "empty", age: 0 },
  );
  render();
}

function scoreGermanyProgram(program) {
  const profile = state.germany;
  const majorMatch =
    program.field === profile.major ||
    program.program.toLowerCase().includes(profile.major.toLowerCase().split(" ")[0])
      ? 1
      : program.field.includes("Computer") && profile.major.includes("Computer")
        ? 0.86
        : 0.58;
  const gpaGap = Number(profile.gpa) - program.gpaNeed;
  const chance = clamp(0.82 - Math.max(0, gpaGap) * 0.22 + (profile.aps === "ready" ? 0.08 : -0.08), 0.18, 0.96);
  const cost = clamp(1 - Math.max(0, program.monthlyCost - Number(profile.budget)) / 600, 0.22, 1);
  const timeline = profile.intake === "winter" ? 0.86 : program.deadline.includes("01-15") ? 0.72 : 0.64;
  const evidence = clamp(program.evidence.length / 3, 0, 1);
  const metrics = { fit: majorMatch, chance, cost, timeline, evidence };
  return {
    ...program,
    metrics,
    score: weightedScore(metrics, profile.weights),
  };
}

function rankGermanyPrograms() {
  return germanyPrograms
    .filter((program) => program.degree === state.germany.degree)
    .map(scoreGermanyProgram)
    .sort((a, b) => b.score - a.score);
}

function renderGermany() {
  const ranked = rankGermanyPrograms();
  const best = ranked[0];
  const apsReady = state.germany.aps === "ready";

  app.innerHTML = `
    <section class="workspace">
      ${topbar(
        "德国留学 AI Agent",
        "模仿波兰留学 Agent 的可行产品形态：AI 负责匹配、检索、监控、草拟和合规审计，人类负责最终确认与提交。",
        ["人机共决策", "RAG事实源", "不自动提交"],
      )}

      <div class="grid-2">
        <div class="workspace">
          <section class="panel agent-brief">
            <div class="panel-header">
              <div>
                <h3>Agent 工作流</h3>
                <p class="panel-subtitle">把“信息准备”和“自动提交”拆开，保留高价值、降低风险。</p>
              </div>
              <span class="pill warn">Auto-submit disabled</span>
            </div>
            <div class="agent-flow">
              ${[
                "变量输入：申请人背景、GPA、语言、预算、APS状态",
                "Agent自主决策：检索官方信息，生成择校方案和时间线",
                "Agent自主决策：分析学校偏好，草拟CV/动机信/课程匹配表",
                "Agent自主决策：扫描材料，做APS/翻译/签证资金合规审计",
                "人类决策：核对材料与风险，手动进入官网提交",
              ]
                .map((step, index) => `<div class="agent-step"><span>${index + 1}</span><strong>${step}</strong></div>`)
                .join("")}
            </div>
          </section>

          <section class="panel">
            <div class="panel-header">
              <div>
                <h3>变量输入</h3>
                <p class="panel-subtitle">这些字段会影响择校、材料顺序和签证准备路线。</p>
              </div>
              <span class="pill ${apsReady ? "good" : "warn"}">${apsReady ? "APS ready" : "APS待处理"}</span>
            </div>
            <div class="form-grid">
              <div class="field">
                <label>申请阶段</label>
                <select id="de-degree">
                  ${[
                    ["master", "硕士"],
                    ["bachelor", "本科"],
                  ]
                    .map(([value, label]) => `<option value="${value}" ${state.germany.degree === value ? "selected" : ""}>${label}</option>`)
                    .join("")}
                </select>
              </div>
              <div class="field">
                <label>目标方向</label>
                <select id="de-major">
                  ${["Computer Science", "Engineering", "Business Informatics"]
                    .map((major) => `<option value="${major}" ${state.germany.major === major ? "selected" : ""}>${major}</option>`)
                    .join("")}
                </select>
              </div>
              <div class="field">
                <label>德国GPA估算</label>
                <input id="de-gpa" type="number" min="1" max="4" step="0.1" value="${state.germany.gpa}" />
              </div>
              <div class="field">
                <label>月预算 EUR</label>
                <input id="de-budget" type="number" min="700" max="2000" step="50" value="${state.germany.budget}" />
              </div>
              <div class="field">
                <label>语言</label>
                <select id="de-language">
                  ${["English B2", "English C1", "German B2", "German C1"]
                    .map((lang) => `<option value="${lang}" ${state.germany.language === lang ? "selected" : ""}>${lang}</option>`)
                    .join("")}
                </select>
              </div>
              <div class="field">
                <label>APS状态</label>
                <select id="de-aps">
                  ${[
                    ["not-started", "未开始"],
                    ["scheduled", "已预约/排期"],
                    ["ready", "已有证书"],
                  ]
                    .map(([value, label]) => `<option value="${value}" ${state.germany.aps === value ? "selected" : ""}>${label}</option>`)
                    .join("")}
                </select>
              </div>
            </div>
          </section>

          <section class="panel">
            <div class="panel-header">
              <div>
                <h3>上网调研后的用户诉求</h3>
                <p class="panel-subtitle">来源于 DAAD、uni-assist、APS、签证/生活信息页整理出的产品功能。</p>
              </div>
            </div>
            <div class="need-grid">
              ${germanyUserNeeds
                .map((item) => `<article class="need-card"><h4>${item.need}</h4><p>${item.feature}</p></article>`)
                .join("")}
            </div>
          </section>

          <section class="panel">
            <div class="panel-header">
              <div>
                <h3>官方来源监控</h3>
                <p class="panel-subtitle">真实产品中这里接 API / 爬虫 / 手工校验队列。</p>
              </div>
            </div>
            <ul class="timeline">
              ${germanySources
                .map((source) => `<li><strong>${source.name}</strong><span>${source.area} · ${source.status}</span></li>`)
                .join("")}
            </ul>
          </section>
        </div>

        <div class="workspace">
          <section class="panel">
            <div class="panel-header">
              <div>
                <h3>择校 Shortlist</h3>
                <p class="panel-subtitle">weighted sum 可现场调权，展示“冲刺/匹配/保底”组合。</p>
              </div>
              <span class="pill good">Top: ${best.schoolCn}</span>
            </div>
            <div class="result-stack">
              ${ranked.map((program, index) => renderGermanyProgram(program, index)).join("")}
            </div>
          </section>

          <section class="panel">
            <div class="panel-header">
              <div>
                <h3>德国申请时间线</h3>
                <p class="panel-subtitle">以冬季入学为主轴，提醒材料与签证要并行。</p>
              </div>
            </div>
            <ul class="timeline">
              ${[
                "T-9个月：确认专业、语言、APS路径、资金证明方案",
                "T-7个月：启动uni-assist/VPD或学校直申账号，整理翻译公证",
                "T-5个月：提交申请，监控补件与状态变化",
                "T-3个月：录取后准备签证、保险、住宿和入境清单",
                "T-1个月：人类最终复核，进入官网/使领馆系统提交",
              ]
                .map((item) => `<li><strong>${item}</strong><span class="pill">timeline</span></li>`)
                .join("")}
            </ul>
          </section>

          <section class="panel">
            <div class="panel-header">
              <div>
                <h3>材料合规审计</h3>
                <p class="panel-subtitle">AI 可以检查缺口和风险，但不能替你承诺材料真实性。</p>
              </div>
            </div>
            <table class="data-table">
              <thead><tr><th>材料</th><th>责任方</th><th>风险</th></tr></thead>
              <tbody>
                ${germanyDocuments
                  .map((doc) => `<tr><td>${doc.name}</td><td>${doc.owner}</td><td>${doc.risk}</td></tr>`)
                  .join("")}
              </tbody>
            </table>
          </section>

          <section class="panel">
            <div class="panel-header">
              <div>
                <h3>权重模型</h3>
                <p class="panel-subtitle">择校不是排名榜，而是个人约束下的组合优化。</p>
              </div>
              <button class="ghost-button" type="button" data-action="normalize-germany">归一化</button>
            </div>
            ${renderWeightControls(state.germany.weights, "germany")}
            <div class="formula">score = fit + chance + cost + timeline + evidence；最终提交必须由申请人确认。</div>
          </section>
        </div>
      </div>
    </section>
  `;
}

function renderGermanyProgram(program, index) {
  const tier = index === 0 ? "推荐" : index < 3 ? "匹配" : "保底/备选";
  return `
    <article class="result-card ${index === 0 ? "best" : ""}">
      <div class="result-head">
        <div>
          <div class="result-title">
            <h4>${index + 1}. ${program.schoolCn}</h4>
            <span class="pill">${tier}</span>
          </div>
          <p class="reason"><strong>${program.program}</strong> · ${program.city} · ${program.applyVia} · ${program.language}</p>
          <p class="reason">月成本估算 EUR ${program.monthlyCost}，截止日 ${program.deadline}，学费备注：${program.tuition}</p>
        </div>
        <div class="score-ring" style="--score:${scoreLabel(program.score)}%">${scoreLabel(program.score)}</div>
      </div>
      <ul class="evidence-list">
        ${program.evidence.map((item) => `<li><span>${item}</span><span class="pill">source</span></li>`).join("")}
      </ul>
    </article>
  `;
}

function renderLab() {
  const filters = [
    ["all", "全部"],
    ["commerce", "导购"],
    ["ads", "广告"],
    ["game", "游戏"],
  ];
  const tests =
    state.lab.filter === "all"
      ? robustnessTests
      : robustnessTests.filter((test) => test.domain === state.lab.filter);
  const avg = tests.reduce((sum, test) => sum + test.score, 0) / tests.length;
  const pass = tests.filter((test) => test.status === "pass").length;

  app.innerHTML = `
    <section class="workspace">
      ${topbar(
        "鲁棒性评估台",
        "把三个 demo 共用的质量保障方法产品化：检索命中、证据覆盖、约束冲突、合规风险、经济平衡和幻觉拦截。",
        ["离线评测", "灰度监控", "人工复核"],
      )}

      <section class="panel">
        <div class="panel-header">
          <div>
            <h3>评测概览</h3>
            <p class="panel-subtitle">这里可以继续扩展为自动回归集、线上监控和人工标注队列。</p>
          </div>
        </div>
        <div class="metric-row">
          <div class="metric"><span>用例数</span><strong>${tests.length}</strong></div>
          <div class="metric"><span>通过数</span><strong>${pass}</strong></div>
          <div class="metric"><span>平均分</span><strong>${scoreLabel(avg)}</strong></div>
          <div class="metric"><span>需观察</span><strong>${tests.length - pass}</strong></div>
        </div>
      </section>

      <div class="grid-2">
        <section class="panel">
          <div class="panel-header">
            <div>
              <h3>测试集</h3>
              <p class="panel-subtitle">覆盖 prompt injection、预算冲突、合规夸张、任务幻觉和数值失控。</p>
            </div>
          </div>
          <div class="lab-filter">
            ${filters.map(([value, label]) => `<button class="chip ${state.lab.filter === value ? "active" : ""}" type="button" data-lab-filter="${value}">${label}</button>`).join("")}
          </div>
          <table class="data-table">
            <thead>
              <tr><th>领域</th><th>用例</th><th>检查点</th><th>分数</th></tr>
            </thead>
            <tbody>
              ${tests
                .map(
                  (test) => `
                    <tr>
                      <td>${domainName(test.domain)}</td>
                      <td>${test.name}</td>
                      <td>${test.check}</td>
                      <td>${scoreLabel(test.score)}</td>
                    </tr>
                  `,
                )
                .join("")}
            </tbody>
          </table>
        </section>

        <section class="panel">
          <div class="panel-header">
            <div>
              <h3>降幻觉产品机制</h3>
              <p class="panel-subtitle">面试表达重点：不是“让模型更聪明”，而是把模型放进可控系统。</p>
            </div>
          </div>
          <ul class="timeline">
            <li><strong>检索先行</strong><span>商品、广告、游戏配置表作为事实源</span></li>
            <li><strong>约束解析</strong><span>预算、库存、合规、资源和难度曲线先落结构化字段</span></li>
            <li><strong>多目标排序</strong><span>weighted sum 可解释，可按业务目标调参</span></li>
            <li><strong>证据回指</strong><span>推荐理由必须引用可追溯证据</span></li>
            <li><strong>低置信澄清</strong><span>预算冲突、证据不足、库存不稳时不强答</span></li>
            <li><strong>离线回归 + 线上监控</strong><span>用例集、人工复核和灰度指标闭环</span></li>
          </ul>
        </section>
      </div>
    </section>
  `;
}

function domainName(domain) {
  return {
    commerce: "导购",
    ads: "广告",
    game: "游戏",
  }[domain] ?? domain;
}

function renderTestPanel(tests, title) {
  const avg = tests.reduce((sum, test) => sum + test.score, 0) / tests.length;
  return `
    <section class="panel">
      <div class="panel-header">
        <div>
          <h3>${title}</h3>
          <p class="panel-subtitle">小样本评估集可扩展为自动回归。</p>
        </div>
        <span class="pill ${avg > 0.84 ? "good" : "warn"}">Avg ${scoreLabel(avg)}</span>
      </div>
      <ul class="test-list">
        ${tests
          .map(
            (test) => `
              <li>
                <span><strong>${test.name}</strong><br/>${test.check}</span>
                <span class="pill ${test.status === "pass" ? "good" : "warn"}">${scoreLabel(test.score)}</span>
              </li>
            `,
          )
          .join("")}
      </ul>
    </section>
  `;
}

function topbar(title, description, tags) {
  return `
    <header class="topbar">
      <div>
        <h2>${title}</h2>
        <p>${description}</p>
        <div class="quick-switcher" aria-label="Demo quick switcher">
          ${demoNavItems
            .map(
              (item) => `
                <button class="${state.activeDemo === item.id ? "active" : ""}" type="button" data-demo-jump="${item.id}">
                  ${item.label}
                </button>
              `,
            )
            .join("")}
        </div>
      </div>
      <div class="status-row">
        ${tags.map((tag) => `<span class="pill good">${tag}</span>`).join("")}
      </div>
    </header>
  `;
}

function bindEvents() {
  tabButtons.forEach((button) => {
    button.classList.toggle("active", button.dataset.demo === state.activeDemo);
  });

  app.querySelectorAll("[data-weight-scope]").forEach((input) => {
    input.addEventListener("input", (event) => {
      const scope = event.target.dataset.weightScope;
      const key = event.target.dataset.weightKey;
      state[scope].weights[key] = Number(event.target.value);
      render();
    });
  });

  app.querySelectorAll("[data-demo-jump]").forEach((button) => {
    button.addEventListener("click", () => {
      state.activeDemo = button.dataset.demoJump;
      render();
    });
  });

  const commerceQuery = app.querySelector("#commerce-query");
  if (commerceQuery) {
    commerceQuery.addEventListener("input", (event) => {
      state.commerce.query = event.target.value;
    });
  }

  const budgetMin = app.querySelector("#budget-min");
  if (budgetMin) {
    budgetMin.addEventListener("input", (event) => {
      state.commerce.budgetMin = Number(event.target.value);
    });
  }

  const budgetMax = app.querySelector("#budget-max");
  if (budgetMax) {
    budgetMax.addEventListener("input", (event) => {
      state.commerce.budgetMax = Number(event.target.value);
    });
  }

  const adsBrief = app.querySelector("#ads-brief");
  if (adsBrief) {
    adsBrief.addEventListener("input", (event) => {
      state.ads.brief = event.target.value;
    });
  }

  const adsBudget = app.querySelector("#ads-budget");
  if (adsBudget) {
    adsBudget.addEventListener("input", (event) => {
      state.ads.budget = Number(event.target.value);
    });
  }

  const adsObjective = app.querySelector("#ads-objective");
  if (adsObjective) {
    adsObjective.addEventListener("change", (event) => {
      state.ads.objective = event.target.value;
      if (event.target.value === "reach") state.ads.weights.reach = 0.3;
      if (event.target.value === "margin") state.ads.weights.margin = 0.3;
      if (event.target.value === "roas") state.ads.weights.roas = 0.32;
      render();
    });
  }

  const adsRisk = app.querySelector("#ads-risk");
  if (adsRisk) {
    adsRisk.addEventListener("change", (event) => {
      state.ads.risk = event.target.value;
      if (event.target.value === "strict") state.ads.weights.compliance = 0.24;
      if (event.target.value === "growth") state.ads.weights.reach = 0.28;
      render();
    });
  }

  app.querySelectorAll("[data-ads-cohort-select]").forEach((select) => {
    select.addEventListener("change", (event) => {
      state.ads.cohort = event.target.value;
      if (event.target.value === "new") state.ads.weights.incrementality = 0.18;
      if (event.target.value === "high_ltv") state.ads.weights.experience = 0.22;
      if (event.target.value === "returning") state.ads.weights.roas = 0.32;
      render();
    });
  });

  app.querySelectorAll("[data-action]").forEach((button) => {
    button.addEventListener("click", () => handleAction(button.dataset.action));
  });

  app.querySelectorAll("[data-select-product]").forEach((button) => {
    button.addEventListener("click", () => {
      state.commerce.selectedProductId = button.dataset.selectProduct;
      render();
    });
  });

  app.querySelectorAll("[data-intent-chip]").forEach((button) => {
    button.addEventListener("click", () => {
      const chip = button.dataset.intentChip;
      if (chip.includes("预算")) state.commerce.budgetMax = Number(state.commerce.budgetMax) + 100;
      if (chip.includes("舒适")) state.commerce.query += "，优先佩戴舒适";
      if (chip.includes("现货")) state.commerce.query += "，只看现货";
      render();
    });
  });

  app.querySelectorAll("[data-copy]").forEach((button) => {
    button.addEventListener("click", () => copyText(button.dataset.copy, button));
  });

  app.querySelectorAll("[data-ads-preset]").forEach((button) => {
    button.addEventListener("click", () => {
      const preset = button.dataset.adsPreset;
      if (preset === "618预售") {
        state.ads.brief = "618预售期，家清和小家电商家希望提升加购转化，预算50万，要求兼顾站内成交和内容种草";
        state.ads.budget = 500000;
      }
      if (preset === "游戏联运") {
        state.ads.brief = "新游联运首周，希望用内容广告和激励视频拉新，预算80万，关注次留和付费转化";
        state.ads.budget = 800000;
      }
      if (preset === "本地生活") {
        state.ads.brief = "本地生活火锅品牌新店开业，预算12万，目标到店预约和会员沉淀";
        state.ads.budget = 120000;
      }
      render();
    });
  });

  app.querySelectorAll("[data-select-card]").forEach((button) => {
    button.addEventListener("click", () => {
      state.game.selectedCard = button.dataset.selectCard;
      render();
    });
  });

  app.querySelectorAll("[data-cultivation]").forEach((button) => {
    button.addEventListener("click", () => {
      applyCultivationProfile(button.dataset.cultivation);
      render();
    });
  });

  const autoPolicy = app.querySelector("#auto-policy");
  if (autoPolicy) {
    autoPolicy.addEventListener("change", (event) => {
      state.game.autoPolicy = event.target.value;
      const policy = currentAutoPolicy();
      state.game.log.push(`AI 托管策略切换为「${policy.name}」。`);
      render();
    });
  }

  app.querySelectorAll("[data-tile]").forEach((button) => {
    button.addEventListener("click", () => plantTile(Number(button.dataset.tile)));
  });

  app.querySelectorAll("[data-lab-filter]").forEach((button) => {
    button.addEventListener("click", () => {
      state.lab.filter = button.dataset.labFilter;
      render();
    });
  });

  const germanyBindings = [
    ["#de-degree", "degree", "value"],
    ["#de-major", "major", "value"],
    ["#de-gpa", "gpa", "number"],
    ["#de-budget", "budget", "number"],
    ["#de-language", "language", "value"],
    ["#de-aps", "aps", "value"],
  ];
  germanyBindings.forEach(([selector, key, mode]) => {
    const element = app.querySelector(selector);
    if (element) {
      element.addEventListener("change", (event) => {
        state.germany[key] = mode === "number" ? Number(event.target.value) : event.target.value;
        render();
      });
      if (mode === "number") {
        element.addEventListener("input", (event) => {
          state.germany[key] = Number(event.target.value);
        });
      }
    }
  });
}

function handleAction(action) {
  if (action === "run-commerce") {
    state.commerce.selectedProductId = null;
    render();
  }
  if (action === "normalize-commerce") {
    normalizeWeights("commerce");
    render();
  }
  if (action === "run-ads") render();
  if (action === "normalize-ads") {
    normalizeWeights("ads");
    render();
  }
  if (action === "normalize-game") {
    normalizeWeights("game");
    render();
  }
  if (action === "normalize-germany") {
    normalizeWeights("germany");
    render();
  }
  if (action === "end-turn") endTurn();
  if (action === "ai-play") aiPlay();
  if (action === "auto-1") runAutoPilot(1);
  if (action === "auto-3") runAutoPilot(3);
  if (action === "auto-milestone") runAutoToMilestone();
  if (action === "reset-game") resetGame();
}

async function copyText(text, button) {
  try {
    await navigator.clipboard.writeText(text);
    button.textContent = "已";
    setTimeout(() => {
      button.textContent = "链";
    }, 900);
  } catch {
    button.textContent = "选";
    setTimeout(() => {
      button.textContent = "链";
    }, 900);
  }
}

function render() {
  if (state.activeDemo === "commerce") renderCommerce();
  if (state.activeDemo === "ads") renderAds();
  if (state.activeDemo === "game") renderGame();
  if (state.activeDemo === "lab") renderLab();
  if (state.activeDemo === "germany") renderGermany();
  bindEvents();
}

tabButtons.forEach((button) => {
  button.addEventListener("click", () => {
    state.activeDemo = button.dataset.demo;
    render();
  });
});

render();
