'use client';

import styles from './Achievements.module.css';

const experience = [
    {
        id: 'ihiva',
        role: 'AI Engineer — Owner, Gen-AI layer of IRO',
        company: 'Ihiva.ai',
        period: 'Apr 2026 – Present',
        stack: 'Python · FastAPI · asyncio · NATS JetStream · Protobuf · PostgreSQL · Redis · ClickHouse · Prometheus · OpenTelemetry · Rust · Go',
        bullets: [
            {
                label: 'Agentic analyst',
                text: 'Built IRO’s tool-calling agent over Excel workbooks and databases with typed, tenant-scoped SQL tools, evidence verification before display, cited source rows, and verified token streaming.',
            },
            {
                label: 'Model-agnostic LLM layer',
                text: 'Unified 6 providers (DeepSeek, OpenAI, Gemini, Anthropic, Kimi, Ollama) behind one router with per-adapter contract tests, region pinning, <1 s failover, and a socket-verified local-only mode.',
            },
            {
                label: 'Cost & usage',
                text: 'Shipped a per-call token ledger (tenant, workspace, user, feature, cache hits), per-question budgets, and Prometheus spend-anomaly alerts; traced every question end to end including the Rust API gateway.',
            },
            {
                label: 'Multi-tenant security',
                text: 'Added PII/secret redaction, file prompt-injection defences, audited refusals, and PII-free dead letters (Python & Rust); closed 7 tenant-scope escapes in the Rust SQL engine (~10M-row probe now returns none).',
            },
            {
                label: 'Reliability under failure',
                text: 'Event-driven core on NATS JetStream with versioned Protobuf contracts and saga + transactional outbox; chaos drills cut recovery from a 183 s timeout to a full answer in 73 s.',
            },
            {
                label: 'Quality & observability',
                text: 'Frozen 113-case golden set, 9,500+ automated tests, 85% diff-coverage CI gate, 40 evidence-linked product claims, and OpenTelemetry spans per turn/tool call.',
            },
        ],
    },
    {
        id: 'alactic',
        role: 'Software Engineering Intern — AlacticAGI',
        company: 'Alactic Inc.',
        period: 'Nov 2025 – Apr 2026',
        stack: 'Python · Flask · Next.js · Azure Cosmos DB · Azure Blob Storage · Azure OpenAI · BeautifulSoup4 · Socket.IO',
        bullets: [
            {
                label: 'Dataset platform',
                text: 'Developed Alactic AGI to process multi-source web content and documents with AI-powered quality analysis, structuring large-scale content at 95%+ accuracy.',
            },
            {
                label: 'Processing engine',
                text: 'Built a real-time scoring and adaptive filtering engine that automated manual curation, cutting content processing time by 70% with Azure Marketplace integration.',
            },
        ],
    },
];

const education = [
    {
        title: 'B.Tech in Computer Science & Engineering',
        institution: 'Global Institute of Technology & Management',
        period: '2022 – 2026',
    },
    {
        title: 'Senior Secondary (Non-Medical) — 93%',
        institution: 'S.R.V Public School',
        period: '2021',
    },
];

export default function Achievements() {
    return (
        <section id="experience" className={styles.section}>
            <div className="spec-container">
                <div className={styles.sectionHeader}>
                    <span className={styles.sectionIndex}>02</span>
                    <h2 className={styles.sectionTitle}>Experience</h2>
                </div>

                <div className={styles.list}>
                    {experience.map((item) => (
                        <article key={item.id} className={styles.entry}>
                            <div className={styles.entryTop}>
                                <div>
                                    <h3 className={styles.role}>{item.role}</h3>
                                    <p className={styles.company}>{item.company}</p>
                                </div>
                                <span className={styles.period}>{item.period}</span>
                            </div>

                            <p className={styles.stack}>{item.stack}</p>

                            <ul className={styles.bullets}>
                                {item.bullets.map((bullet) => (
                                    <li key={bullet.label}>
                                        <strong>{bullet.label}:</strong> {bullet.text}
                                    </li>
                                ))}
                            </ul>
                        </article>
                    ))}
                </div>

                <div className={styles.educationBlock}>
                    <h3 className={styles.subTitle}>Education</h3>
                    <div className={styles.eduList}>
                        {education.map((edu) => (
                            <div key={edu.title} className={styles.eduRow}>
                                <div>
                                    <p className={styles.eduTitle}>{edu.title}</p>
                                    <p className={styles.eduInstitution}>{edu.institution}</p>
                                </div>
                                <span className={styles.period}>{edu.period}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
