import type { Metadata } from 'next';
import { siteUrl } from '@/lib/site';

export const metadata: Metadata = {
    metadataBase: new URL(siteUrl),
    manifest: '/manifest.json',
    title: 'Tushar Kumar',
    description: 'Portfolio of Tushar Kumar — AI Engineer owning the Gen-AI layer of IRO at Ihiva.ai. Building agentic multi-LLM systems, event-driven backends, and secure multi-tenant platforms with Python, Rust, Go, TypeScript, FastAPI, NATS JetStream, and OpenTelemetry.',
    keywords: [
        'Tushar Kumar',
        'AI Engineer',
        'Gen-AI Engineer',
        'Ihiva.ai',
        'Agentic AI',
        'Multi-LLM Systems',
        'Python Backend Engineer',
        'FastAPI',
        'NATS JetStream',
        'OpenTelemetry',
        'Rust',
        'Go',
        'TypeScript',
    ],
    authors: [{ name: 'Tushar Kumar' }],
    creator: 'Tushar Kumar',
    alternates: {
        canonical: '/',
    },
    openGraph: {
        type: 'website',
        locale: 'en_US',
        url: siteUrl,
        siteName: 'Tushar Kumar Portfolio',
        title: 'Tushar Kumar | AI Engineer',
        description: 'AI Engineer building agentic multi-LLM systems, event-driven backends, and secure multi-tenant platforms.',
        images: [
            {
                url: '/opengraph-image',
                width: 1200,
                height: 630,
                alt: 'Tushar Kumar Portfolio',
            },
        ],
    },
    twitter: {
        card: 'summary_large_image',
        title: 'Tushar Kumar | AI Engineer',
        description: 'AI Engineer building agentic multi-LLM systems, event-driven backends, and secure multi-tenant platforms.',
        creator: '@the_name_Tushar',
        images: ['/opengraph-image'],
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
        },
    },
};
