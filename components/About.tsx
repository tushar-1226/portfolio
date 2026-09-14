'use client';

import Image from 'next/image';
import styles from './About.module.css';

export default function About() {
    return (
        <section id="about" className={styles.about}>
            <div className={styles.container}>
                <h2 className={styles.title}>
                    About Me
                </h2>

                <div className={styles.content}>
                    <div className={styles.imageContainer}>
                        <Image
                            src="/profile.jpg"
                            alt="Tushar Kumar - Python Backend Engineer"
                            width={400}
                            height={600}
                            className={styles.profileImage}
                            quality={75}
                            sizes="(max-width: 768px) 100vw, 400px"
                            placeholder="blur"
                            blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDABQODxIPDRQSEBIXFRQYHjIhHhwcHj0sLiQySUBMS0dARkVQWnNiUFVtVkVGZIhlbXd7gYKBTmCNl4x9lnN+gXz/2wBDARUXFx4aHjshITt8U0ZTfHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHx8fHz/wAARCAAIAAoDASIAAhEBAxAQHw/8QAFQABAQAAAAAAAAAAAAAAAAAAAAb/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCdABmX/9k="
                        />
                    </div>

                    <div className={styles.text}>
                        <p className={styles.paragraph}>
                            I am a passionate Python developer with a strong focus on building robust, efficient, and scalable software solutions. With a keen eye for clean architecture and maintainable code, I transform complex ideas into reliable applications using Python and its modern ecosystems.
                        </p>
                        <p className={styles.paragraph}>
                            My journey in technology has been shaped by curiosity and a commitment to continuous learning. I specialize in developing backend systems, automation tools, data-driven applications, and APIs that are designed for performance, scalability, and long-term reliability.
                        </p>
                        <p className={styles.paragraph}>
                            Beyond development, I actively explore emerging technologies, contribute to open-source projects, and share insights with the developer community. I believe in writing code that not only works but is readable, testable, and built to evolve with changing requirements.
                        </p>

                        <div className={styles.stats}>
                            <div className={styles.stat}>
                                <h3>1+</h3>
                                <p>Years Experience</p>
                            </div>
                            <div className={styles.stat}>
                                <h3>5+</h3>
                                <p>Projects Completed</p>
                            </div>
                            <div className={styles.stat}>
                                <h3>AI + Backend</h3>
                                <p>Production-focused work</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
