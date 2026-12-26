import openSource from "@collections/open-source.json";
import { json } from "@utils/response";
import type { APIRoute } from "astro";

export interface OpenSource {
  name: string;
  description: string;
  url: string;
  stars: number;
  language: string;
}

export const GET: APIRoute = () => {
  const data: OpenSource[] = openSource;

  return json(data);
};
