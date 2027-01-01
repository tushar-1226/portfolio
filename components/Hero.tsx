'use client';

import { HiArrowRight, HiDownload } from 'react-icons/hi';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { toast } from 'sonner';
import { socialLinks } from '@/lib/site';
import styles from './Hero.module.css';

export default function Hero() {
    const handleResumeDownload = () => {
        const link = document.createElement('a');
        link.href = '/Latest_Resume_T.pdf';
        link.download = 'Tushar_Kumar_Resume.pdf';
        link.click();

        toast.success('Resume downloaded.', {
            description: 'Thanks for taking a look.',
            duration: 2800,
        });
    };

    return (
        <section id="hero" className={styles.hero}>
            <div className="spec-container">
                <div className={styles.status}>
                    <span className={styles.dot} aria-hidden="true" />
                    <span>AI Engineer · Ihiva.ai</span>
                </div>

                <h1 className={styles.name}>Tushar Kumar</h1>

                <p className={styles.lead}>
                    I own the Gen-AI layer of <strong>IRO</strong> — an agentic, multi-LLM analyst that answers business questions over spreadsheets and databases with checked figures and cited source rows.
                </p>

                <div className={styles.actions}>
                    <button
                        type="button"
                        className={styles.primaryButton}
                        onClick={() =>
                            document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
                        }
                    >
                        <span>View selected work</span>
                        <HiArrowRight size={15} aria-hidden="true" />
                    </button>

                    <button
                        type="button"
                        className={styles.secondaryButton}
                        onClick={handleResumeDownload}
                    >
                        <HiDownload size={15} aria-hidden="true" />
                        <span>Resume PDF</span>
                    </button>

                    <div className={styles.socials}>
                        <a
                            href={socialLinks.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.iconLink}
                            aria-label="GitHub"
                        >
                            <FaGithub size={16} />
                        </a>
                        <a
                            href={socialLinks.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.iconLink}
                            aria-label="LinkedIn"
                        >
                            <FaLinkedin size={16} />
                        </a>
                        <a
                            href={socialLinks.x}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.iconLink}
                            aria-label="X"
                        >
                            <FaXTwitter size={16} />
                        </a>
                    </div>
                </div>

                <div className={styles.metrics}>
                    <div className={styles.metric}>
                        <span className={styles.metricValue}>6 LLMs</span>
                        <span className={styles.metricLabel}>unified router, &lt;1 s failover</span>
                    </div>
                    <div className={styles.metric}>
                        <span className={styles.metricValue}>9,500+</span>
                        <span className={styles.metricLabel}>automated tests in CI</span>
                    </div>
                    <div className={styles.metric}>
                        <span className={styles.metricValue}>~10M rows</span>
                        <span className={styles.metricLabel}>tenant leak sealed in Rust</span>
                    </div>
                    <div className={styles.metric}>
                        <span className={styles.metricValue}>183 s → 73 s</span>
                        <span className={styles.metricLabel}>chaos-drill recovery</span>
                    </div>
                </div>
            </div>
        </section>
    );
}
