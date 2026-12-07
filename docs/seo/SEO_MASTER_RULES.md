# SEO Master Rules · 极客网络实验室

## 1. 全站大词入口架构原则
`核心行业大词 → 一级流量入口 → 二级专题集群 → 独立深度评测 → 知识库文章 → 长尾搜索文章 → 商业转化页面`

- 大词承接广泛搜索需求，不得通过堆砌关键词损害可读性。
- 保留有效长尾 URL，禁止无故改动现有已收录路径。
- 每个核心搜索意图仅对应一个主目标页面，避免内部关键词竞争（Cannibalization）。

## 2. 页面元数据与结构化数据规范
- **Title**：唯一、准确反映主题，中文目标长度 30–55 字符，含品牌后缀 `· 极客网络实验室`。
- **Meta Description**：唯一、具描述性，中文目标长度 110–155 字符，前置核心结论（Answer-First）。
- **H1**：全页唯一，与 Title 语义一致但不机械照抄。
- **Canonical**：强制规范为 `https://clashjiedianlab.com/<path>/`，排除多余参数。
- **JSON-LD**：全站注入 `Organization` + `WebSite (SearchAction)`；文章与评测页注入 `Article` + `BreadcrumbList`；具备真实问答模块的页面注入 `FAQPage`。
- **索引控制**：`404.astro` 强制 `noindex, follow`；XML Sitemap 仅包含真实存在且可索引的规范 URL。

## 3. 内容真实性与商业合规
- 严格使用 [src/data/airports.ts](../../src/data/airports.ts) 与真实项目资料。
- 严禁虚构搜索量、关键词难度、排名预测、测速数字、节点数量或官方资质。
- 商业推广链接必须使用 `rel="sponsored noopener noreferrer"` 并在页面显式披露推广关系。
- IndexNow 提交返回 `200 OK` 仅代表接口成功接收推送，不得表述为已被搜索引擎收录。
