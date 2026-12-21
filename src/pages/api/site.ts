import { getPosts } from "@api/posts/list";
import openSource from "@collections/open-source.json";
import raw from "@collections/profile.json";
import { imageByPath } from "@utils/images";
import { json, resolveSite } from "@utils/response";
import type { APIRoute } from "astro";

export interface SiteProfile {
  name: string;
  headline: string;
  typing: string[];
  location: string;
  since: string;
  title: string;
  tags: string;
  bio: string[];
  avatar: string;
  donate: string;
  rss: string;
  stats: {
    experience: string;
    stars: string;
  };
}

export type PublicProfile = Omit<SiteProfile, "stats">;

export interface Stat {
  value: string;
  label: string;
}

export interface Site {
  profile: PublicProfile;
  stats: Stat[];
}

export const profile = raw as SiteProfile;

export const avatarImage = () => imageByPath(profile.avatar);
export const donateImage = () => imageByPath(profile.donate);

/** 供数据端点消费的 profile：去掉 stats，站内路径转绝对 URL */
export const publicProfile = (site: URL): PublicProfile => {
  const absolute = (path: string) => new URL(path, site).toString();

  return {
    name: profile.name,
    headline: profile.headline,
    typing: profile.typing,
    location: profile.location,
    since: profile.since,
    title: profile.title,
    tags: profile.tags,
    bio: profile.bio,
    avatar: absolute(profile.avatar),
    donate: absolute(profile.donate),
    rss: absolute(profile.rss),
  };
};

export const getStats = async (): Promise<Stat[]> => {
  const posts = await getPosts();

  return [
    { value: profile.stats.experience, label: "工程经验" },
    { value: String(posts.length), label: "篇文章" },
    { value: `${openSource.length}+`, label: "开源项目" },
    { value: profile.stats.stars, label: "全网 Stars" },
  ];
};

export const GET: APIRoute = async ({ site }) => {
  const base = resolveSite(site);
  const data: Site = {
    profile: publicProfile(base),
    stats: await getStats(),
  };

  return json(data);
};
