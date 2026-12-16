export interface NavItem {
  label: string;
  href: string;
  badge?: string;
}

export interface NavGroup {
  id: string;
  title: string;
  defaultOpen?: boolean;
  items: NavItem[];
}

export const TOP_NAV_ITEMS: NavItem[] = [
  { label: '首页', href: '/' },
  { label: '梯子推荐', href: '/#sec-02-featured' },
  { label: 'TOP排行榜', href: '/rankings/' },
  { label: '便宜梯子', href: '/recommendations/cheap/' },
  { label: '性价比梯子', href: '/recommendations/value/' },
  { label: '品牌库', href: '/brands/' },
  { label: '套餐对比', href: '/compare/' },
];

export const MEGA_MENU_COLS = [
  {
    title: '年度与分类榜单',
    items: [
      { label: '2026 梯子推荐', href: '/2026/' },
      { label: '2027 梯子推荐', href: '/2027/' },
      { label: '高速梯子推荐', href: '/recommendations/speed/' },
      { label: '稳定梯子推荐', href: '/recommendations/stable/' },
      { label: '好用梯子推荐', href: '/recommendations/easy-to-use/' },
    ],
  },
  {
    title: '套餐与决策工具',
    items: [
      { label: '统一套餐价格总表', href: '/plans/' },
      { label: '多品牌横向对比台', href: '/compare/' },
      { label: '边缘节点（TOP 01 主推）', href: '/brands/edge-node/' },
      { label: '12 家机场品牌库', href: '/brands/' },
    ],
  },
  {
    title: '指南与核验日志',
    items: [
      { label: '梯子选购与客户端指南', href: '/guides/' },
      { label: '原创深度文章中心', href: '/articles/' },
      { label: '常见问题（FAQ）', href: '/faq/' },
      { label: '持续更新与观察记录', href: '/updates/' },
      { label: '榜单评价与核验方法', href: '/methodology/' },
    ],
  },
];

export const SIDEBAR_GROUPS: NavGroup[] = [
  {
    id: 'annual',
    title: '年度推荐',
    defaultOpen: true,
    items: [
      { label: '2026梯子推荐', href: '/2026/' },
      { label: '2027梯子推荐', href: '/2027/' },
      { label: '综合推荐榜', href: '/rankings/' },
    ],
  },
  {
    id: 'categories',
    title: '分类推荐',
    defaultOpen: true,
    items: [
      { label: '高速梯子', href: '/recommendations/speed/' },
      { label: '稳定梯子', href: '/recommendations/stable/' },
      { label: '好用梯子', href: '/recommendations/easy-to-use/' },
      { label: '便宜梯子', href: '/recommendations/cheap/' },
      { label: '性价比梯子', href: '/recommendations/value/' },
    ],
  },
  {
    id: 'brands',
    title: '品牌与评测',
    defaultOpen: true,
    items: [
      { label: '边缘节点', href: '/brands/edge-node/', badge: 'TOP 01' },
      { label: '其他11家品牌', href: '/brands/' },
      { label: '深度评测', href: '/articles/' },
    ],
  },
  {
    id: 'plans',
    title: '套餐选择',
    defaultOpen: false,
    items: [
      { label: '月付套餐', href: '/plans/#monthly' },
      { label: '年付套餐', href: '/plans/#annual' },
      { label: '一次性流量', href: '/plans/#onetime' },
      { label: '流量倍率', href: '/compare/#tool-traffic-title' },
      { label: '套餐对比', href: '/compare/' },
    ],
  },
  {
    id: 'guides',
    title: '指南与知识',
    defaultOpen: false,
    items: [
      { label: '梯子选购', href: '/guides/#buying' },
      { label: '机场科普', href: '/methodology/' },
      { label: '线路知识', href: '/guides/#network' },
      { label: '客户端教程', href: '/guides/#clients' },
      { label: '常见问题', href: '/faq/' },
      { label: '更新记录', href: '/updates/' },
    ],
  },
];
