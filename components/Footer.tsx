'use client';

import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { socialLinks } from '@/lib/site';
import styles from './Footer.module.css';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={`spec-container ${styles.inner}`}>
                <p className={styles.copy} suppressHydrationWarning>
                    © {new Date().getFullYear()} Tushar Kumar
                </p>

                <div className={styles.links}>
                    <a href="#experience">Experience</a>
                    <a href="#projects">Work</a>
                    <a href="#blog">Writing</a>
                    <a href="/rss.xml">RSS</a>
                </div>

                <div className={styles.socials}>
                    <a
                        href={socialLinks.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub"
                        className={styles.socialLink}
                    >
                        <FaGithub size={15} />
                    </a>
                    <a
                        href={socialLinks.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                        className={styles.socialLink}
                    >
                        <FaLinkedin size={15} />
                    </a>
                    <a
                        href={socialLinks.x}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="X"
                        className={styles.socialLink}
                    >
                        <FaXTwitter size={15} />
                    </a>
                </div>
            </div>
        </footer>
    );
}
