import { BRANDS, type Brand } from './brands';
import { PLANS, type PlanItem } from './plans';

export interface CategoryRankingMeta {
  slug: string;
  route: string;
  title: string;
  shortTitle: string;
  keyword: string;
  criteriaSummary: string;
  evidenceRule: string;
  hasObjectiveRanking: boolean;
  items: {
    brand: Brand;
    reason: string;
    metricLabel: string;
    metricValue: string;
  }[];
}

// 1. 便宜梯子推荐：按真实可核验月付原价或折后起步价排序（仅纳入有明确起步价的品牌）
const cheapSorted = [...BRANDS]
  .filter((b) => b.monthlyPriceNumeric !== null)
  .sort((a, b) => {
    const aMin = Math.min(a.monthlyPriceNumeric ?? 999, a.discountedMonthlyNumeric ?? 999);
    const bMin = Math.min(b.monthlyPriceNumeric ?? 999, b.discountedMonthlyNumeric ?? 999);
    return aMin - bMin || a.rank - b.rank;
  });

// 2. 性价比梯子推荐：仅纳入同时具备“明确价格 + 明确月度流量 GB”的可计算套餐
const valueCandidates = PLANS.filter(
  (p) => p.cycle !== '一次性不限时' && p.unitPricePerGbRmb !== null && p.trafficGb !== null
).sort((a, b) => (a.unitPricePerGbRmb ?? 999) - (b.unitPricePerGbRmb ?? 999));

// Deduplicate by brandSlug keeping the best unitPricePerGbRmb plan
const valueBrandMap = new Map<string, PlanItem>();
for (const plan of valueCandidates) {
  if (!valueBrandMap.has(plan.brandSlug)) {
    valueBrandMap.set(plan.brandSlug, plan);
  }
}

// 3. 好用梯子推荐：基于已披露的通用订阅客户端支持度 + 冲突/专用客户端限制扣减说明
const easySorted = [...BRANDS].sort((a, b) => {
  const scoreA = a.universalSubSupport.status === '第三方公开资料' ? a.universalSubSupport.clients.length : 1;
  const scoreB = b.universalSubSupport.status === '第三方公开资料' ? b.universalSubSupport.clients.length : 1;
  return scoreB - scoreA || a.rank - b.rank;
});

export const CATEGORY_RANKINGS: Record<string, CategoryRankingMeta> = {
  cheap: {
    slug: 'cheap',
    route: '/recommendations/cheap/',
    title: '便宜梯子推荐（2026–2027 低价月付门槛对比）',
    shortTitle: '便宜梯子',
    keyword: '便宜梯子推荐',
    criteriaSummary: '依据各品牌公开可查的月付原价与折后起步门槛排序，明确区分“体验小包”“常规月付”与“优惠码折后价”。',
    evidenceRule: '仅采用公开标价与参考优惠码折算，不将限时年付月均价冒充常规月付门槛。',
    hasObjectiveRanking: true,
    items: cheapSorted.map((brand) => {
      const minP = Math.min(brand.monthlyPriceNumeric ?? 999, brand.discountedMonthlyNumeric ?? 999);
      return {
        brand,
        reason: `月付参考门槛 ¥${minP}/月起（原价 ${brand.monthlyPriceDisplay}）`,
        metricLabel: '最低月付参考',
        metricValue: `¥${minP}/月`,
      };
    }),
  },
  value: {
    slug: 'value',
    route: '/recommendations/value/',
    title: '性价比梯子推荐（2026–2027 单 GB 流量成本核验）',
    shortTitle: '性价比梯子',
    keyword: '性价比梯子推荐',
    criteriaSummary: '仅纳入同时公开“明确价格”与“明确月度流量 GB”的 6 家品牌套餐，按标称单 GB 成本排序；未公开流量配额的 6 家暂不强行填入。',
    evidenceRule: '单 GB 成本 = 套餐标价 ÷ 标称月流量；若存在 >1x 倍率扣量，实际成本将等比例上升。',
    hasObjectiveRanking: true,
    items: Array.from(valueBrandMap.values()).map((plan) => {
      const brand = BRANDS.find((b) => b.slug === plan.brandSlug)!;
      return {
        brand,
        reason: `${plan.planName}：¥${plan.listPriceRmb} / ${plan.trafficGb}GB（${plan.multiplier ? plan.multiplier + 'x 倍率' : '倍率待核实'}）`,
        metricLabel: '标称单 GB 成本',
        metricValue: `¥${plan.unitPricePerGbRmb?.toFixed(3)}/GB`,
      };
    }),
  },
  speed: {
    slug: 'speed',
    route: '/recommendations/speed/',
    title: '高速梯子推荐（2026–2027 专线架构与速率证据边界）',
    shortTitle: '高速梯子',
    keyword: '高速梯子推荐',
    criteriaSummary: '高速表现必须依赖统一环境下的多时段测速证据。目前本站尚未完成 12 家品牌同环境横向测速，因此不生成虚假“速度跑分排名”。',
    evidenceRule: '当前按各品牌公开披露的专线架构（IPLC/IEPL）与第三方单次样本记录做资料呈现，待完成统一环境复测后再启用客观速度排序。',
    hasObjectiveRanking: false,
    items: BRANDS.slice(0, 6).map((brand) => ({
      brand,
      reason: `${brand.routeType}；${brand.speedLimitPolicy}`,
      metricLabel: '速率证据状态',
      metricValue: brand.slug === 'edge-node' ? '第三方单次 108.3Mbps（待复测）' : '待同环境实测',
    })),
  },
  stable: {
    slug: 'stable',
    route: '/recommendations/stable/',
    title: '稳定梯子推荐（2026–2027 晚高峰与多线冗余核验）',
    shortTitle: '稳定梯子',
    keyword: '稳定梯子推荐',
    criteriaSummary: '稳定性需要连续 7–30 天晚高峰可用率与丢包率监测。当前缺少跨品牌连续监测数据，因此不虚构可用率百分比排名。',
    evidenceRule: '展示各品牌公开冗余架构（双入口/多线 BGP/IEPL）及已知异常观察记录（如边缘节点 2026-12-15 单源观察），供购前风险排查。',
    hasObjectiveRanking: false,
    items: BRANDS.slice(0, 6).map((brand) => ({
      brand,
      reason: `${brand.routeType}；核验状态：${brand.overallStatus}`,
      metricLabel: '稳定性证据状态',
      metricValue: brand.slug === 'edge-node' ? '观察中（2026-12-15 单源反馈）' : '待连续晚高峰监测',
    })),
  },
  'easy-to-use': {
    slug: 'easy-to-use',
    route: '/recommendations/easy-to-use/',
    title: '好用梯子推荐（2026–2027 客户端兼容与配置门槛）',
    shortTitle: '好用梯子',
    keyword: '好用梯子推荐',
    criteriaSummary: '依据真实客户端兼容清单（Clash Verge Rev / Mihomo / Shadowrocket / v2rayN / sing-box）与订阅导入复杂度排序。',
    evidenceRule: '支持标准通用订阅且免额外专用客户端的品牌排前；存在通用订阅冲突记录的品牌如实提示配置边界。',
    hasObjectiveRanking: true,
    items: easySorted.map((brand) => ({
      brand,
      reason: brand.universalSubSupport.note,
      metricLabel: '兼容客户端数',
      metricValue:
        brand.universalSubSupport.status === '存在冲突'
          ? '专用客户端/订阅待确认'
          : `${brand.universalSubSupport.clients.length} 款主流通用端`,
    })),
  },
};
