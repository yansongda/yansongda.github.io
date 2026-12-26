export const json = <T>(data: T) =>
  new Response(JSON.stringify(data), {
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });

export const resolveSite = (site: URL | undefined): URL => {
  if (site) {
    return site;
  }

  const env = import.meta.env.SITE;

  if (!env) {
    throw new Error(
      "未配置 site：请在 astro.config.mjs 中设置 site 或提供 import.meta.env.SITE",
    );
  }

  return new URL(env);
};

const absolute = (url: string, site: URL) =>
  /^\/(?!\/)/.test(url) ? `${site.origin}${url}` : url;

/**
 * 把正文 HTML 里 <a>/<img>/<source> 的站内相对路径
 * （href="/..."、src="/..."、srcset 内的 "/..."）转成绝对 URL。
 * 注意：仅覆盖上述标签与属性，其它标签（如 video poster）若出现站内相对路径会告警。
 */
export const absoluteHtmlUrls = (html: string, site: URL) => {
  const result = html.replace(/<(?:a|img|source)\b[^>]*>/g, (tag) =>
    tag
      .replace(
        /\b(href|src)\s*=\s*(["'])(\/(?!\/)[^"']*)\2/g,
        (_match, attribute: string, quote: string, url: string) =>
          `${attribute}=${quote}${absolute(url, site)}${quote}`,
      )
      .replace(
        /\bsrcset\s*=\s*(["'])([^"']*)\1/g,
        (_match, quote: string, value: string) =>
          `srcset=${quote}${value
            .split(",")
            .map((candidate) => {
              const [url, ...descriptor] = candidate.trim().split(/\s+/);

              return [absolute(url, site), ...descriptor].join(" ");
            })
            .join(", ")}${quote}`,
      ),
  );

  if (/\b(?:href|src|srcset)\s*=\s*["']\/(?!\/)/.test(result)) {
    console.warn(
      "[absoluteHtmlUrls] 检测到未绝对化的站内相对路径，请检查正则覆盖范围",
    );
  }

  return result;
};
