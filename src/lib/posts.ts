import { getCollection } from 'astro:content';

/** Data for a PostCard. */
export type Post = {
  title: string;
  url: string;
  date: string; // ISO
  kind: 'Article' | 'Case Study' | 'Link';
  summary: string;
};

/** Entries from src/content/posts/. Drafts show in `pnpm run dev` but never in a build. */
export function getPublishedPosts() {
  return getCollection('posts', ({ data }) => import.meta.env.DEV || !data.draft);
}

/** Posts of one kind, as Post cards, newest first. */
export async function getPosts(kind: 'Article' | 'Link'): Promise<Post[]> {
  const entries = await getPublishedPosts();
  return entries
    .filter((entry) => entry.data.kind === kind)
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime())
    .map((entry) => ({
      title: entry.data.title,
      url: entry.data.externalUrl ?? `/insights/${entry.slug}/`,
      date: entry.data.date.toISOString().slice(0, 10),
      kind: entry.data.kind,
      summary: entry.data.description,
    }));
}
