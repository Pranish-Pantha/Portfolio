import { getCollection, type CollectionEntry } from 'astro:content';

type Post = CollectionEntry<'blog'>;

/** Published posts (local and external), newest first. Drafts are included only in dev. */
export async function getPosts() {
  const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** Posts that get their own page on this site. */
export async function getLocalPosts() {
  return (await getPosts()).filter((post) => !post.data.externalUrl);
}

export function postHref(post: Post) {
  return post.data.externalUrl ?? `/blog/${post.id}/`;
}

export function formatDate(date: Date) {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}
