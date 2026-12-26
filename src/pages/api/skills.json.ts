import skills from "@collections/skills.json";
import { json } from "@utils/response";
import type { APIRoute } from "astro";

export interface Skill {
  name: string;
  note: string;
}

export interface SkillGroup {
  category: string;
  emoji: string;
  note: string;
  skills: Skill[];
  wide?: boolean;
}

export const GET: APIRoute = () => {
  const data: SkillGroup[] = skills;

  return json(data);
};
