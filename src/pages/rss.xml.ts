import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { SITE_NAME, SITE_URL } from '@/data/seo-keywords';

export async function GET() {
  const articles = await getCollection('articles');
  return rss({
    title: `${SITE_NAME}｜2026–2027 梯子推荐与消费决策榜单`,
    description: '持续整理 2026–2027 梯子推荐、12 家机场品牌核验档案、套餐对比与深度长文。',
    site: SITE_URL,
    items: articles.map((post) => ({
      title: post.data.title,
      pubDate: new Date(post.data.updatedDate),
      description: post.data.description,
      link: `/articles/${post.slug}/`,
    })),
    customData: '<language>zh-cn</language>',
  });
}
