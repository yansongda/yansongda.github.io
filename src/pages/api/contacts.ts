import contacts from "@collections/contacts.json";
import { json } from "@utils/response";
import type { APIRoute } from "astro";

export interface Contact {
  label: string;
  value: string;
  url: string;
}

export const GET: APIRoute = () => {
  const data: Contact[] = contacts.map(({ label, value, url }) => ({
    label,
    value,
    url,
  }));

  return json(data);
};
