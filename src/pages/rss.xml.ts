import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts, getProfile } from '../lib/data';

export async function GET(context: APIContext) {
  const profile = await getProfile();
  const posts = await getPosts();
  return rss({
    title: `${profile.name} — Blog`,
    description: `Writing by ${profile.name}: research, methods and academic life.`,
    site: context.site ?? 'https://tianlimin2.github.io',
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: `/blog/${post.id}/`,
    })),
  });
}
