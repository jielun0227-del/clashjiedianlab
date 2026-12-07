# SEO Changelog · 极客网络实验室

## 2026-12-07 · V3.0 全站 SEO 大词入口升级
- **商业链接更新**：将极连云全站跳转链接统一更新为 `https://haozevpn02.jlyvipaff.com/#/?code=PeduYWnr`（涉及 `src/data/airports.ts` 与 `src/content/blog/reviews/jilianyun-review.md`）。
- **内容扩展**：
  - 新增 Wiki：`src/content/wiki/streaming-and-ai-unlock-guide.md`
  - 新增 Compare：`src/content/compare/dedicated-airport-vs-self-built-vps.md`
- **首页大词入口升级**：保留品牌视觉 DNA 与 16 家商业展示顺序，新增 8 大核心专题入口、Wiki/Compare 精选模块、首页常见问题 FAQ 与 `FAQPage` JSON-LD。
- **全站 SEO/GEO/AEO 基建**：
  - 升级 `src/layouts/Base.astro`：补齐 Open Graph、Twitter Card、规范 Canonical、`Organization` + `WebSite (SearchAction)` JSON-LD、全站导航与四栏页脚。
  - 升级 `src/pages/reviews/[slug].astro` 与 `src/pages/[...slug].astro`：注入 `Article` + `BreadcrumbList`（评测页含 `FAQPage`）JSON-LD、面包屑导航及上下游专题内链。
- **技术 SEO 补全**：
  - 新增 `src/pages/404.astro`（`noindex, follow`）
  - 新增 `src/pages/sitemap.astro`（HTML 网站地图）
  - 新增 `src/pages/search.astro`（零依赖全站静态搜索）
  - 新增 `src/pages/index.xml.ts`（动态 RSS 2.0 Feed）
  - 更新 `src/pages/sitemap.xml.ts` 覆盖全站规范可索引页面。
- **文档归档**：创建 `docs/seo/*` 全部 5 份规范文档与 `docs/reports/full_site_seo_upgrade_report.md`。

## 2026-12-05
- 新增 `src/content/wiki/dns-leak-and-tun-mode.md` 与 `src/content/compare/clash-verge-vs-sing-box-vs-shadowrocket.md`，扩展 Sitemap 至 108 个 URL。

## 2026-11-27
- 新增友情链接页 `src/pages/links.astro`，扩展 `wiki` 与 `compare` 内容集合。

## 2026-10-31
- 优化首页、优惠码页及全部 16 家机场评测页的 Title 与 Meta Description 长度，解决 Bing Webmaster Tools 短标题与短描述警告。
