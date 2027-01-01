'use client';

import Image from 'next/image';
import styles from './About.module.css';

export default function About() {
    return (
        <section id="about" className={styles.about}>
            <div className="spec-container">
                <div className={styles.sectionHeader}>
                    <span className={styles.sectionIndex}>01</span>
                    <h2 className={styles.sectionTitle}>About</h2>
                </div>

                <div className={styles.grid}>
                    <div className={styles.copy}>
                        <p>
                            I&apos;m an AI Engineer who builds reliable, observable, and tenant-safe Gen-AI systems. At <strong>Ihiva.ai</strong>, I work end to end across a five-service, event-driven platform in Python, Rust, Go, and TypeScript.
                        </p>
                        <p>
                            My day-to-day spans model routing and failover, evaluation golden sets, per-call token ledgers, prompt-injection defences, transactional outbox recovery, and OpenTelemetry tracing — making sure LLM outputs are grounded in real evidence and stay resilient under failure.
                        </p>
                        <p>
                            Before Ihiva.ai, I built Alactic AGI at Alactic Inc., turning multi-source web content and documents into quality-scored AI datasets at 95%+ accuracy while cutting curation time by 70%. I graduated with a B.Tech in Computer Science &amp; Engineering in 2026.
                        </p>
                    </div>

                    <div className={styles.photoWrap}>
                        <Image
                            src="/profile.jpg"
                            alt="Tushar Kumar — AI Engineer"
                            width={220}
                            height={260}
                            className={styles.photo}
                            quality={80}
                            sizes="(max-width: 640px) 160px, 220px"
                        />
                        <span className={styles.caption}>Gurgaon, India · 2026 grad</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
