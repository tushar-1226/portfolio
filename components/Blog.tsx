'use client';

import Link from 'next/link';
import { HiArrowUpRight } from 'react-icons/hi2';
import { BlogPost } from '@/lib/blog';
import styles from './Blog.module.css';

interface BlogProps {
    posts: BlogPost[];
}

export default function Blog({ posts }: BlogProps) {
    return (
        <section id="blog" className={styles.blog}>
            <div className="spec-container">
                <div className={styles.headerRow}>
                    <div className={styles.sectionHeader}>
                        <span className={styles.sectionIndex}>06</span>
                        <h2 className={styles.sectionTitle}>Writing</h2>
                    </div>
                    <span className={styles.note}>Guides &amp; research notes (Hinglish)</span>
                </div>

                <div className={styles.list}>
                    {posts.map((post) => (
                        <Link key={post.slug} href={`/blog/${post.slug}`} className={styles.row}>
                            <div className={styles.main}>
                                <h3 className={styles.title}>{post.title}</h3>
                                <p className={styles.description}>{post.description}</p>
                            </div>
                            <div className={styles.meta}>
                                <span className={styles.date}>{post.date}</span>
                                <span className={styles.readTime}>{post.readTime}</span>
                                <HiArrowUpRight size={15} className={styles.arrow} aria-hidden="true" />
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
