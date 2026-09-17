import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { HiArrowLeft, HiExternalLink } from 'react-icons/hi';
import { caseStudies, getCaseStudy } from '@/lib/caseStudies';
import { siteName, siteUrl } from '@/lib/site';
import styles from './CaseStudy.module.css';

type Params = Promise<{ slug: string }>;

export const dynamicParams = false;

export function generateStaticParams() {
    return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
    const { slug } = await params;
    const study = getCaseStudy(slug);
    if (!study) return {};

    const title = `${study.title} case study`;
    const url = `${siteUrl}/projects/${study.slug}`;

    return {
        title,
        description: study.tagline,
        alternates: { canonical: url },
        openGraph: {
            type: 'article',
            url,
            title,
            description: study.tagline,
            ...(study.image && { images: [{ url: study.image.src, alt: study.image.alt, width: study.image.width, height: study.image.height }] }),
        },
        twitter: {
            card: 'summary_large_image',
            title,
            description: study.tagline,
            ...(study.image && { images: [study.image.src] }),
        },
    };
}

export default async function CaseStudyPage({ params }: { params: Params }) {
    const { slug } = await params;
    const study = getCaseStudy(slug);

    if (!study) {
        notFound();
    }

    const structuredData = {
        '@context': 'https://schema.org',
        '@type': 'CreativeWork',
        name: study.title,
        description: study.tagline,
        url: `${siteUrl}/projects/${study.slug}`,
        author: { '@type': 'Person', name: siteName, url: siteUrl },
        keywords: study.stack.join(', '),
        ...(study.image && { image: `${siteUrl}${study.image.src}` }),
    };

    const otherStudies = caseStudies.filter((other) => other.slug !== study.slug);

    return (
        <main className={styles.page}>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
            />
            <div className={styles.container}>
                <Link href="/#projects" className={styles.backLink}>
                    <HiArrowLeft size={20} aria-hidden="true" />
                    <span>Back to Projects</span>
                </Link>

                <header className={styles.header}>
                    <p className={styles.eyebrow}>Case study</p>
                    <h1 className={styles.title}>{study.title}</h1>
                    <p className={styles.tagline}>{study.tagline}</p>

                    <dl className={styles.facts}>
                        <div className={styles.fact}>
                            <dt>Role</dt>
                            <dd>{study.role}</dd>
                        </div>
                        <div className={styles.fact}>
                            <dt>Timeframe</dt>
                            <dd>{study.timeframe}</dd>
                        </div>
                    </dl>

                    <ul className={styles.stack} aria-label="Technologies used">
                        {study.stack.map((tech) => (
                            <li key={tech} className={styles.chip}>{tech}</li>
                        ))}
                    </ul>
                </header>

                {study.image && (
                    <figure className={styles.hero}>
                        <Image
                            src={study.image.src}
                            alt={study.image.alt}
                            width={study.image.width}
                            height={study.image.height}
                            sizes="(max-width: 800px) 100vw, 800px"
                            priority
                        />
                    </figure>
                )}

                <section className={styles.section} aria-labelledby="overview">
                    <h2 id="overview" className={styles.sectionTitle}>Overview</h2>
                    <p className={styles.summary}>{study.summary}</p>
                    <div className={styles.links}>
                        {study.links.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                className={styles.link}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <HiExternalLink size={18} aria-hidden="true" />
                                {link.label}
                            </a>
                        ))}
                    </div>
                </section>

                <section className={styles.section} aria-labelledby="problem">
                    <h2 id="problem" className={styles.sectionTitle}>The problem</h2>
                    <ul className={styles.list}>
                        {study.problem.map((item) => (
                            <li key={item}>{item}</li>
                        ))}
                    </ul>
                </section>

                <section className={styles.section} aria-labelledby="approach">
                    <h2 id="approach" className={styles.sectionTitle}>What I built</h2>
                    {study.approach.map((part) => (
                        <div key={part.heading}>
                            <h3 className={styles.subheading}>{part.heading}</h3>
                            {part.body.map((paragraph) => (
                                <p key={paragraph}>{paragraph}</p>
                            ))}
                        </div>
                    ))}
                </section>

                <section className={styles.section} aria-labelledby="outcomes">
                    <h2 id="outcomes" className={styles.sectionTitle}>Outcomes</h2>
                    <ul className={styles.outcomes}>
                        {study.outcomes.map((item) => (
                            <li key={item}>{item}</li>
                        ))}
                    </ul>
                </section>

                <nav className={styles.footerNav} aria-label="Other case studies">
                    <h2>More case studies</h2>
                    <ul>
                        {otherStudies.map((other) => (
                            <li key={other.slug}>
                                <Link href={`/projects/${other.slug}`}>{other.title}</Link>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </main>
    );
}
