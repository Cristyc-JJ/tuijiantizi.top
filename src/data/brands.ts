export type VerificationStatus =
  | '官方已确认'
  | '第三方公开资料'
  | '历史资料'
  | '存在冲突'
  | '待核实'
  | '官方未公开';

export interface BrandSourceRef {
  fact: string;
  sourceUrl: string;
  sourceName: string;
  verifiedDate: string;
  status: VerificationStatus;
}

export interface Brand {
  rank: number;
  slug: string;
  name: string;
  englishName: string;
  isFeatured: boolean;
  featuredLabel?: string;
  logoPath: string;
  logoNature: string;
  summary: string;
  positioning: string;
  operatingSince: string;
  officialInfoEntry: string;
  registerUrl: string;
  registerUrlProtocolNote?: string;
  monthlyPriceDisplay: string;
  monthlyPriceNumeric: number | null;
  discountedMonthlyNumeric: number | null;
  annualPriceDisplay: string;
  trafficRangeDisplay: string;
  trafficResetCycle: string;
  multiplierDisplay: string;
  speedLimitPolicy: string;
  routeType: string;
  nodeCountDisplay: string;
  nodeRegions: string;
  protocols: string[];
  universalSubSupport: {
    status: VerificationStatus;
    clients: string[];
    note: string;
  };
  dedicatedClientSupport: {
    status: VerificationStatus;
    note: string;
  };
  deviceConcurrency: string;
  paymentMethods: string;
  promoCode: string;
  promoNote: string;
  trialPolicy: string;
  refundPolicy: string;
  suitableScenarios: string[];
  knownLimitations: string[];
  firstIndexedDate: string;
  lastVerifiedDate: string;
  nextReviewDate: string;
  overallStatus: VerificationStatus;
  sources: BrandSourceRef[];
}

