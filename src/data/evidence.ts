export interface UpdateEvent {
  id: string;
  date: string;
  brandSlug: string;
  brandName: string;
  eventType: '建档收录' | '异常观察' | '套餐变动' | '优惠核对' | '安全核验';
  title: string;
  summary: string;
  scope: string;
  sourceUrl: string;
  sourceName: string;
  verificationNote: string;
  nextCheckDate: string;
}

export const UPDATE_TIMELINE: UpdateEvent[] = [
  {
    id: 'evt-2026-12-16-init',
    date: '2026-12-16',
    brandSlug: 'all',
    brandName: '全站 12 家品牌库',
    eventType: '建档收录',
    title: '推荐梯子榜完成 12 家机场品牌首批建档与来源核验对齐',
    summary:
      '基于 VPSKnow、墙外机场与机场SSR 公开资料完成 12 家品牌建档，统一区分支出原价、折后价、月付/年付及待核实字段，不编造独立实测跑分。',
    scope: '全站 12 家收录品牌',
    sourceUrl: '/methodology/',
    sourceName: '推荐梯子榜核验方法论',
    verificationNote: '已核对 12 个指定注册链接及第三方公开套餐记录。',
    nextCheckDate: '2026-12-23',
  },
  {
    id: 'evt-2026-12-16-liulianyun-http',
    date: '2026-12-16',
    brandSlug: 'liulianyun',
    brandName: '榴莲云',
    eventType: '安全核验',
    title: '榴莲云指定注册入口当前使用 HTTP 协议，列为上线启用待确认事项',
    summary:
      '保留原始入口 http://853vip01.liulianyunaff.com/#/?code=cFwn3C3v，不擅自修改为 HTTPS；提示用户在未确认安全跳转前切勿复用其他站点密码。',
    scope: '榴莲云注册入口',
    sourceUrl: 'https://jichangssr.vip/airports/liulianyun/',
    sourceName: '机场SSR 榴莲云档案',
    verificationNote: '已核对协议状态，待后续 7 日复查是否提供 HTTPS 安全跳转。',
    nextCheckDate: '2026-12-23',
  },
  {
    id: 'evt-2026-12-15-edgenova-obs',
    date: '2026-12-15',
    brandSlug: 'edge-node',
    brandName: '边缘节点',
    eventType: '异常观察',
    title: '第三方观察：公开渠道出现边缘节点频发全失效单源反馈（未独立核实）',
    summary:
      'VPSKnow 于 2026-12-15 记录到公开平台单源反馈并暂时将其列为“观察（不判跑路）”。推荐梯子榜如实同步该外部观察线索，建议新用户优先选择短周期月付验证。',
    scope: '边缘节点（EdgeNova）可用性观察',
    sourceUrl: 'https://vpsknow.com/reviews/airports/edgenova-airport-review/',
    sourceName: 'VPSKnow 边缘节点测评',
    verificationNote: '单源反馈尚未独立核实，不代表跑路结论；将于 7 日窗口复查。',
    nextCheckDate: '2026-12-22',
  },
  {
    id: 'evt-2026-12-05-edgenova-ref',
    date: '2026-12-05',
    brandSlug: 'edge-node',
    brandName: '边缘节点',
    eventType: '套餐变动',
    title: '多渠道价格对比：限时年付存在 ¥98/年 与 ¥89/年 历史差异',
    summary:
      '机场SSR 与 VPSKnow 记录限时年付为 ¥98/年（每月 45GB），墙外机场记录为 ¥89/年。当前按存在冲突标注，以下单时官网结算页实时显示为准。',
    scope: '边缘节点年付套餐与通用订阅兼容性',
    sourceUrl: 'https://jichangssr.vip/airports/bianyuan-jiedian/',
    sourceName: '机场SSR 边缘节点档案',
    verificationNote: '已标注多源资料差异，不合并强行统一。',
    nextCheckDate: '2026-12-22',
  },
  {
    id: 'evt-2026-11-24-edgenova-promo',
    date: '2026-11-24',
    brandSlug: 'edge-node',
    brandName: '边缘节点',
    eventType: '优惠核对',
    title: '补充边缘节点参考优惠码 DR888（续费 8 折）与 xk808（新客 8 折）',
    summary:
      '第三方资料补充记录续费优惠码 DR888 与新客优惠码 xk808，体验月付 ¥15 小包明确不参与叠加，实际折扣需在结算页核对。',
    scope: '边缘节点优惠码',
    sourceUrl: 'https://vpsknow.com/reviews/airports/edgenova-airport-review/',
    sourceName: 'VPSKnow 边缘节点测评',
    verificationNote: '结账实效性待下单页实时核对。',
    nextCheckDate: '2026-12-22',
  },
  {
    id: 'evt-2026-10-25-edgenova-sample',
    date: '2026-10-25',
    brandSlug: 'edge-node',
    brandName: '边缘节点',
    eventType: '建档收录',
    title: '第三方首轮下午样本记录（美国 01 专用客户端 108.30Mbps）',
    summary:
      'VPSKnow 2026-10-25 下午使用专用客户端连接美国 01 节点，记录单次下载 108.30Mbps、Ping 232ms 与 YouTube 4K30/Netflix 播放截图；同时标注缺少晚高峰样本且存在 AS401243 属性分歧。',
    scope: '边缘节点单次第三方样本（非本站亲测）',
    sourceUrl: 'https://vpsknow.com/reviews/airports/edgenova-airport-review/',
    sourceName: 'VPSKnow 边缘节点测评',
    verificationNote: '明确标注测试时间、单次样本局限与未完成多日晚高峰验证。',
    nextCheckDate: '2026-12-22',
  },
];
