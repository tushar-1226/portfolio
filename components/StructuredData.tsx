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
            'AI Engineer who owns the Gen-AI layer of IRO at Ihiva.ai — building agentic multi-LLM systems, event-driven backends, and secure multi-tenant platforms.',
        knowsAbout: [
            'AI Engineering',
            'Agentic Tool-Calling Loops',
            'Multi-Provider LLM Routing',
            'Python',
            'FastAPI',
            'NATS JetStream',
            'Protobuf',
            'PostgreSQL',
            'Redis',
            'ClickHouse',
            'OpenTelemetry',
            'Multi-Tenant Security',
            'Rust',
            'Go',
            'TypeScript',
        ],
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
    );
}