export const BRANDS: Brand[] = [
  {
    rank: 1,
    slug: 'edge-node',
    name: '边缘节点',
    englishName: 'EdgeNova',
    isFeatured: true,
    featuredLabel: '唯一重点商业推荐',
    logoPath: '/logos/brands/edge-node.webp',
    logoNature: '官方品牌 Logo（用户授权自有站点提供）',
    summary:
      '定位全线 IPLC 专线架构，覆盖月付、限时年付及一次性不限时流量包，第三方资料标注全节点 1x 倍率且支持不限设备并发；同时存在不同参考渠道对通用订阅与近期可用性的差异记录，建议优先通过月付短周期实测确认。',
    positioning: '全线 IPLC 专线 · 周期与不限时双轨方案（本站唯一重点主推）',
    operatingSince: '待官方核验（第三方历史记录可追溯至 2026 年前）',
    officialInfoEntry: 'https://cristyc.edgenovaaff.cc/#/register?code=WWiIvxL9',
    registerUrl: 'https://cristyc.edgenovaaff.cc/#/register?code=WWiIvxL9',
    monthlyPriceDisplay: '¥22/月起（体验包 ¥15/月）',
    monthlyPriceNumeric: 22,
    discountedMonthlyNumeric: 17.6,
    annualPriceDisplay: '¥98/年（每月 45GB）',
    trafficRangeDisplay: '45GB–1TB/月（含 100G / 450G 不限时包）',
    trafficResetCycle: '周期套餐按月刷新（年付为每月 45GB，非全年总量）；不限时包不按月重置',
    multiplierDisplay: '1x（套餐说明标全节点 ×1 倍率，实际扣量待复查）',
    speedLimitPolicy: '套餐标称最高 2.5Gbps，实际速率受本地宽带与时段影响',
    routeType: '全线 IPLC 专线（第三方未独立完成全链路入口至出口验证）',
    nodeCountDisplay: '60+ 至 200+（不同资料口径存在差异）',
    nodeRegions: '香港、日本、新加坡、美国、台湾等（具体地区列表以官网订阅为准）',
    protocols: ['V2Ray', 'Trojan', 'Shadowsocks'],
    universalSubSupport: {
      status: '存在冲突',
      clients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN'],
      note: 'jichangssr.vip 标注支持通用客户端，但 VPSKnow 2026-10-25 实测仅使用专用客户端且未确认通用订阅，下单前请先核实。',
    },
    dedicatedClientSupport: {
      status: '第三方公开资料',
      note: 'VPSKnow 2026-10-25 实测记录使用其专用客户端连接美国 01 节点。',
    },
    deviceConcurrency: '第三方资料标注不限同时在线设备数（待官方复核）',
    paymentMethods: '常见在线支付渠道（以官网结算页实时显示为准）',
    promoCode: 'xk808（新客 8 折）/ DR888（续费 8 折，待结账复核）',
    promoNote: '体验月付 ¥15 小包明确不参与其他优惠；限时年付曾有 ¥89 与 ¥98 不同时期记录。',
    trialPolicy: '无明确免费试用记录，最低门槛为 ¥15/月体验包',
    refundPolicy: '官方未公开明确退款条款（建议先月付验证）',
    suitableScenarios: [
      '愿意先用短周期月付验证本地晚高峰与客户端兼容的用户',
      '同时需要周期月付与一次性不限时备用流量的用户',
      '关注 1x 倍率说明且希望多设备并发的个人用户',
    ],
    knownLimitations: [
      'VPSKnow 于 2026-12-15 记录到公开渠道频发全失效单源反馈（未独立核实，不判定跑路）',
      '2026-10-25 下午单次样本中 AS401243 存在机房/住宅属性分歧且浏览器 DNS/WebRTC 曾显露中国本地网络迹象',
      '不同第三方资料对节点数量（约 60 个 vs 200+）与通用订阅支持存在冲突，需以官网后台为准',
    ],
    firstIndexedDate: '2026-12-16',
    lastVerifiedDate: '2026-12-16',
    nextReviewDate: '2026-12-23',
    overallStatus: '存在冲突',
    sources: [
      {
        fact: '套餐截图与 2026-10-25 下午美国样本实测、2026-12-15 异常观察记录',
        sourceUrl: 'https://vpsknow.com/reviews/airports/edgenova-airport-review/',
        sourceName: 'VPSKnow 边缘节点测评',
        verifiedDate: '2026-12-15',
        status: '第三方公开资料',
      },
      {
        fact: '200+ 节点、1x 倍率、通用客户端与 ¥22/月、¥98/年资料',
        sourceUrl: 'https://jichangssr.vip/airports/bianyuan-jiedian/',
        sourceName: '机场SSR 品牌档案',
        verifiedDate: '2026-12-05',
        status: '第三方公开资料',
      },
      {
        fact: '月付 ¥22 起与限时年付 ¥89/年索引记录',
        sourceUrl: 'https://fanqiangjichang.cc/brands/',
        sourceName: '墙外机场品牌目录',
        verifiedDate: '2026-12-05',
        status: '第三方公开资料',
      },
    ],
  },
  {
    rank: 2,
    slug: 'jilianyun',
    name: '极连云',
    englishName: 'JilianCloud',
    isFeatured: false,
    logoPath: '/logos/brands/jilianyun.webp',
    logoNature: '官方品牌 Logo（用户授权自有站点提供）',
    summary:
      '多站 BGP 中转结合全 IPLC 专线架构，覆盖 100GB 至 1TB 阶梯月付、¥96/年体验年付及 ¥399 一次性 600GB 不限时包，第三方资料标注全节点 1x 倍率与不限设备数。',
    positioning: '多站 BGP 中转 + 全 IPLC 专线 · 周期与不限时全梯度方案',
    operatingSince: '待官方核验',
    officialInfoEntry: 'https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5',
    registerUrl: 'https://vipmjj01.jlyvipaff.com/#/?code=Uc4Y2yl5',
    monthlyPriceDisplay: '¥18/月起',
    monthlyPriceNumeric: 18,
    discountedMonthlyNumeric: null,
    annualPriceDisplay: '¥96/年（60GB/月）至 ¥1171.2/年',
    trafficRangeDisplay: '60GB–1TB/月（含 600GB 一次性不限时）',
    trafficResetCycle: '周期套餐按月重置；600GB 一次性包用完为止',
    multiplierDisplay: '1x（第三方资料标注）',
    speedLimitPolicy: '标称最高 2.5Gbps，晚高峰不限速（第三方资料）',
    routeType: '全 IPLC 专线 + 多站 BGP 中转',
    nodeCountDisplay: '150+（第三方资料）',
    nodeRegions: '香港、日本、新加坡、美国等主流地区（完整清单以官网为准）',
    protocols: ['Shadowsocks', 'Trojan', 'V2Ray'],
    universalSubSupport: {
      status: '第三方公开资料',
      clients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN'],
      note: '第三方资料标注支持通用订阅客户端。',
    },
    dedicatedClientSupport: {
      status: '待核实',
      note: '暂无独立专用客户端实测记录。',
    },
    deviceConcurrency: '不限同时在线设备数（第三方资料）',
    paymentMethods: '在线支付（以官网结算页为准）',
    promoCode: 'JLY888',
    promoNote: '参考优惠码 JLY888，支持 1/2/3 年付阶梯折扣，具体折扣率以官网结算页为准。',
    trialPolicy: '暂无公开免费试用记录',
    refundPolicy: '明确标注不接受退款服务（第三方资料提示福建、新疆地区下单前需谨慎评估）',
    suitableScenarios: [
      '需要 100GB–1TB 大流量阶梯档位的中重度用户',
      '需要 600GB 一次性不限时备用包的跨设备用户',
    ],
    knownLimitations: [
      '明确不支持退款，首次购买应先选月付测试本地网络兼容',
      '部分地区（如福建、新疆）网络环境需提前评估可用性',
    ],
    firstIndexedDate: '2026-12-16',
    lastVerifiedDate: '2026-12-05',
    nextReviewDate: '2027-01-05',
    overallStatus: '第三方公开资料',
    sources: [
      {
        fact: '套餐档位、1x 倍率、150+ 节点与不退款说明',
        sourceUrl: 'https://jichangssr.vip/airports/jilianyun/',
        sourceName: '机场SSR 极连云档案',
        verifiedDate: '2026-12-05',
        status: '第三方公开资料',
      },
    ],
  },
  {
    rank: 3,
    slug: 'guangnianti',
    name: '光年梯',
    englishName: 'Lightyear',
    isFeatured: false,
    logoPath: '/logos/brands/guangnianti.webp',
    logoNature: '官方品牌 Logo（用户授权自有站点提供）',
    summary:
      '主打全程 IPLC 物理专线与 VLESS、Trojan、Hysteria 2 等现代协议支持，提供 ¥18/月起（110GB）、¥89/年限时年付及独享私人专线选项。',
    positioning: '全程 IPLC 物理专线 · 支持 Hysteria 2 与独享专线',
    operatingSince: '待官方核验',
    officialInfoEntry: 'https://gnt001.gntvipaff.cc/#/?code=MGibKzrz',
    registerUrl: 'https://gnt001.gntvipaff.cc/#/?code=MGibKzrz',
    monthlyPriceDisplay: '¥18/月起',
    monthlyPriceNumeric: 18,
    discountedMonthlyNumeric: 14.4,
    annualPriceDisplay: '¥89/年（50GB/月）至 ¥1248/年',
    trafficRangeDisplay: '50GB–900GB/月',
    trafficResetCycle: '按月刷新',
    multiplierDisplay: '1x（第三方资料标注）',
    speedLimitPolicy: '标称最高 2.5Gbps，晚高峰不限速（第三方资料）',
    routeType: '全程 IPLC 物理专线 + 独享私人专线选项',
    nodeCountDisplay: '120+（第三方资料）',
    nodeRegions: '全球主流地区节点（完整地区以官网为准）',
    protocols: ['VLESS', 'Trojan', 'Hysteria 2'],
    universalSubSupport: {
      status: '第三方公开资料',
      clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'sing-box', 'v2rayN'],
      note: '支持 VLESS 与 Hysteria 2 的现代内核客户端兼容更佳。',
    },
    dedicatedClientSupport: {
      status: '待核实',
      note: '未见独立专用客户端强制要求。',
    },
    deviceConcurrency: '不限设备数（第三方资料）',
    paymentMethods: '在线支付（以官网结算页为准）',
    promoCode: 'GNT80（8 折）',
    promoNote: '第三方资料标注优惠码 GNT80 可享 8 折，具体是否可叠加长周期折扣以结算页为准。',
    trialPolicy: '无免费试用记录',
    refundPolicy: '明确标注不提供退款服务（建议先月付体验）',
    suitableScenarios: [
      '需要使用 VLESS / Hysteria 2 协议的客户端用户',
      '预算约 ¥18/月、需要 110GB 1x 倍率流量的日常用户',
    ],
    knownLimitations: [
      '明确不提供退款，年付前务必月付验证',
      '部分旧客户端不支持 Hysteria 2，需使用 Mihomo / sing-box 内核',
    ],
    firstIndexedDate: '2026-12-16',
    lastVerifiedDate: '2026-12-05',
    nextReviewDate: '2027-01-05',
    overallStatus: '第三方公开资料',
    sources: [
      {
        fact: '套餐结构、VLESS/Hysteria2 协议与 GNT80 优惠信息',
        sourceUrl: 'https://jichangssr.vip/airports/guangnianti/',
        sourceName: '机场SSR 光年梯档案',
        verifiedDate: '2026-12-05',
        status: '第三方公开资料',
      },
    ],
  },
  {
    rank: 4,
    slug: 'sujie',
    name: '速界',
    englishName: 'SpeedWorld',
    isFeatured: false,
    logoPath: '/logos/brands/sujie.webp',
    logoNature: '官方品牌 Logo（用户授权自有站点提供）',
    summary:
      '采用 IEPL 企业级专线架构，面向跨服游戏、低丢包及大流量需求用户，提供 150GB 至 1200GB 四档完整月/季/半年/年付阶梯套餐。',
    positioning: 'IEPL 企业级专线 · 大流量阶梯与多端不限设备',
    operatingSince: '待官方核验',
    officialInfoEntry: 'https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY',
    registerUrl: 'https://wudaogang.speedworldaff.com/#/register?code=HOJbbjuY',
    monthlyPriceDisplay: '¥25/月起（活动曾有 ¥15 起步记录）',
    monthlyPriceNumeric: 25,
    discountedMonthlyNumeric: null,
    annualPriceDisplay: '¥255/年起（150GB/月）',
    trafficRangeDisplay: '150GB–1200GB/月',
    trafficResetCycle: '按月刷新（支持月/季/半年/年付）',
    multiplierDisplay: '以官网实时节点标注为准（官方未在公开摘要统一标明 1x）',
    speedLimitPolicy: '未公开具体单用户限速阈值',
    routeType: 'IEPL 企业级专线',
    nodeCountDisplay: '160+（第三方资料）',
    nodeRegions: '主流亚太与欧美节点',
    protocols: ['V2Ray', 'Trojan'],
    universalSubSupport: {
      status: '第三方公开资料',
      clients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN'],
      note: '支持 Win/Mac/PS/Xbox 等多端环境配合通用客户端或网关代理。',
    },
    dedicatedClientSupport: {
      status: '待核实',
      note: '主机端通常需借助路由器或本地代理转发。',
    },
    deviceConcurrency: '不限设备数（第三方资料）',
    paymentMethods: '在线支付（以官网结算页为准）',
    promoCode: 'sujie888',
    promoNote: '具体折扣比例以官网结算页实时生效为准。',
    trialPolicy: '暂无公开免费试用记录',
    refundPolicy: '官方未公开（建议先月付测试）',
    suitableScenarios: [
      '需要 150GB–1200GB 较大月度配额的重度下载或 4K 视频用户',
      '需要季度/半年付灵活周期的用户',
    ],
    knownLimitations: [
      '节点倍率规则未在公开摘要中统一标明，需入后台查看具体节点倍率',
      '起付门槛（¥25/月）高于部分入门型小包品牌',
    ],
    firstIndexedDate: '2026-12-16',
    lastVerifiedDate: '2026-12-05',
    nextReviewDate: '2027-01-05',
    overallStatus: '第三方公开资料',
    sources: [
      {
        fact: '极速版/超速版/光速版/跃迁版四档月季半年年价格与 160+ 节点记录',
        sourceUrl: 'https://jichangssr.vip/airports/sujie/',
        sourceName: '机场SSR 速界档案',
        verifiedDate: '2026-12-05',
        status: '第三方公开资料',
      },
    ],
  },
  {
    rank: 5,
    slug: 'kuaili',
    name: '快狸',
    englishName: 'KuaiLi',
    isFeatured: false,
    logoPath: '/logos/brands/kuaili.webp',
    logoNature: '官方品牌 Logo（用户授权自有站点提供）',
    summary:
      '主打低门槛入门与一键订阅体验，采用 BGP 三网优化中转搭配专线备份，提供 ¥15/月（50GB）至 ¥95/月（500GB）四档月付选择。',
    positioning: 'BGP 三网优化中转 + 专线备份 · ¥15 低门槛月付',
    operatingSince: '待官方核验',
    officialInfoEntry: 'https://yj2081.kuailiaff.com/#/register?code=531W9eSU',
    registerUrl: 'https://yj2081.kuailiaff.com/#/register?code=531W9eSU',
    monthlyPriceDisplay: '¥15/月起',
    monthlyPriceNumeric: 15,
    discountedMonthlyNumeric: null,
    annualPriceDisplay: '以官网实时上架为准',
    trafficRangeDisplay: '50GB–500GB/月',
    trafficResetCycle: '按月刷新',
    multiplierDisplay: '以官网实时节点标注为准',
    speedLimitPolicy: '未公开具体限速参数',
    routeType: 'BGP 三网优化中转 + 专线备份',
    nodeCountDisplay: '140+（第三方资料）',
    nodeRegions: '美/日/新等主流地区节点',
    protocols: ['V2Ray', 'Shadowsocks'],
    universalSubSupport: {
      status: '第三方公开资料',
      clients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN'],
      note: '第三方资料标注支持全平台通用客户端一键订阅。',
    },
    dedicatedClientSupport: {
      status: '待核实',
      note: '暂无独立专用客户端记录。',
    },
    deviceConcurrency: '不限同时在线设备数（第三方资料）',
    paymentMethods: '在线支付（以官网结算页为准）',
    promoCode: 'kl888',
    promoNote: '具体优惠幅度以官网结算页为准。',
    trialPolicy: '无免费试用记录，建议选 ¥15 月猩小包试水',
    refundPolicy: '官方未公开',
    suitableScenarios: [
      '预算控制在 15 元以内、首次尝试月付梯子的新手用户',
      '需要 50GB–250GB 轻量至中等流量的日常办公与浏览用户',
    ],
    knownLimitations: [
      '中转为主+专线备份架构在晚高峰极端拥塞下表现需实测观察',
      '年付及不限时包实时上架情况需登录官网确认',
    ],
    firstIndexedDate: '2026-12-16',
    lastVerifiedDate: '2026-12-05',
    nextReviewDate: '2027-01-05',
    overallStatus: '第三方公开资料',
    sources: [
      {
        fact: '¥15/50GB 起步档位、140+ 节点与 BGP 三网优化资料',
        sourceUrl: 'https://jichangssr.vip/airports/kuaili/',
        sourceName: '机场SSR 快狸档案',
        verifiedDate: '2026-12-05',
        status: '第三方公开资料',
      },
    ],
  },
  {
    rank: 6,
    slug: 'kexinyun',
    name: '可信云',
    englishName: 'Kosing Cloud',
    isFeatured: false,
    logoPath: '/logos/brands/kexinyun.webp',
    logoNature: '官方品牌 Logo（用户授权自有站点提供）',
    summary:
      '侧重隐私加密与现代协议（VLESS / Trojan），采用 IEPL 专线架构，提供 ¥15/月（60GB）、¥96/年小流量包以及最高 600GB/月档位。',
    positioning: 'IEPL 专线 · VLESS/Trojan 与低价小流量入门',
    operatingSince: '待官方核验',
    officialInfoEntry: 'https://shadow_vps.kosingaff.com/#/register?code=R2ekQaIx',
    registerUrl: 'https://shadow_vps.kosingaff.com/#/register?code=R2ekQaIx',
    monthlyPriceDisplay: '¥15/月起',
    monthlyPriceNumeric: 15,
    discountedMonthlyNumeric: 12,
    annualPriceDisplay: '¥96/年（60GB/月小流量包）',
    trafficRangeDisplay: '60GB–600GB/月',
    trafficResetCycle: '按月刷新',
    multiplierDisplay: '以官网实时节点标注为准',
    speedLimitPolicy: '未公开具体限速参数',
    routeType: 'IEPL 专线',
    nodeCountDisplay: '110+（第三方资料）',
    nodeRegions: '美/日/新等主流地区节点',
    protocols: ['VLESS', 'Trojan'],
    universalSubSupport: {
      status: '第三方公开资料',
      clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'v2rayN'],
      note: '支持主流支持 VLESS/Trojan 的通用客户端。',
    },
    dedicatedClientSupport: {
      status: '待核实',
      note: '暂无独立专用客户端记录。',
    },
    deviceConcurrency: '全平台支持（具体并发数以官网为准）',
    paymentMethods: '支持常规在线支付及匿名支付方式（第三方资料）',
    promoCode: 'kxy80（8 折）',
    promoNote: '下单前需核对 ¥15 小流量包是否适用 8 折优惠码。',
    trialPolicy: '暂无公开免费试用记录',
    refundPolicy: '官方未公开',
    suitableScenarios: [
      '偏好 VLESS / Trojan 现代协议且预算在 15–25 元的用户',
      '轻量日常查询与 AI 辅助访问用户',
    ],
    knownLimitations: [
      '设备并发上限与流量倍率规则未在公开摘要中明确，需以官网条款为准',
      '小流量包优惠码适用边界需在结账页确认',
    ],
    firstIndexedDate: '2026-12-16',
    lastVerifiedDate: '2026-12-05',
    nextReviewDate: '2027-01-05',
    overallStatus: '第三方公开资料',
    sources: [
      {
        fact: '¥15/60GB 至 ¥100/600GB 套餐与 VLESS/Trojan 资料',
        sourceUrl: 'https://jichangssr.vip/airports/kexinyun/',
        sourceName: '机场SSR 可信云档案',
        verifiedDate: '2026-12-05',
        status: '第三方公开资料',
      },
    ],
  },
  {
    rank: 7,
    slug: 'yunjiexian',
    name: '云界线',
    englishName: 'YunJieXian',
    isFeatured: false,
    logoPath: '/logos/brands/yunjiexian.webp',
    logoNature: '官方品牌 Logo（用户授权自有站点提供）',
    summary:
      '主打 IEPL 基础专线方案，原价 ¥22/月起，第三方资料显示配合 7 折优惠码 yjx888 后约 ¥15.4/月起，定位轻量主力或第二条备用专线。',
    positioning: 'IEPL 基础专线 · 折后 ¥15.4/月起轻量备用',
    operatingSince: '待官方核验',
    officialInfoEntry: 'https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT',
    registerUrl: 'https://youxia01.yunjiexianaff.com/#/?code=XSJTV7XT',
    monthlyPriceDisplay: '¥22/月（折后约 ¥15.4/月起）',
    monthlyPriceNumeric: 22,
    discountedMonthlyNumeric: 15.4,
    annualPriceDisplay: '以官网实时档位为准',
    trafficRangeDisplay: '以官网实时档位为准（待核实具体 GB 数）',
    trafficResetCycle: '按月刷新（待核实）',
    multiplierDisplay: '以官网为准',
    speedLimitPolicy: '未公开',
    routeType: 'IEPL 基础专线',
    nodeCountDisplay: '120+（第三方资料）',
    nodeRegions: '美/日/新等主流节点',
    protocols: ['Shadowsocks', 'Trojan'],
    universalSubSupport: {
      status: '第三方公开资料',
      clients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN'],
      note: '支持全平台通用客户端。',
    },
    dedicatedClientSupport: {
      status: '待核实',
      note: '暂无独立专用客户端记录。',
    },
    deviceConcurrency: '以官网为准',
    paymentMethods: '在线支付（以官网结算页为准）',
    promoCode: 'yjx888（7 折）',
    promoNote: '优惠码存在时效性，实际月流量配额需登录官网查看。',
    trialPolicy: '暂无公开免费试用记录',
    refundPolicy: '官方未公开',
    suitableScenarios: [
      '需要低成本 IEPL 备用线路以防止单机场波动的用户',
      '轻量日常网页与文档检索用户',
    ],
    knownLimitations: [
      '公开参考资料未披露各档位具体月流量 GB 数与倍率，无法直接计算单 GB 成本',
    ],
    firstIndexedDate: '2026-12-16',
    lastVerifiedDate: '2026-12-05',
    nextReviewDate: '2027-01-05',
    overallStatus: '待核实',
    sources: [
      {
        fact: '原价 ¥22/月、yjx888 7 折与 120+ 节点信息',
        sourceUrl: 'https://jichangssr.vip/airports/yunjiexian/',
        sourceName: '机场SSR 云界线档案',
        verifiedDate: '2026-12-05',
        status: '第三方公开资料',
      },
    ],
  },
  {
    rank: 8,
    slug: 'dalaoyun',
    name: '大佬云',
    englishName: 'Dalaoyun',
    isFeatured: false,
    logoPath: '/logos/brands/dalaoyun.webp',
    logoNature: '官方品牌 Logo（用户授权自有站点提供）',
    summary:
      '采用多线 IEPL 专线结合多地 BGP 节点，第三方资料标注 180+ 节点，原价 ¥23/月，配合 7 折优惠码 dly88 后约 ¥16.1/月起，支持家庭多终端在线。',
    positioning: '多线 IEPL + 多地 BGP · 180+ 节点与多终端共享',
    operatingSince: '待官方核验',
    officialInfoEntry: 'https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf',
    registerUrl: 'https://liu01.dalaoyunaff.com/#/?code=LqIwc3Nf',
    monthlyPriceDisplay: '¥23/月（折后约 ¥16.1/月起）',
    monthlyPriceNumeric: 23,
    discountedMonthlyNumeric: 16.1,
    annualPriceDisplay: '以官网实时档位为准',
    trafficRangeDisplay: '以官网实时档位为准（待核实具体 GB 数）',
    trafficResetCycle: '按月刷新（待核实）',
    multiplierDisplay: '以官网为准',
    speedLimitPolicy: '未公开',
    routeType: '多线 IEPL 专线 + 多地 BGP 节点',
    nodeCountDisplay: '180+（第三方资料）',
    nodeRegions: '全球 180+ 节点（完整地区以官网为准）',
    protocols: ['Shadowsocks', 'Trojan'],
    universalSubSupport: {
      status: '第三方公开资料',
      clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'v2rayN'],
      note: '支持主流通用订阅客户端。',
    },
    dedicatedClientSupport: {
      status: '待核实',
      note: '暂无独立专用客户端记录。',
    },
    deviceConcurrency: '支持多终端同时在线（具体上限以官网为准）',
    paymentMethods: '在线支付（以官网结算页为准）',
    promoCode: 'dly88（7 折）',
    promoNote: '优惠码存在时效性，结账前请核对实时折扣与各档流量。',
    trialPolicy: '暂无公开免费试用记录',
    refundPolicy: '官方未公开',
    suitableScenarios: [
      '需要较多节点覆盖与多设备同时在线的家庭或个人多端用户',
    ],
    knownLimitations: [
      '各档位具体流量配额与倍率未在公开摘要中列明，下单前需在官网面板核实',
    ],
    firstIndexedDate: '2026-12-16',
    lastVerifiedDate: '2026-12-05',
    nextReviewDate: '2027-01-05',
    overallStatus: '待核实',
    sources: [
      {
        fact: '原价 ¥23/月、dly88 7 折与 180+ 节点参考资料',
        sourceUrl: 'https://jichangssr.vip/airports/dalaoyun/',
        sourceName: '机场SSR 大佬云档案',
        verifiedDate: '2026-12-05',
        status: '第三方公开资料',
      },
    ],
  },
  {
    rank: 9,
    slug: 'huanqiuti',
    name: '环球梯',
    englishName: 'Huanqiuti',
    isFeatured: false,
    logoPath: '/logos/brands/huanqiuti.webp',
    logoNature: '官方品牌 Logo（用户授权自有站点提供）',
    summary:
      '采用 BGP 中转搭配 IEPL 专线，配置简单、全平台兼容，原价 ¥22/月起，使用参考优惠码 HQ66 后约 ¥15.4/月起。',
    positioning: 'BGP 中转 + IEPL 专线 · 轻办公入门定位',
    operatingSince: '待官方核验',
    officialInfoEntry: 'https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF',
    registerUrl: 'https://123pps01.huanqiutiaff.com/#/?code=1T3PsUTF',
    monthlyPriceDisplay: '¥22/月（折后约 ¥15.4/月起）',
    monthlyPriceNumeric: 22,
    discountedMonthlyNumeric: 15.4,
    annualPriceDisplay: '以官网实时档位为准',
    trafficRangeDisplay: '以官网实时档位为准（待核实具体 GB 数）',
    trafficResetCycle: '按月刷新（待核实）',
    multiplierDisplay: '以官网为准',
    speedLimitPolicy: '未公开',
    routeType: 'BGP 中转 + IEPL 专线',
    nodeCountDisplay: '100+（第三方资料）',
    nodeRegions: '主流热门地区（冷门小众国家覆盖较少）',
    protocols: ['Shadowsocks', 'Trojan'],
    universalSubSupport: {
      status: '第三方公开资料',
      clients: ['Clash Verge Rev', 'Mihomo', 'Shadowrocket', 'v2rayN'],
      note: '支持全平台主流客户端。',
    },
    dedicatedClientSupport: {
      status: '待核实',
      note: '暂无独立专用客户端记录。',
    },
    deviceConcurrency: '全平台客户端支持（具体上限以官网为准）',
    paymentMethods: '在线支付（以官网结算页为准）',
    promoCode: 'HQ66（7 折）',
    promoNote: '部分活动页标注小写 hq66，结算时请以官网实际生效为准。',
    trialPolicy: '暂无公开免费试用记录',
    refundPolicy: '官方未公开',
    suitableScenarios: [
      '以轻办公、网页查阅和基础 AI 查询为主的新手用户',
    ],
    knownLimitations: [
      '冷门国家地区覆盖有限，且具体月流量与倍率需入官网面板核对',
    ],
    firstIndexedDate: '2026-12-16',
    lastVerifiedDate: '2026-12-05',
    nextReviewDate: '2027-01-05',
    overallStatus: '待核实',
    sources: [
      {
        fact: '原价 ¥22/月、HQ66 7 折与 100+ 节点资料',
        sourceUrl: 'https://jichangssr.vip/airports/huanqiuti/',
        sourceName: '机场SSR 环球梯档案',
        verifiedDate: '2026-12-05',
        status: '第三方公开资料',
      },
    ],
  },
  {
    rank: 10,
    slug: 'shandianshu',
    name: '闪电鼠',
    englishName: 'Shandianshu',
    isFeatured: false,
    logoPath: '/logos/brands/shandianshu.webp',
    logoNature: '官方品牌 Logo（用户授权自有站点提供）',
    summary:
      '采用 IEPL 双入口冗余架构以降低单点故障风险，第三方资料标注 110+ 节点，原价 ¥22/月，配合 7 折优惠码 sd88 后约 ¥15.4/月起。',
    positioning: 'IEPL 双入口冗余专线 · 侧重稳定性设计',
    operatingSince: '待官方核验',
    officialInfoEntry: 'https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9',
    registerUrl: 'https://eothvip01.shandianshuaff.com/#/?code=EfJpujr9',
    monthlyPriceDisplay: '¥22/月（折后约 ¥15.4/月起）',
    monthlyPriceNumeric: 22,
    discountedMonthlyNumeric: 15.4,
    annualPriceDisplay: '以官网实时档位为准',
    trafficRangeDisplay: '以官网实时档位为准（待核实具体 GB 数）',
    trafficResetCycle: '按月刷新（待核实）',
    multiplierDisplay: '以官网为准',
    speedLimitPolicy: '未公开',
    routeType: 'IEPL 双入口专线冗余',
    nodeCountDisplay: '110+（第三方资料）',
    nodeRegions: '主流热门地区',
    protocols: ['Shadowsocks', 'Trojan'],
    universalSubSupport: {
      status: '第三方公开资料',
      clients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN'],
      note: '支持全平台主流客户端。',
    },
    dedicatedClientSupport: {
      status: '待核实',
      note: '暂无独立专用客户端记录。',
    },
    deviceConcurrency: '全平台客户端支持（具体上限以官网为准）',
    paymentMethods: '在线支付（以官网结算页为准）',
    promoCode: 'sd88（7 折）',
    promoNote: '具体适用套餐与有效期限以官网结算页为准。',
    trialPolicy: '暂无公开免费试用记录',
    refundPolicy: '官方未公开',
    suitableScenarios: [
      '注重双入口冗余架构、以日常办公与视频为主的月付用户',
    ],
    knownLimitations: [
      '具体各档位月流量与倍率规则未在公开摘要中列明',
    ],
    firstIndexedDate: '2026-12-16',
    lastVerifiedDate: '2026-12-05',
    nextReviewDate: '2027-01-05',
    overallStatus: '待核实',
    sources: [
      {
        fact: 'IEPL 双入口架构、原价 ¥22/月、sd88 7 折资料',
        sourceUrl: 'https://jichangssr.vip/airports/shandianshu/',
        sourceName: '机场SSR 闪电鼠档案',
        verifiedDate: '2026-12-05',
        status: '第三方公开资料',
      },
    ],
  },
  {
    rank: 11,
    slug: 'liulianyun',
    name: '榴莲云',
    englishName: 'Liulianyun',
    isFeatured: false,
    logoPath: '/logos/brands/liulianyun.webp',
    logoNature: '官方品牌 Logo（用户授权自有站点提供）',
    summary:
      '采用 IPLC/IEPL 组合专线，节点地区分布均衡，原价 ¥24/月起，使用优惠码 ll88 后约 ¥16.8/月起；需特别注意其指定注册入口当前为 HTTP 协议。',
    positioning: 'IPLC/IEPL 组合专线 · 需注意 HTTP 入口安全核验',
    operatingSince: '待官方核验',
    officialInfoEntry: 'http://853vip01.liulianyunaff.com/#/?code=cFwn3C3v',
    registerUrl: 'http://853vip01.liulianyunaff.com/#/?code=cFwn3C3v',
    registerUrlProtocolNote: '该指定入口当前为 HTTP 协议（未自动升级为 HTTPS），上线及访问前需核验安全跳转状态，切勿复用其他站点重要密码。',
    monthlyPriceDisplay: '¥24/月（折后约 ¥16.8/月起）',
    monthlyPriceNumeric: 24,
    discountedMonthlyNumeric: 16.8,
    annualPriceDisplay: '以官网实时档位为准',
    trafficRangeDisplay: '以官网实时档位为准（待核实具体 GB 数）',
    trafficResetCycle: '按月刷新（待核实）',
    multiplierDisplay: '以官网为准',
    speedLimitPolicy: '未公开',
    routeType: 'IPLC / IEPL 组合专线',
    nodeCountDisplay: '120+（第三方资料）',
    nodeRegions: '美/日/新等主流地区（分布较为均衡）',
    protocols: ['Shadowsocks', 'Trojan'],
    universalSubSupport: {
      status: '第三方公开资料',
      clients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN'],
      note: '支持主流通用订阅客户端。',
    },
    dedicatedClientSupport: {
      status: '待核实',
      note: '暂无独立专用客户端记录。',
    },
    deviceConcurrency: '全平台客户端支持（具体上限以官网为准）',
    paymentMethods: '在线支付（以官网结算页为准）',
    promoCode: 'll88（7 折）',
    promoNote: '具体折扣与适用档位以官网结算页为准。',
    trialPolicy: '暂无公开免费试用记录',
    refundPolicy: '官方未公开',
    suitableScenarios: [
      '需要均衡地区节点覆盖的流媒体与日常访问用户（前提是确认安全访问入口）',
    ],
    knownLimitations: [
      '指定注册链接目前为 HTTP 明文协议，本站已将其列为安全跳转待确认事项，不擅自改为 HTTPS',
      '具体月流量配额与倍率需在面板内核实',
    ],
    firstIndexedDate: '2026-12-16',
    lastVerifiedDate: '2026-12-05',
    nextReviewDate: '2026-12-23',
    overallStatus: '待核实',
    sources: [
      {
        fact: 'IPLC/IEPL 组合架构、原价 ¥24/月、ll88 7 折与 HTTP 入口风险提示',
        sourceUrl: 'https://jichangssr.vip/airports/liulianyun/',
        sourceName: '机场SSR 榴莲云档案',
        verifiedDate: '2026-12-05',
        status: '第三方公开资料',
      },
    ],
  },
  {
    rank: 12,
    slug: 'shenxing',
    name: '神行加速',
    englishName: 'Shenxing',
    isFeatured: false,
    logoPath: '/logos/brands/shenxing.webp',
    logoNature: '官方品牌 Logo（用户授权自有站点提供）',
    summary:
      '采用 IEPL 智能选路优化，第三方资料标注其针对蜂窝移动网络与 Wi-Fi 频繁切换场景做了衔接优化，原价 ¥23/月，优惠码 sx0077 后约 ¥16.1/月起。',
    positioning: 'IEPL 智能选路 · 移动端蜂窝/Wi-Fi 切换优化',
    operatingSince: '待官方核验',
    officialInfoEntry: 'https://fugui0077.shenxingaff.com/#/?code=5L345JjO',
    registerUrl: 'https://fugui0077.shenxingaff.com/#/?code=5L345JjO',
    monthlyPriceDisplay: '¥23/月（折后约 ¥16.1/月起）',
    monthlyPriceNumeric: 23,
    discountedMonthlyNumeric: 16.1,
    annualPriceDisplay: '以官网实时档位为准',
    trafficRangeDisplay: '以官网实时档位为准（待核实具体 GB 数）',
    trafficResetCycle: '按月刷新（待核实）',
    multiplierDisplay: '以官网为准',
    speedLimitPolicy: '未公开',
    routeType: 'IEPL 智能选路专线',
    nodeCountDisplay: '100+（第三方资料）',
    nodeRegions: '主流热门地区（冷门地区覆盖有限）',
    protocols: ['Shadowsocks', 'Trojan'],
    universalSubSupport: {
      status: '第三方公开资料',
      clients: ['Clash Verge Rev', 'Mihomo', 'FlClash', 'Shadowrocket', 'v2rayN'],
      note: '支持手机、平板与桌面全平台客户端。',
    },
    dedicatedClientSupport: {
      status: '待核实',
      note: '暂无独立专用客户端记录。',
    },
    deviceConcurrency: '手机、平板与桌面全平台支持（具体上限以官网为准）',
    paymentMethods: '在线支付（以官网结算页为准）',
    promoCode: 'sx0077（7 折）',
    promoNote: '具体适用档位以官网结算页为准。',
    trialPolicy: '暂无公开免费试用记录',
    refundPolicy: '官方未公开',
    suitableScenarios: [
      '经常在 5G 蜂窝与 Wi-Fi 间切换的手机、平板及移动办公用户',
    ],
    knownLimitations: [
      '冷门地区节点较少，且具体月流量配额与倍率需入官网面板核实',
    ],
    firstIndexedDate: '2026-12-16',
    lastVerifiedDate: '2026-12-05',
    nextReviewDate: '2027-01-05',
    overallStatus: '待核实',
    sources: [
      {
        fact: 'IEPL 智能选路、原价 ¥23/月、sx0077 7 折与移动端定位',
        sourceUrl: 'https://jichangssr.vip/airports/shenxing-jiasu/',
        sourceName: '机场SSR 神行加速档案',
        verifiedDate: '2026-12-05',
        status: '第三方公开资料',
      },
    ],
  },
];

export function getBrandBySlug(slug: string): Brand | undefined {
  return BRANDS.find((b) => b.slug === slug);
}

export const FEATURED_BRAND = BRANDS[0];
