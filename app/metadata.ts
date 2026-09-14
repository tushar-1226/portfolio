import type { Metadata } from 'next';
import { siteUrl } from '@/lib/site';

export const metadata: Metadata = {
    metadataBase: new URL(siteUrl),
    manifest: '/manifest.json',
    title: 'Tushar Kumar',
    description: 'Portfolio of Tushar Kumar - Python Backend Engineer specializing in AI, Machine Learning, and Full-Stack Development. Experienced in building scalable applications with Azure, OpenAI, Django, and Next.js.',
    keywords: [
        'Tushar Kumar',
        'Python Developer',
        'Backend Engineer',
        'AI Engineer',
        'Machine Learning',
        'Azure',
        'OpenAI',
        'Django',
        'Next.js',
        'Full Stack Developer',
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
        title: 'Tushar Kumar | Python Backend Engineer & AI/ML Enthusiast',
        description: 'Portfolio showcasing projects in AI, Machine Learning, and Full-Stack Development',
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
        title: 'Tushar Kumar | Python Backend Engineer',
        description: 'Portfolio showcasing projects in AI, Machine Learning, and Full-Stack Development',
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
