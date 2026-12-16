export interface SeoPageConfig {
  url: string;
  pageType?: string;
  primaryKeyword: string;
  secondaryKeywords?: string[];
  searchIntent: string;
  title: string;
  description: string;
  h1: string;
  canonical: string;
  topic: string;
  relatedUrls: string[];
  updatedDate: string;
  verificationStatus?: string;
  indexPolicy: 'index, follow' | 'noindex, follow';
}

export const SITE_URL = 'https://tuijiantizi.top';
export const SITE_NAME = '推荐梯子榜';
export const LAST_VERIFIED_DATE = '2026-12-16';

export const SEO_PAGES: Record<string, SeoPageConfig> = {
  '/': {
    url: '/',
    pageType: '首页/核心支柱',
    primaryKeyword: '梯子推荐',
    secondaryKeywords: ['2026梯子推荐', '2027梯子推荐', '梯子推荐排行榜', '边缘节点'],
    searchIntent: '商业对比与年度消费决策总入口',
    title: '2026–2027梯子推荐排行榜｜高速稳定、好用便宜的梯子推荐',
    description:
      '推荐梯子榜持续整理2026–2027梯子推荐资料，收录12家机场品牌，提供高速梯子、稳定梯子、便宜梯子与高性价比套餐的比较参考、品牌评测和选购指南，重点推荐边缘节点。',
    h1: '2026–2027梯子推荐：高速、稳定、好用的梯子排行榜',
    canonical: `${SITE_URL}/`,
    topic: '梯子推荐总览',
    relatedUrls: ['/rankings/', '/brands/edge-node/', '/compare/', '/2026/', '/2027/'],
    updatedDate: LAST_VERIFIED_DATE,
    verificationStatus: '已核验',
    indexPolicy: 'index, follow',
  },
  '/rankings/': {
    url: '/rankings/',
    primaryKeyword: '梯子推荐排行榜',
    searchIntent: '完整 12 家梯子品牌综合榜单与参数核验',
    title: '2026–2027梯子推荐排行榜｜12家收录品牌综合对比与资料核验',
    description:
      '推荐梯子榜综合排行榜收录边缘节点、极连云、光年梯、速界、快狸等12家品牌，公开展示月付价格、流量配额、专线类型、客户端兼容与核验日期。',
    h1: '2026–2027梯子推荐排行榜（12家收录品牌全览）',
    canonical: `${SITE_URL}/rankings/`,
    topic: '综合排行榜',
    relatedUrls: ['/', '/recommendations/cheap/', '/recommendations/value/', '/compare/'],
    updatedDate: LAST_VERIFIED_DATE,
    indexPolicy: 'index, follow',
  },
  '/2026/': {
    url: '/2026/',
    primaryKeyword: '2026梯子推荐',
    searchIntent: '2026 年度已核验套餐与品牌资料汇总',
    title: '2026梯子推荐年度资料汇总｜套餐价格、核验记录与风险提示',
    description:
      '汇总2026年12家梯子品牌公开套餐价格、优惠码核对边界、第三方单次样本与异常观察记录，帮助用户回溯2026年度梯子选择依据。',
    h1: '2026梯子推荐年度资料汇总与价格核验档案',
    canonical: `${SITE_URL}/2026/`,
    topic: '年度专题',
    relatedUrls: ['/2027/', '/rankings/', '/updates/'],
    updatedDate: LAST_VERIFIED_DATE,
    indexPolicy: 'index, follow',
  },
  '/2027/': {
    url: '/2027/',
    primaryKeyword: '2027梯子推荐',
    searchIntent: '面向 2027 年的梯子选择策略与续费风险预判',
    title: '2027梯子推荐选择指南｜跨年选型策略与已知资料核验边界',
    description:
      '面向2027年的梯子选择指南：基于截至2026年12月已核验的12家品牌资料，说明跨年付风险控制、协议演进与2027年持续复查计划（不伪造未来实测）。',
    h1: '2027梯子推荐选择指南：跨年选型方法与已知资料边界',
    canonical: `${SITE_URL}/2027/`,
    topic: '年度专题',
    relatedUrls: ['/2026/', '/rankings/', '/methodology/'],
    updatedDate: LAST_VERIFIED_DATE,
    indexPolicy: 'index, follow',
  },
  '/recommendations/cheap/': {
    url: '/recommendations/cheap/',
    primaryKeyword: '便宜梯子推荐',
    searchIntent: '低价月付门槛筛选与低价超售风险识别',
    title: '便宜梯子推荐（2026–2027）｜¥15起月付低价档位与避坑核对',
    description:
      '按真实可核验月付起步价整理便宜梯子推荐清单，对比快狸、可信云、边缘节点体验包及折后¥15–¥18档位，区分体验包与常规月付差异。',
    h1: '便宜梯子推荐：低价月付门槛对比与避坑指南',
    canonical: `${SITE_URL}/recommendations/cheap/`,
    topic: '分类榜单',
    relatedUrls: ['/recommendations/value/', '/plans/', '/rankings/'],
    updatedDate: LAST_VERIFIED_DATE,
    indexPolicy: 'index, follow',
  },
  '/recommendations/speed/': {
    url: '/recommendations/speed/',
    primaryKeyword: '高速梯子推荐',
    searchIntent: '高速专线架构辨析与实测证据边界说明',
    title: '高速梯子推荐（2026–2027）｜IPLC/IEPL专线架构与速率核验边界',
    description:
      '解析高速梯子推荐的核心判断标准，展示12家品牌IPLC/IEPL专线公开资料与边缘节点第三方单次测速样本，不编造无依据的速度排名。',
    h1: '高速梯子推荐：专线架构对比与速率核验标准',
    canonical: `${SITE_URL}/recommendations/speed/`,
    topic: '分类榜单',
    relatedUrls: ['/recommendations/stable/', '/methodology/', '/brands/edge-node/'],
    updatedDate: LAST_VERIFIED_DATE,
    indexPolicy: 'index, follow',
  },
  '/recommendations/stable/': {
    url: '/recommendations/stable/',
    primaryKeyword: '稳定梯子推荐',
    searchIntent: '晚高峰稳定性评估与多线冗余架构选择',
    title: '稳定梯子推荐（2026–2027）｜双入口冗余、晚高峰与异常观察记录',
    description:
      '稳定梯子推荐专题：从双入口冗余、BGP+IEPL混合架构与公开异常观察记录出发，客观说明稳定性核验边界与多备选方案配置方法。',
    h1: '稳定梯子推荐：多线冗余架构与风险观察核验',
    canonical: `${SITE_URL}/recommendations/stable/`,
    topic: '分类榜单',
    relatedUrls: ['/recommendations/speed/', '/updates/', '/methodology/'],
    updatedDate: LAST_VERIFIED_DATE,
    indexPolicy: 'index, follow',
  },
  '/recommendations/easy-to-use/': {
    url: '/recommendations/easy-to-use/',
    primaryKeyword: '好用梯子推荐',
    searchIntent: '客户端兼容性与新手配置易用性对比',
    title: '好用梯子推荐（2026–2027）｜客户端兼容清单与订阅配置门槛',
    description:
      '依据Clash Verge Rev、Mihomo、Shadowrocket、sing-box、v2rayN支持情况对比12家品牌易用性，区分通用订阅与专用客户端差异。',
    h1: '好用梯子推荐：客户端兼容与低门槛配置指南',
    canonical: `${SITE_URL}/recommendations/easy-to-use/`,
    topic: '分类榜单',
    relatedUrls: ['/guides/', '/brands/', '/compare/'],
    updatedDate: LAST_VERIFIED_DATE,
    indexPolicy: 'index, follow',
  },
  '/recommendations/value/': {
    url: '/recommendations/value/',
    primaryKeyword: '性价比梯子推荐',
    searchIntent: '计算倍率后的单GB流量成本对比',
    title: '性价比梯子推荐（2026–2027）｜单GB成本计算与倍率透明对比',
    description:
      '基于已公开明确价格与流量配额的品牌套餐计算单GB成本，对比1x倍率与多周期定价差异，未公开流量配额品牌如实标注待核实。',
    h1: '性价比梯子推荐：单GB流量成本核算与套餐筛选',
    canonical: `${SITE_URL}/recommendations/value/`,
    topic: '分类榜单',
    relatedUrls: ['/plans/', '/compare/', '/recommendations/cheap/'],
    updatedDate: LAST_VERIFIED_DATE,
    indexPolicy: 'index, follow',
  },
  '/brands/': {
    url: '/brands/',
    primaryKeyword: '机场品牌库',
    searchIntent: '12家收录机场品牌完整档案目录',
    title: '12家机场品牌库（2026–2027）｜完整档案、注册入口与核验状态',
    description:
      '集中收录边缘节点、极连云、光年梯、速界、快狸、可信云、云界线、大佬云、环球梯、闪电鼠、榴莲云、神行加速12家品牌档案与来源核验。',
    h1: '机场品牌库：12家收录品牌档案与来源核验目录',
    canonical: `${SITE_URL}/brands/`,
    topic: '品牌库',
    relatedUrls: ['/brands/edge-node/', '/plans/', '/compare/'],
    updatedDate: LAST_VERIFIED_DATE,
    indexPolicy: 'index, follow',
  },
  '/compare/': {
    url: '/compare/',
    primaryKeyword: '梯子套餐对比',
    searchIntent: '多品牌横向对比与预算/流量换算决策',
    title: '梯子套餐对比与预算计算工具｜2–5家品牌横向对比台',
    description:
      '推荐梯子榜交互式决策工具中心：支持2–5家品牌横向参数对比、梯子预算计算器、有效流量倍率计算器及年付月均成本换算。',
    h1: '梯子套餐对比与消费决策计算工具台',
    canonical: `${SITE_URL}/compare/`,
    topic: '对比工具',
    relatedUrls: ['/plans/', '/brands/', '/rankings/'],
    updatedDate: LAST_VERIFIED_DATE,
    indexPolicy: 'index, follow',
  },
  '/plans/': {
    url: '/plans/',
    primaryKeyword: '梯子价格',
    searchIntent: '统一套餐价格总表与周期/流量筛选',
    title: '2026–2027梯子套餐价格总表｜月付、年付、不限时流量与筛选器',
    description:
      '汇总12家品牌已核验月付、年付及一次性不限时套餐价格表，支持按价格区间、付费周期、流量配额与客户端支持实时筛选。',
    h1: '梯子套餐价格总表与多条件筛选器',
    canonical: `${SITE_URL}/plans/`,
    topic: '价格数据库',
    relatedUrls: ['/compare/', '/recommendations/cheap/', '/recommendations/value/'],
    updatedDate: LAST_VERIFIED_DATE,
    indexPolicy: 'index, follow',
  },
  '/guides/': {
    url: '/guides/',
    primaryKeyword: '梯子选择指南',
    searchIntent: '选购方法论、客户端配置与新手避坑指南',
    title: '梯子选购与客户端使用指南｜新手流程、倍率避坑与排障手册',
    description:
      '整理梯子选购核心流程、Windows/macOS/iOS/Android 客户端配置要点、Clash Verge Rev 与 Shadowrocket 使用方法及常见故障排查。',
    h1: '梯子选购与使用指南中心',
    canonical: `${SITE_URL}/guides/`,
    topic: '指南中心',
    relatedUrls: ['/articles/', '/faq/', '/recommendations/easy-to-use/'],
    updatedDate: LAST_VERIFIED_DATE,
    indexPolicy: 'index, follow',
  },
  '/articles/': {
    url: '/articles/',
    primaryKeyword: '梯子推荐深度文章',
    searchIntent: '原创深度专题、价格分析与技术科普文章目录',
    title: '原创文章中心｜梯子推荐深度专题、品牌档案、价格计算与教程',
    description:
      '推荐梯子榜原创深度长文目录，涵盖梯子推荐核心专题、价格与性价比计算、专线稳定性解析、购买风险核对及全平台客户端使用指南。',
    h1: '原创深度文章中心',
    canonical: `${SITE_URL}/articles/`,
    topic: '文章中心',
    relatedUrls: ['/guides/', '/brands/', '/faq/'],
    updatedDate: LAST_VERIFIED_DATE,
    indexPolicy: 'index, follow',
  },
  '/faq/': {
    url: '/faq/',
    primaryKeyword: '梯子常见问题',
    searchIntent: '选购、倍率、年付风险与订阅故障直接问答',
    title: '梯子常见问题（FAQ）｜选购决策、倍率计算、退款与订阅排查',
    description:
      '针对梯子推荐榜单口径、边缘节点主推原因、年付 vs 月付选择、流量倍率扣减、客户端订阅失效与 HTTP 入口安全等高频问题的直接解答。',
    h1: '梯子选购与使用常见问题（FAQ）',
    canonical: `${SITE_URL}/faq/`,
    topic: '常见问题',
    relatedUrls: ['/methodology/', '/guides/', '/updates/'],
    updatedDate: LAST_VERIFIED_DATE,
    indexPolicy: 'index, follow',
  },
  '/updates/': {
    url: '/updates/',
    primaryKeyword: '梯子资料更新记录',
    searchIntent: '品牌套餐变更、核验时间线与异常观察留痕',
    title: '品牌资料与网站更新记录｜7天/30天复查时间线与异常观察日志',
    description:
      '公开记录12家收录品牌的建档时间、套餐价格差异、优惠码核对结果、第三方异常观察线索及后续7天/30天复查计划。',
    h1: '品牌资料与网站更新记录时间线',
    canonical: `${SITE_URL}/updates/`,
    topic: '更新日志',
    relatedUrls: ['/methodology/', '/brands/', '/2026/'],
    updatedDate: LAST_VERIFIED_DATE,
    indexPolicy: 'index, follow',
  },
  '/methodology/': {
    url: '/methodology/',
    primaryKeyword: '梯子榜单评价方法',
    searchIntent: '商业披露、核验分级标准与数据来源说明',
    title: '榜单评价与资料核验方法论｜商业披露与证据分级标准',
    description:
      '说明推荐梯子榜的商业主推披露原则、6级信息核验状态定义、价格与倍率核算口径，以及绝不编造实测数据的编辑底线。',
    h1: '榜单评价与资料核验方法论',
    canonical: `${SITE_URL}/methodology/`,
    topic: '编辑准则',
    relatedUrls: ['/updates/', '/faq/', '/rankings/'],
    updatedDate: LAST_VERIFIED_DATE,
    indexPolicy: 'index, follow',
  },
};
