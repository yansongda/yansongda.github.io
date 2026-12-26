import type { PostEntry } from "@lib/posts";
import { formatDate } from "@utils/date";
import { absoluteHtmlUrls, json, resolveSite } from "@utils/response";
import type { APIRoute, GetStaticPaths } from "astro";
import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { getCollection, render } from "astro:content";

export interface PostDetail {
  id: string;
  title: string;
  description: string;
  date: string;
  categories: string[];
  link: string;
  html: string;
}

interface Props {
  post: PostEntry;
}

export const getStaticPaths = (async () => {
  const posts = await getCollection("posts");

  return posts.map((post) => ({
    params: { id: post.id },
    props: { post },
  }));
}) satisfies GetStaticPaths;

export const GET: APIRoute<Props> = async ({ props, site }) => {
  const { post } = props;
  const base = resolveSite(site);
  const { Content } = await render(post);
  // experimental_AstroContainer 为 Astro 实验性 API，升级大版本时需回归此端点
  const container = await AstroContainer.create();
  const html = await container.renderToString(Content);
  const data: PostDetail = {
    id: post.id,
    title: post.data.title,
    description: post.data.description,
    date: formatDate(post.data.date),
    categories: post.data.categories,
    link: new URL(`/post/${post.id}`, base).toString(),
    html: absoluteHtmlUrls(html, base),
  };

  return json(data);
};
