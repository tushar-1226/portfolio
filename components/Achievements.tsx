'use client';

import { FaBrain, FaLaptopCode, FaGraduationCap, FaSchool } from 'react-icons/fa6';
import styles from './Achievements.module.css';

const achievements = [
    {
        id: 1,
        year: 'April 2026 - Present',
        icon: FaBrain,
        title: 'AI Engineer',
        organization: 'Ihiva.ai',
        description:
            'Currently working as an AI Engineer at Ihiva.ai, where I am responsible for developing and implementing AI Brain to enhance the company\'s products.',
    },
    {
        id: 2,
        year: '2025 (November - April)',
        icon: FaLaptopCode,
        title: 'Internship',
        organization: 'Alactic Inc.',
        description:
            'Developed Alactic AGI, an enterprise AI dataset creation platform that processes multi-source web content and documents with AI-powered quality analysis, enabling organizations to structure large-scale content with 95%+ accuracy rates.',
    },
    {
        id: 3,
        year: '2026',
        icon: FaGraduationCap,
        title: 'B.Tech in Computer Science & Engineering',
        organization: 'B.Tech in Computer Science and Engineering.',
        description:
            'Completed coursework in computer science, software engineering, and applied development.',
    },
    {
        id: 4,
        year: '2022 College Started',
        icon: FaSchool,
        title: 'College',
        organization: 'Global Institute of Technology & Management',
        description:
            'Started my college journey at GITM.',
    },
    {
        id: 5,
        year: '2021',
        icon: FaSchool,
        title: 'Completed Schooling',
        organization: 'S.R.V Public School',
        description:
            'Completed schooling with a percentage of 93% in Non-Medical Stream.',
    },
];

export default function Achievements() {
    return (
        <section id="achievements" className={styles.achievements}>
            <div className={styles.container}>
                <h2 className={styles.title}>
                    Achievements & Milestones
                </h2>

                <div className={styles.timeline}>
                    {achievements.map((achievement) => {
                        const Icon = achievement.icon;
                        return (
                            <div
                                key={achievement.id}
                                className={styles.timelineItem}
                            >
                                <div className={styles.year}>{achievement.year}</div>
                                <div className={styles.iconContainer}>
                                    <Icon size={24} />
                                </div>
                                <div className={styles.content}>
                                    <h3 className={styles.achievementTitle}>
                                        {achievement.title}
                                    </h3>
                                    <p className={styles.organization}>
                                        {achievement.organization}
                                    </p>
                                    <p className={styles.description}>
                                        {achievement.description}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
