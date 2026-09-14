'use client';

import { FaGithub, FaLinkedin, FaHeart } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import styles from './Footer.module.css';
import { socialLinks } from '@/lib/site';

export default function Footer() {
    return (
        <footer className={styles.footer}>
            <div className={styles.container}>
                <div className={styles.content}>
                    <div className={styles.brand}>
                        <h3 className={styles.brandName}>Portfolio</h3>
                        <p className={styles.tagline}>
                            Created by Tushar with <FaHeart className={styles.heartIcon} />
                        </p>
                    </div>

                    <div className={styles.links}>
                        <h4 className={styles.linksTitle}>Quick Links</h4>
                        <ul className={styles.linksList}>
                            <li>
                                <a href="#about">About</a>
                            </li>
                            <li>
                                <a href="#projects">Projects</a>
                            </li>
                            <li>
                                <a href="#achievements">Achievements</a>
                            </li>
                            <li>
                                <a href="#blog">Blog</a>
                            </li>
                            <li>
                                <a href="#contact">Contact</a>
                            </li>
                        </ul>
                    </div>

                    <div className={styles.socials}>
                        <h4 className={styles.socialsTitle}>Connect</h4>
                        <div className={styles.socialLinks}>
                            <a
                                href={socialLinks.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.socialLink}
                                aria-label="Tushar Kumar on GitHub"
                            >
                                <FaGithub size={20} />
                            </a>
                            <a
                                href={socialLinks.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.socialLink}
                                aria-label="Tushar Kumar on LinkedIn"
                            >
                                <FaLinkedin size={20} />
                            </a>
                            <a
                                href={socialLinks.x}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.socialLink}
                                aria-label="Tushar Kumar on X"
                            >
                                <FaXTwitter size={20} />
                            </a>
                        </div>
                    </div>
                </div>

                <div className={styles.bottom}>
                    <p className={styles.copyright} suppressHydrationWarning>
                        © {new Date().getFullYear()} Tushar. All rights reserved.
                    </p>
                </div>

            </div>
        </footer>
    );
}
