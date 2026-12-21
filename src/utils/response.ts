export const json = <T>(data: T) =>
  new Response(JSON.stringify(data), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });

export const resolveSite = (site: URL | undefined): URL =>
  site ?? new URL(import.meta.env.SITE);

/** 把正文 HTML 里 <a>/<img> 的站内相对路径（href="/..."、src="/..."）转成绝对 URL */
export const absoluteHtmlUrls = (html: string, site: URL) =>
  html.replace(/<(?:a|img)\b[^>]*>/g, (tag) =>
    tag.replace(
      /\b(href|src)="\/(?!\/)/g,
      (_match, attribute: string) => `${attribute}="${site.origin}/`,
    ),
  );
