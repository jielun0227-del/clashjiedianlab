import { getCollection } from 'astro:content';
import { entryPath, cleanId, isSectionIndex } from '../lib/routes';

function escapeXml(str: string) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export async function GET() {
  const siteUrl = 'https://clashjiedianlab.com';
  const blogEntries = (await getCollection('blog', ({ data }) => data.draft !== true))
    .filter((e) => !e.data.sectionIndex && !isSectionIndex(e.id) && entryPath(e) !== 'coupons')
    .map((e) => ({
      title: e.data.title ?? cleanId(e.id),
      description: e.data.description ?? '',
      link: `${siteUrl}/${entryPath(e)}/`,
      date: e.data.lastmod ?? e.data.date ?? new Date('2026-10-10')
    }));

  const wikiEntries = (await getCollection('wiki', ({ data }) => data.draft !== true).catch(() => []))
    .filter((e) => !e.data.sectionIndex && !isSectionIndex(e.id))
    .map((e) => ({
      title: e.data.title ?? cleanId(e.id),
      description: e.data.description ?? '',
      link: `${siteUrl}/wiki/${e.data.slug ?? cleanId(e.id)}/`,
      date: e.data.lastmod ?? e.data.date ?? new Date('2026-11-27')
    }));

  const compareEntries = (await getCollection('compare', ({ data }) => data.draft !== true).catch(() => []))
    .filter((e) => !e.data.sectionIndex && !isSectionIndex(e.id))
    .map((e) => ({
      title: e.data.title ?? cleanId(e.id),
      description: e.data.description ?? '',
      link: `${siteUrl}/compare/${e.data.slug ?? cleanId(e.id)}/`,
      date: e.data.lastmod ?? e.data.date ?? new Date('2026-11-27')
    }));

  const items = [...wikiEntries, ...compareEntries, ...blogEntries]
    .sort((a, b) => b.date.valueOf() - a.date.valueOf())
    .slice(0, 30);

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>极客网络实验室 · 跨境网络工具与节点实测指南</title>
    <link>${siteUrl}/</link>
    <description>专注跨境网络加速、机场深度测评、代理协议百科与客户端配置教程。</description>
    <language>zh-CN</language>
    <atom:link href="${siteUrl}/index.xml" rel="self" type="application/rss+xml" />
    ${items.map((item) => `<item>
      <title>${escapeXml(item.title)}</title>
      <link>${escapeXml(item.link)}</link>
      <guid>${escapeXml(item.link)}</guid>
      <pubDate>${item.date.toUTCString()}</pubDate>
      <description>${escapeXml(item.description)}</description>
    </item>`).join('\n    ')}
  </channel>
</rss>`;

  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
