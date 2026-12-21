import projects from "@collections/projects.json";
import { json } from "@utils/response";
import type { APIRoute } from "astro";

export interface Project {
  name: string;
  description: string;
  url: string;
}

export const GET: APIRoute = () => {
  const data: Project[] = projects;

  return json(data);
};
