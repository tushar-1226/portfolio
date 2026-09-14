'use client';

import {
    SiPython,
    SiJavascript,
    SiTypescript,
    SiPostgresql,
    SiHtml5,
    SiCss3,
    SiFastapi,
    SiDjango,
    SiFlask,
    SiReact,
    SiNextdotjs,
    SiNodedotjs,
    SiDocker,
    SiNixos,
    SiLinux,
    SiGit,
    SiRedis,
    SiMongodb,
    SiOpenai,
    SiHuggingface
} from 'react-icons/si';
import {
    HiCode,
    HiSparkles,
    HiShieldCheck,
    HiServer,
    HiChartBar,
    HiCurrencyDollar
} from 'react-icons/hi';
import { FaRobot, FaBrain, FaNetworkWired, FaAws } from 'react-icons/fa6';
import styles from './Skills.module.css';

// Exact technical skill categories from the user's list
const skillCategories = [
    {
        category: 'Language',
        skills: [
            { name: 'Python', icon: SiPython },
            { name: 'JavaScript', icon: SiJavascript },
            { name: 'TypeScript', icon: SiTypescript },
            { name: 'SQL', icon: SiPostgresql },
            { name: 'HTML', icon: SiHtml5 },
            { name: 'CSS', icon: SiCss3 }
        ]
    },
    {
        category: 'AI / LLM',
        skills: [
            { name: 'Agentic AI & Multi-Agent Systems (LangGraph)', icon: FaRobot },
            { name: 'LangChain', icon: HiSparkles },
            { name: 'LangFuse', icon: SiHuggingface },
            { name: 'Anthropic Claude API', icon: SiOpenai },
            { name: 'LLM Tool-Calling & Structured Output Enforcement', icon: HiCode },
            { name: 'Prompt Engineering', icon: HiSparkles },
            { name: 'LLM Pipeline Architecture', icon: FaBrain },
            { name: 'Embeddings & Semantic Search', icon: FaNetworkWired },
            { name: 'Advanced RAG & Hallucination Mitigation', icon: HiShieldCheck },
            { name: 'Fine-tuning Concepts (LoRA/PEFT)', icon: SiHuggingface },
            { name: 'ML Concepts', icon: FaRobot }
        ]
    },
    {
        category: 'Framework & Libraries',
        skills: [
            { name: 'FastAPI', icon: SiFastapi },
            { name: 'Django', icon: SiDjango },
            { name: 'Flask', icon: SiFlask },
            { name: 'React.js', icon: SiReact },
            { name: 'Next.js', icon: SiNextdotjs },
            { name: 'Node.js', icon: SiNodedotjs },
            { name: 'Pydantic', icon: HiCode },
            { name: 'REST API', icon: HiCode },
            { name: 'gRPC', icon: HiCode },
            { name: 'BeautifulSoup4', icon: SiPython }
        ]
    },
    {
        category: 'Infrastructure & DevOps',
        skills: [
            { name: 'Docker', icon: SiDocker },
            { name: 'AWS S3', icon: FaAws },
            { name: 'NixOS', icon: SiNixos },
            { name: 'Nix Flakes', icon: SiNixos },
            { name: 'Linux', icon: SiLinux },
            { name: 'Git', icon: SiGit }
        ]
    },
    {
        category: 'Database & Vector Stores',
        skills: [
            { name: 'PostgreSQL', icon: SiPostgresql },
            { name: 'Redis', icon: SiRedis },
            { name: 'MongoDB', icon: SiMongodb },
            { name: 'pgvector / Pinecone / Qdrant', icon: HiSparkles }
        ]
    },
    {
        category: 'Security & Architecture',
        skills: [
            { name: 'HMAC Authentication', icon: HiShieldCheck },
            { name: 'PII Hashing', icon: HiShieldCheck },
            { name: 'Zero-Trust Service Boundaries', icon: HiShieldCheck },
            { name: 'Chunk Integrity Validation', icon: HiShieldCheck },
            { name: 'Distributed Microservices', icon: HiServer }
        ]
    },
    {
        category: 'Observability & Tooling',
        skills: [
            { name: 'LangFuse (LLM tracing & evaluation)', icon: HiChartBar },
            { name: 'LLM Eval Pipelines', icon: HiChartBar },
            { name: 'Cost Monitoring', icon: HiCurrencyDollar },
            { name: 'AI Quality Scoring', icon: HiChartBar }
        ]
    }
];

export default function Skills() {
    return (
        <section id="skills" className={styles.skills}>
            <div className={styles.container}>
                <h2 className={styles.title}>
                    Technical Skills
                </h2>

                <div className={styles.grid}>
                    {skillCategories.map((cat, index) => (
                        <div
                            key={index}
                            className={styles.categoryCard}
                        >
                            <h3 className={styles.categoryTitle}>{cat.category}</h3>
                            <div className={styles.skillsList}>
                                {cat.skills.map((skill, skillIndex) => {
                                    const Icon = skill.icon;
                                    return (
                                        <div
                                            key={skillIndex}
                                            className={styles.skillIcon}
                                            title={skill.name}
                                        >
                                            <Icon size={20} className={styles.techLogo} />
                                            <span className={styles.skillName}>{skill.name}</span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
