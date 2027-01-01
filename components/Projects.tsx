'use client';

import { useState } from 'react';
import Link from 'next/link';
import { HiArrowUpRight, HiCodeBracket } from 'react-icons/hi2';
import styles from './Projects.module.css';

type Project = {
    id: number;
    title: string;
    description: string;
    metric?: string;
    tech: string[];
    github?: string;
    demo?: string;
    caseStudy?: string;
    featured: boolean;
    category: string[];
};

const projects: Project[] = [
    {
        id: -1,
        title: 'IRO — AI Analyst (Ihiva.ai)',
        description:
            'Agentic, multi-LLM analyst answering questions over company spreadsheets and databases with checked figures and cited source rows. 6-provider router, verified streaming, pen-test security, and chaos-tested recovery.',
        metric: '<1s failover · 9,500+ tests',
        tech: ['Python', 'FastAPI', 'NATS JetStream', 'ClickHouse', 'OpenTelemetry', 'Rust', 'Go'],
        caseStudy: 'iro-ai-analyst',
        featured: true,
        category: ['AI/ML', 'Python'],
    },
    {
        id: 0,
        title: 'Alactic AGI',
        description:
            'Enterprise AI dataset creation platform that processes multi-source web content and documents with AI-powered quality analysis and real-time scoring.',
        metric: '95%+ accuracy · 70% faster',
        tech: ['Python', 'Flask', 'Next.js', 'Azure Cosmos DB', 'Azure OpenAI'],
        demo: 'https://platform.alactic.io/',
        caseStudy: 'alactic-agi',
        featured: true,
        category: ['AI/ML', 'Python', 'Web Development'],
    },
    {
        id: 6,
        title: 'Alactic CRM',
        description:
            'Multi-tenant CRM unifying Meta Lead Ads, email, and sales pipelines with OAuth integrations and OpenAI-backed response assistance.',
        metric: 'Multi-tenant · Dockerized',
        tech: ['React', 'Node.js', 'Express', 'MongoDB', 'OpenAI', 'Docker'],
        demo: 'https://crm.alactic.io/login',
        caseStudy: 'alactic-crm',
        featured: true,
        category: ['Web Development', 'AI/ML'],
    },
    {
        id: 7,
        title: 'Hakeem Chatbot',
        description:
            'Fine-tuned GPT-4 assistant for a chiropractic clinic with Pandas training pipelines, MongoDB conversation persistence, and offline fallback.',
        metric: 'Fine-tuned GPT-4 · Fallback',
        tech: ['FastAPI', 'Python', 'OpenAI', 'MongoDB', 'Pandas'],
        demo: 'https://hakeemproduction.alactic.io/',
        caseStudy: 'hakeem-chatbot',
        featured: true,
        category: ['Web Development', 'AI/ML', 'Python'],
    },
    {
        id: 9,
        title: 'Scrapr',
        description:
            'High-throughput crawler for JavaScript-heavy websites with concurrent fetching and structured extraction of page content.',
        tech: ['Python'],
        featured: false,
        category: ['Python'],
    },
    {
        id: 2,
        title: 'Friday',
        description:
            'Personal AI assistant that learns usage habits, proactively suggests tasks and sends reminders; lazy-loads modules and keeps conversations encrypted and local where possible.',
        tech: ['Python', 'SQL', 'HTML', 'CSS', 'JavaScript'],
        github: 'https://github.com/tushar-1226/AGENT',
        demo: 'https://github.com/tushar-1226/AGENT',
        featured: false,
        category: ['AI/ML', 'Python'],
    },
    {
        id: 5,
        title: 'Selectify',
        description: 'Platform for interview preparation and live resume building.',
        tech: ['Next.js', 'MongoDB', 'JavaScript'],
        github: 'https://github.com/tushar-1226/Selectify',
        demo: 'https://selectify-puce.vercel.app/',
        featured: false,
        category: ['Web Development', 'AI/ML'],
    },
    {
        id: 1,
        title: 'Clarity Flow',
        description:
            'Real-time budget tracker with AI-powered insights, data visualization, and sentiment analysis.',
        tech: ['Next.js', 'Python', 'SQL'],
        github: 'https://github.com/tushar-1226/Clarity_Flow',
        demo: 'https://clarity-flow-puce.vercel.app/',
        featured: false,
        category: ['AI/ML', 'Python'],
    },
    {
        id: 8,
        title: 'NVG Bot',
        description:
            'GPT-4o-mini RAG chatbot for real estate with property search, web scraping, and PDF extraction.',
        tech: ['Flask', 'Python', 'MongoDB', 'OpenAI'],
        demo: 'https://adityadweller.alactic.io/',
        featured: false,
        category: ['Web Development', 'AI/ML', 'Python'],
    },
    {
        id: 3,
        title: 'Cyson Chatbot',
        description: 'Real-time WordPress chatbot with custom plugin integration.',
        tech: ['Next.js', 'Python', 'MongoDB', 'JavaScript'],
        demo: 'https://cysonproduction.alactic.io',
        featured: false,
        category: ['Web Development', 'AI/ML'],
    },
    {
        id: 4,
        title: 'True Asset Chatbot',
        description: 'Real-time WordPress chatbot with custom plugin integration.',
        tech: ['Next.js', 'Python', 'MongoDB', 'JavaScript'],
        demo: 'https://trueassetsproduction.alactic.io/',
        featured: false,
        category: ['Web Development', 'AI/ML'],
    },
];

