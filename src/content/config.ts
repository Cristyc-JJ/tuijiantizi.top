import { defineCollection, z } from 'astro:content';

const articles = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    h1: z.string(),
    description: z.string(),
    category: z.enum([
      '梯子推荐核心',
      '价格与性价比',
      '高速与稳定',
      '购买风险与知识',
      '客户端与教程',
    ]),
    structureType: z.string(),
    primaryKeyword: z.string(),
    updatedDate: z.string(),
    relatedUrls: z.array(z.string()).default([]),
  }),
});

export const collections = { articles };
