import { getSortedPostsData } from '@/lib/blog';
import { siteUrl } from '@/lib/site';
import { caseStudies } from '@/lib/caseStudies';

export default function sitemap() {
    const posts = getSortedPostsData();

    return [
        {
            url: siteUrl,
            lastModified: new Date(),
            changeFrequency: 'weekly' as const,
            priority: 1,
        },
        {
            url: `${siteUrl}#about`,
            lastModified: new Date(),
            changeFrequency: 'monthly' as const,
            priority: 0.8,
        },
        {
            url: `${siteUrl}#projects`,
            lastModified: new Date(),
            changeFrequency: 'weekly' as const,
            priority: 0.9,
        },
        {
            url: `${siteUrl}#blog`,
            lastModified: new Date(),
            changeFrequency: 'weekly' as const,
            priority: 0.7,
        },
        {
            url: `${siteUrl}#contact`,
            lastModified: new Date(),
            changeFrequency: 'monthly' as const,
            priority: 0.6,
        },
        // Project case studies
        ...caseStudies.map((study) => ({
            url: `${siteUrl}/projects/${study.slug}`,
            lastModified: new Date(),
            changeFrequency: 'monthly' as const,
            priority: 0.8,
        })),
        // Individual blog posts
        ...posts.map((post) => ({
            url: `${siteUrl}/blog/${post.slug}`,
            lastModified: new Date(post.publishedAt),
            changeFrequency: 'monthly' as const,
            priority: 0.7,
        })),
    ];
}
