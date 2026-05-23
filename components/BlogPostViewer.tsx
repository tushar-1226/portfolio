'use client';

import { useRouter } from 'next/navigation';
import { HiArrowLeft, HiCalendar, HiClock, HiDocument } from 'react-icons/hi';
import styles from './BlogPostViewer.module.css';
import { BlogPost } from '@/lib/blog';
import { ReactNode } from 'react';

interface BlogPostViewerProps {
    post: BlogPost;
    children: ReactNode;
}

export default function BlogPostViewer({ post, children }: BlogPostViewerProps) {
    const router = useRouter();

    return (
        <div className={styles.blogPost}>
            <div className={styles.container}>
                <button
                    className={styles.backButton}
                    onClick={() => router.push('/#blog')}
                >
                    <HiArrowLeft size={20} />
                    <span>Back to Blog</span>
                </button>

                <div className={styles.header}>
                    <div className={styles.metadata}>
                        <span className={`${styles.badge} ${styles[post.color]}`}>
                            <HiDocument size={16} />
                            {post.type}
                        </span>
                        <span className={styles.metaItem}>
                            <HiCalendar size={16} />
                            {post.date}
                        </span>
                        <span className={styles.metaItem}>
                            <HiClock size={16} />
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
                </div>

                <article className={styles.content}>
                    {children}
                </article>

                <div className={styles.footer}>
                    <button className={styles.backToTop} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                        Back to Top ↑
                    </button>
                </div>
            </div>
        </div>
    );
}
