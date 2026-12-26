import { getStats, publicProfile, type Site } from "@lib/site";
import { json, resolveSite } from "@utils/response";
import type { APIRoute } from "astro";

export const GET: APIRoute = async ({ site }) => {
  const base = resolveSite(site);
  const data: Site = {
    profile: publicProfile(base),
    stats: await getStats(),
  };

  return json(data);
};
