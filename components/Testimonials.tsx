'use client';

import styles from './Testimonials.module.css';

const testimonials = [
    {
        id: 1,
        name: 'Rishika Dhar',
        role: 'Human Resource Associate',
        company: 'Alactic Inc.',
        quote: 'Tushar is an exceptional Python developer with a deep understanding of AI/ML systems. His ability to architect scalable solutions and implement complex algorithms is truly impressive. He consistently delivers high-quality code that is both efficient and maintainable.',
    },
    {
        id: 2,
        name: 'Shubham Chaubey',
        role: 'AI Architect',
        company: 'Alactic Inc.',
        quote: 'Working with Tushar on our AI-powered analytics platform was a game-changer. His expertise in Azure cloud services and OpenAI integration helped us dramatically cut processing time. He’s a problem solver who brings innovative solutions to complex challenges.',
    },
    {
        id: 3,
        name: 'Rohan Mandal',
        role: 'Senior Software Developer',
        company: 'Iconiq Gifts',
        quote: 'Tushar’s contribution to our dataset creation platform was invaluable. He built robust backend systems that handle high request volume with strong reliability. His code reviews are thorough, and he mentored junior developers exceptionally well.',
    },
    {
        id: 4,
        name: 'Mridul Giri',
        role: 'Full Stack Developer',
        company: 'Team Skisha',
        quote: 'Tushar has a rare combination of technical brilliance and excellent communication skills. He translated complex technical requirements into practical solutions and always met deadlines. His dedication to code quality and best practices sets him apart.',
    },
];

export default function Testimonials() {
    return (
        <section id="testimonials" className={styles.section}>
            <div className="spec-container">
                <div className={styles.sectionHeader}>
                    <span className={styles.sectionIndex}>05</span>
                    <h2 className={styles.sectionTitle}>Endorsements</h2>
                </div>

                <div className={styles.grid}>
                    {testimonials.map((t) => (
                        <blockquote key={t.id} className={styles.card}>
                            <p className={styles.quote}>“{t.quote}”</p>
                            <footer className={styles.author}>
                                <span className={styles.name}>{t.name}</span>
                                <span className={styles.meta}>
                                    {t.role} · {t.company}
                                </span>
                            </footer>
                        </blockquote>
                    ))}
                </div>
            </div>
        </section>
    );
}
