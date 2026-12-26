import { getPostSummaries, type PostSummary } from "@lib/posts";
import { json, resolveSite } from "@utils/response";
import type { APIRoute } from "astro";

export const GET: APIRoute = async ({ site }) => {
  const data: PostSummary[] = await getPostSummaries(resolveSite(site));

  return json(data);
};
