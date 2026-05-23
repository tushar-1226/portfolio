'use client';

import Link from 'next/link';
import { HiDocument, HiExternalLink } from 'react-icons/hi';
import styles from './Blog.module.css';
import { BlogPost } from '@/lib/blog';

interface BlogProps {
    posts: BlogPost[];
}

export default function Blog({ posts }: BlogProps) {
    return (
        <section id="blog" className={styles.blog}>
            <div className={styles.container}>
                <h2 className={styles.title}>
                    Blog &amp; Research
                </h2>

                <p className={styles.subtitle}>
                    Thoughts, tutorials, and research papers
                </p>

                <div className={styles.notesGrid}>
                    {posts.map((post) => (
                        <Link key={post.slug} href={`/blog/${post.slug}`}>
                            <div className={`${styles.note} ${styles[post.color]}`}>
                                <div className={styles.notePin}></div>
                                <div className={styles.noteHeader}>
                                    <HiDocument size={20} />
                                    <span className={styles.noteType}>{post.type}</span>
                                </div>
                                <h3 className={styles.noteTitle}>{post.title}</h3>
                                <p className={styles.noteDate}>{post.date}</p>
                                <p className={styles.noteDescription}>{post.description}</p>
                                <div className={styles.noteFooter}>
                                    <HiExternalLink size={16} />
                                    <span>Read More</span>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
