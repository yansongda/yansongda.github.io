# AGENTS.md

本仓库是 yansongda 的个人博客：Astro 静态站点，主部署在 Netlify（项目 `yansongda`，PR 自动生成 Deploy Preview）；Cloudflare Pages 与 GitHub Pages 为冗余部署。

## 技术栈与命令

- Astro 7 + Tailwind CSS 4 + TypeScript（`astro/tsconfigs/strict`）
- 包管理器仅用 bun（`packageManager: bun@1.5.0`），不要用 npm/pnpm/yarn，不要引入其他锁文件
- `bun dev` / `bun build`（= `astro check && astro build`）/ `bun preview`
- `bun run ci`（lint --fix + fmt）/ `bun run ci:check`（提交前必跑；prettier 会格式化并排序 import）
- 无测试套件，改动验证 = `bun build` + `bun run ci:check`（改了 API 还要检查 `dist/api/*.json`；改了端点或 `public/_headers` 需在 Deploy Preview 上用 `curl -I` 核对响应头）

## 目录结构

- `src/posts/`：Markdown 文章，content collection `posts`（schema 见 `src/content.config.js`：`title` / `description` / `date` / `categories`）
- `src/pages/`：文件路由（`/`、`/about`、`/posts/[...page]`、`/post/[id]`、`/projects`、`/rss.xml`）
- `src/pages/api/*.json.ts`：构建期生成的只读 JSON 端点，清单见 README「数据端点」
- `src/lib/`：数据层（`site.ts` 个人信息与统计，`posts.ts` 文章查询与摘要）
- `src/utils/`：纯工具（`date.ts` / `images.ts` / `response.ts`）
- `src/collections/*.json`：站点数据源（profile / contacts / projects / open-source / skills / experiences / menu）
- `src/components/`、`src/layouts/`：UI 与布局
- `public/images/`：原图（供端点输出稳定 URL）；`src/assets/`：css/js
- 路径别名见 `tsconfig.json`：`@collections/*` `@components/*` `@layouts/*` `@lib/*` `@public/*` `@utils/*`

## 约定与注意事项

- 数据单一来源：页面与端点都从 `src/lib/*` 与 `src/collections/*.json` 取数，不要在 `.astro` 里重复硬编码文案或统计数字
- 路由文件（`src/pages/api/*.json.ts`）只保留 `GET` / `getStaticPaths`，逻辑放 `src/lib/`；不要把路由文件当共享模块 import
- 端点文件名必须带 `.json` 后缀（`xxx.json.ts`）：静态构建会丢弃响应头，托管层按扩展名判断 MIME
- 对外输出站内路径要绝对化：`resolveSite()` + `new URL(path, site)`；正文 HTML 用 `absoluteHtmlUrls()`
- 日期统一用 `src/utils/date.ts` 的 `formatDate`（本地时区 getter），禁止 `toISOString()`（UTC+8 会跨日）
- 图片：`public/images` 下的原图必须在 `src/utils/images.ts` 登记（未登记构建期抛错）；页面用 `astro:assets` 的 `Image` 走优化
- `experimental_AstroContainer` 是 Astro 实验 API，升级 Astro 大版本时需回归 `/api/posts/detail/<id>.json`
- 站点域名来自 `astro.config.mjs` 的 `site`，除兜底外不要在代码里写死
- 样式用 Tailwind 原子类 + `dark:` 暗色变体，沿用现有视觉风格
- 站外消费端点，跨域响应头在 `public/_headers` 维护（Netlify / Cloudflare Pages 生效，GitHub Pages 忽略）；`_headers` 只能加响应头，不能合成 `OPTIONS` 预检响应
- 提交信息用中文 + Conventional Commits（`feat:` / `fix:` / `chore:` …），一次提交聚焦一件事；PR 合并由人工执行
- 仓库文档、注释、提交信息统一使用中文
