import { NextResponse } from 'next/server';
import { getSortedPostsData } from '@/lib/blog';
import { siteUrl } from '@/lib/site';

const escapeXml = (value: string) => value.replace(/[<>&'"]/g, (character) => ({
  '<': '&lt;',
  '>': '&gt;',
  '&': '&amp;',
  "'": '&apos;',
  '"': '&quot;',
}[character] || character));

export async function GET() {
  const items = getSortedPostsData();

  const rssItems = items
    .map((post) => `
    <item>
      <title><![CDATA[${post.title}]]></title>
      <link>${siteUrl}/blog/${post.slug}</link>
      <guid isPermaLink="true">${siteUrl}/blog/${post.slug}</guid>
      <description><![CDATA[${post.description}]]></description>
      <pubDate>${escapeXml(new Date(post.publishedAt).toUTCString())}</pubDate>
    </item>`)
    .join('\n');

  const rss = `<?xml version="1.0" encoding="UTF-8"?>
  <rss version="2.0">
    <channel>
      <title>Tushar Portfolio Blog</title>
      <link>${siteUrl}</link>
      <description>Thoughts, tutorials, and research papers</description>
      ${rssItems}
    </channel>
  </rss>`;

  return new NextResponse(rss, {
    status: 200,
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 's-maxage=3600, stale-while-revalidate',
    },
  });
}
