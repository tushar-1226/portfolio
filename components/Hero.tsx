'use client';

import { HiArrowDown } from 'react-icons/hi';
import { toast } from 'sonner';
import styles from './Hero.module.css';

export default function Hero() {
    const handleResumeDownload = () => {
        const link = document.createElement('a');
        link.href = '/Latest_Resume_T.pdf';
        link.download = 'Latest_Resume_T.pdf';
        link.click();

        toast.success('Resume downloaded successfully.', {
            description: 'Thank you for your interest!',
            duration: 3000,
        });
    };

    return (
        <section id="hero" className={styles.hero}>
            {/* Main Content */}
            <div className={styles.container}>
                {/* Glassmorphic Panel */}
                <div className={styles.glassPanel}>
                    {/* Small intro text */}
                    <h1 className={styles.title}>
                        Hello, I'm
                    </h1>

                    {/* Main name */}
                    <h2 className={styles.name}>
                        Tushar
                    </h2>

                    {/* Subtitle */}
                    <p className={styles.subtitle}>
                        Python Backend Engineer | AI/ML Enthusiast
                    </p>

                    {/* Description */}
                    <p className={styles.description}>
                        Artificial Intelligence, Machine Learning, and Algorithm Development
                    </p>
                </div>

                {/* Glass Buttons */}
                <div className={styles.cta}>
                    <button
                        className={styles.glassButton}
                        onClick={() =>
                            document
                                .getElementById('projects')
                                ?.scrollIntoView({ behavior: 'smooth' })
                        }
                    >
                        View My Work
                    </button>
                    <button
                        onClick={handleResumeDownload}
                        className={styles.glassButton}
                    >
                        Download Resume
                    </button>
                    <button
                        className={styles.glassButton}
                        onClick={() =>
                            document
                                .getElementById('contact')
                                ?.scrollIntoView({ behavior: 'smooth' })
                        }
                    >
                        Get In Touch
                    </button>
                </div>

                {/* Scroll Indicator */}
                <div className={styles.scrollIndicator}>
                    <HiArrowDown size={24} />
                </div>
            </div>
        </section>
    );
}
