'use client';

import Link from 'next/link';
import { HiArrowLeft, HiCalendar, HiClock } from 'react-icons/hi';
import styles from './BlogPostViewer.module.css';
import { BlogPost } from '@/lib/blog';
import { ReactNode } from 'react';

interface BlogPostViewerProps {
    post: BlogPost;
    children: ReactNode;
}

export default function BlogPostViewer({ post, children }: BlogPostViewerProps) {
    return (
        <div className={styles.blogPost}>
            <div className={styles.container}>
                <Link href="/#blog" className={styles.backButton}>
                    <HiArrowLeft size={16} aria-hidden="true" />
                    <span>Back to Writing</span>
                </Link>

                <header className={styles.header}>
                    <div className={styles.metadata}>
                        <span className={styles.badge}>{post.type}</span>
                        <span className={styles.metaItem}>
                            <HiCalendar size={14} aria-hidden="true" />
                            {post.date}
                        </span>
                        <span className={styles.metaItem}>
                            <HiClock size={14} aria-hidden="true" />
                            {post.readTime}
                        </span>
                    </div>

                    <h1 className={styles.title}>{post.title}</h1>
                    <p className={styles.description}>{post.description}</p>

                    <div className={styles.tags}>
                        {post.tags.map((tag) => (
                            <span key={tag} className={styles.tag}>
                                {tag}
                            </span>
                        ))}
                    </div>
                </header>

                <article className={styles.content}>
                    {children}
                </article>

                <footer className={styles.footer}>
                    <button
                        type="button"
                        className={styles.backToTop}
                        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    >
                        Back to top ↑
                    </button>
                </footer>
            </div>
        </div>
    );
}
