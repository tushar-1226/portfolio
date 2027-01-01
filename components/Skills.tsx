'use client';

import styles from './Skills.module.css';

const skillGroups = [
    {
        category: 'Languages',
        items: ['Python', 'TypeScript', 'JavaScript', 'SQL', 'Rust (production fixes)', 'Go (production fixes)'],
    },
    {
        category: 'AI / LLM',
        items: [
            'Agentic tool-calling loops',
            'Multi-provider LLM routing & failover',
            'Structured output',
            'Verified streaming',
            'LLM evaluation (golden sets, benchmarks)',
            'Prompt-injection defence',
            'RAG & embeddings',
            'LangGraph',
            'LangChain',
            'LangFuse',
            'Anthropic',
            'OpenAI',
            'Gemini',
            'DeepSeek',
        ],
    },
    {
        category: 'Backend & Data',
        items: [
            'FastAPI',
            'Pydantic',
            'asyncio',
            'NATS JetStream',
            'Protobuf',
            'gRPC',
            'REST',
            'PostgreSQL',
            'pgvector',
            'Redis',
            'ClickHouse',
            'Qdrant',
            'MongoDB',
        ],
    },
    {
        category: 'Infrastructure & Quality',
        items: [
            'Docker',
            'Nix / NixOS',
            'Linux',
            'GitHub Actions',
            'pytest',
            'Prometheus',
            'OpenTelemetry',
            'Playwright',
            'AWS S3',
            'Git',
        ],
    },
    {
        category: 'Security & Architecture',
        items: [
            'Multi-tenant isolation',
            'PII & secret redaction',
            'Event-driven microservices',
            'Saga / transactional outbox',
            'Chaos & DR drills',
            'Pen-test preparation',
        ],
    },
];

export default function Skills() {
    return (
        <section id="skills" className={styles.skills}>
            <div className="spec-container">
                <div className={styles.sectionHeader}>
                    <span className={styles.sectionIndex}>04</span>
                    <h2 className={styles.sectionTitle}>Technical Stack</h2>
                </div>

                <div className={styles.table}>
                    {skillGroups.map((group) => (
                        <div key={group.category} className={styles.row}>
                            <div className={styles.label}>{group.category}</div>
                            <div className={styles.items}>
                                {group.items.map((item) => (
                                    <span key={item} className={styles.tag}>{item}</span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
