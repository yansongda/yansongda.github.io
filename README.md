# 闫嵩达

个人博客

## 数据端点

站点在构建期生成只读 JSON 端点，供站外消费：

| 端点                          | 说明                                                 |
| ----------------------------- | ---------------------------------------------------- |
| `/api/site.json`              | 站点概览：`profile`（个人信息）+ `stats`（统计卡片） |
| `/api/contacts.json`          | 联系方式（`label` / `value` / `url`）                |
| `/api/projects.json`          | 折腾的项目（`name` / `description` / `url`）         |
| `/api/open-source.json`       | 开源项目（含 `stars` / `language`）                  |
| `/api/skills.json`            | 技能分组                                             |
| `/api/experiences.json`       | 工作经历                                             |
| `/api/posts/list.json`        | 文章列表（按日期倒序，`link` 为绝对 URL）            |
| `/api/posts/detail/<id>.json` | 单篇文章详情，`html` 为正文 HTML（站内链接已绝对化） |

说明：

- 端点文件名带 `.json` 后缀，静态托管据此返回正确的 `Content-Type: application/json`（Netlify 实测已生效）。
- 数据全部在构建期生成，无运行时依赖；字段变更随仓库提交生效。
- 跨域响应头由 `public/_headers` 提供（Netlify / Cloudflare Pages 生效，GitHub Pages 忽略）：`Access-Control-Allow-Origin: *`。
- 已知限制：`_headers` 不能合成 `OPTIONS` 预检响应；普通 GET 不触发预检可直接使用，若客户端带自定义请求头触发预检则需改用 Netlify Edge Function / Cloudflare Worker。
- 部署：主部署在 Netlify（项目 `yansongda`，PR 自动生成 Deploy Preview）；Cloudflare Pages 与 GitHub Pages 为冗余部署。

## License

博客模板来自 [astro-aria](https://github.com/ccbikai/astro-aria)
