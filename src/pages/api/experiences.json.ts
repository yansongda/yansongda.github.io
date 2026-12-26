import experiences from "@collections/experiences.json";
import { json } from "@utils/response";
import type { APIRoute } from "astro";

export interface Experience {
  dates: string;
  role: string;
  company: string;
  description: string;
}

export const GET: APIRoute = () => {
  const data: Experience[] = experiences;

  return json(data);
};
