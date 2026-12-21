import { formatDate } from "@utils/date";
import { json } from "@utils/response";
import type { APIRoute } from "astro";
import { type CollectionEntry, getCollection } from "astro:content";

export type PostEntry = CollectionEntry<"posts">;

export interface Post {
  id: string;
  title: string;
  description: string;
  date: Date;
  categories: string[];
  link: string;
}

export interface PostSummary {
  id: string;
  title: string;
  description: string;
  date: string;
  categories: string[];
}

const sortByDateDesc = <T extends PostEntry>(posts: T[]): T[] =>
  [...posts].sort((a, b) => b.data.date.getTime() - a.data.date.getTime());

/** 按日期倒序的文章原始集合（页面 prev/next 导航用） */
export const getSortedPostEntries = async (): Promise<PostEntry[]> =>
  sortByDateDesc(await getCollection("posts"));

export const getPosts = async (): Promise<Post[]> => {
  const posts = await getSortedPostEntries();

  return posts.map((post) => ({
    id: post.id,
    title: post.data.title,
    description: post.data.description,
    date: post.data.date,
    categories: post.data.categories,
    link: `/post/${post.id}`,
  }));
};

export const toPostSummary = (post: Post): PostSummary => ({
  id: post.id,
  title: post.title,
  description: post.description,
  date: formatDate(post.date),
  categories: post.categories,
});

export const getPostSummaries = async (): Promise<PostSummary[]> =>
  (await getPosts()).map(toPostSummary);

export const GET: APIRoute = async () => {
  const data: PostSummary[] = await getPostSummaries();

  return json(data);
};
