import { siteName, siteUrl, socialLinks } from '@/lib/site';

export default function StructuredData() {
    const structuredData = {
        '@context': 'https://schema.org',
        '@type': 'Person',
        name: siteName,
        url: siteUrl,
        image: `${siteUrl}/profile.jpg`,
        sameAs: [
            socialLinks.github,
            socialLinks.linkedin,
            socialLinks.x,
        ],
        jobTitle: 'AI Engineer',
        worksFor: {
            '@type': 'Organization',
            name: 'Ihiva.ai',
        },
        description:
            'Python Backend Engineer specializing in AI, Machine Learning, and Full-Stack Development',
        knowsAbout: [
            'Python',
            'AI/ML',
            'Azure',
            'OpenAI',
            'Django',
            'FastAPI',
            'Next.js',
            'Backend Development',
        ],
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
    );
}
