import { getCollection, type CollectionEntry } from "astro:content";
import { paginate, normalizePage } from "@/lib/pagination";

export const BLOG_PAGE_SIZE = 4;

type BlogPost = CollectionEntry<"blog">;

export async function getSortedBlogPosts(): Promise<BlogPost[]> {
  const allPosts = await getCollection("blog");
  return [...allPosts].sort((a, b) => {
    if (new Date(a.data.publishedAt) > new Date(b.data.publishedAt)) return -1;
    return 1;
  });
}

export async function getBlogPageData(pageParam?: string | number) {
  const sortedPosts = await getSortedBlogPosts();
  const totalPages = Math.max(1, Math.ceil(sortedPosts.length / BLOG_PAGE_SIZE));
  const currentPage = normalizePage(pageParam, totalPages);
  const { items, pagination } = paginate(sortedPosts, {
    page: currentPage,
    pageSize: BLOG_PAGE_SIZE,
  });

  return {
    allPostsCount: sortedPosts.length,
    totalPages,
    posts: items.map((post) => ({
      id: post.id,
      title: post.data.title,
      summary: post.data.summary,
      publishedAt: post.data.publishedAt,
      author: post.data.author,
    })),
    pagination,
    pageSize: BLOG_PAGE_SIZE,
  };
}

const MONTHS = [
  "Januari", "Februari", "Maret", "April", "Mei", "Juni",
  "Juli", "Agustus", "September", "Oktober", "November", "Desember",
];

export function formatDate(date: string): string {
  const d = new Date(date);
  if (Number.isNaN(d.getTime())) return date;
  return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
}
