import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { site } from '~/config/company';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const posts = await getCollection('insights', ({ data }) => !data.draft);
  return rss({
    title: 'MICROPTOR Insights',
    description: 'Technical explainers on thermal drone inspection, night operations and Indian drone regulation.',
    site: context.site ?? site.url,
    items: posts
      .sort((a, b) => b.data.publishDate.valueOf() - a.data.publishDate.valueOf())
      .map((p) => ({
        title: p.data.title,
        description: p.data.description,
        pubDate: p.data.publishDate,
        link: `/insights/${p.id}`,
      })),
  });
}