const filters = ['All', 'AI/ML', 'Python', 'Web Development'];

export default function Projects() {
    const [activeFilter, setActiveFilter] = useState('All');

    const filtered = activeFilter === 'All'
        ? projects
        : projects.filter((p) => p.category.includes(activeFilter));

    const featured = filtered.filter((p) => p.featured);
    const others = filtered.filter((p) => !p.featured);

    return (
        <section id="projects" className={styles.projects}>
            <div className="spec-container">
                <div className={styles.headerRow}>
                    <div className={styles.sectionHeader}>
                        <span className={styles.sectionIndex}>03</span>
                        <h2 className={styles.sectionTitle}>Selected Work</h2>
                    </div>

                    <div className={styles.filters} role="tablist" aria-label="Filter projects">
                        {filters.map((filter) => (
                            <button
                                key={filter}
                                type="button"
                                className={`${styles.filterBtn} ${activeFilter === filter ? styles.activeFilter : ''}`}
                                onClick={() => setActiveFilter(filter)}
                                aria-pressed={activeFilter === filter}
                            >
                                {filter}
                            </button>
                        ))}
                    </div>
                </div>

                {featured.length > 0 && (
                    <div className={styles.featuredGrid}>
                        {featured.map((project) => (
                            <article key={project.id} className={styles.featuredCard}>
                                <div className={styles.cardTop}>
                                    <h3 className={styles.projectTitle}>
                                        {project.caseStudy ? (
                                            <Link href={`/projects/${project.caseStudy}`} className={styles.titleLink}>
                                                <span>{project.title}</span>
                                                <HiArrowUpRight size={15} aria-hidden="true" className={styles.arrow} />
                                            </Link>
                                        ) : (
                                            project.title
                                        )}
                                    </h3>
                                    {project.metric && (
                                        <span className={styles.metricBadge}>{project.metric}</span>
                                    )}
                                </div>

                                <p className={styles.description}>{project.description}</p>

                                <div className={styles.cardFooter}>
                                    <div className={styles.techRow}>
                                        {project.tech.slice(0, 5).map((t) => (
                                            <span key={t} className={styles.techTag}>{t}</span>
                                        ))}
                                        {project.tech.length > 5 && (
                                            <span className={styles.techMore}>+{project.tech.length - 5}</span>
                                        )}
                                    </div>

                                    <div className={styles.links}>
                                        {project.caseStudy && (
                                            <Link href={`/projects/${project.caseStudy}`} className={styles.actionLink}>
                                                Case study
                                            </Link>
                                        )}
                                        {project.github && (
                                            <a
                                                href={project.github}
                                                className={styles.actionLink}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >
                                                <HiCodeBracket size={14} aria-hidden="true" />
                                                <span>Code</span>
                                            </a>
                                        )}
                                        {project.demo && (
                                            <a
                                                href={project.demo}
                                                className={styles.actionLink}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >
                                                <span>Live</span>
                                                <HiArrowUpRight size={13} aria-hidden="true" />
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                )}

                {others.length > 0 && (
                    <div className={styles.otherBlock}>
                        <h3 className={styles.subTitle}>Other Projects</h3>
                        <div className={styles.otherList}>
                            {others.map((project) => (
                                <div key={project.id} className={styles.otherRow}>
                                    <div className={styles.otherInfo}>
                                        <span className={styles.otherTitle}>{project.title}</span>
                                        <span className={styles.otherDesc}>{project.description}</span>
                                    </div>
                                    <div className={styles.otherMeta}>
                                        <span className={styles.otherTech}>{project.tech.slice(0, 3).join(' · ')}</span>
                                        <div className={styles.otherLinks}>
                                            {project.github && (
                                                <a
                                                    href={project.github}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    aria-label={`${project.title} source code`}
                                                    className={styles.iconAction}
                                                >
                                                    <HiCodeBracket size={15} />
                                                </a>
                                            )}
                                            {project.demo && (
                                                <a
                                                    href={project.demo}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    aria-label={`${project.title} live link`}
                                                    className={styles.iconAction}
                                                >
                                                    <HiArrowUpRight size={15} />
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </section>
    );
}
