'use client';

import Link from 'next/link';
import { HiHome, HiArrowLeft } from 'react-icons/hi';
import styles from './not-found.module.css';

export default function NotFound() {
    return (
        <div className={styles.container}>
            <div className={styles.content}>
                <h1 className={styles.title}>
                    Arey Shitt!
                </h1>

                <h2 className={styles.subtitle}>
                    Abhi bnaya nhi h maine sorry!
                </h2>

                <p className={styles.description}>
                    Bhai kaam boht hai im sorry, lekin jaldi se bnaaungaa
                </p>

                <div className={styles.buttons}>
                    <Link href="/" className={styles.homeButton}>
                        <HiHome size={20} />
                        <span>Go Home</span>
                    </Link>

                    <button onClick={() => window.history.back()} className={styles.backButton}>
                        <HiArrowLeft size={20} />
                        <span>Go Back</span>
                    </button>
                </div>

                <div className={styles.glitch}>
                    404
                </div>
            </div>
        </div>
    );
}
