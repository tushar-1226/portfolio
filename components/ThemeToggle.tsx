'use client';

import { HiSun, HiMoon } from 'react-icons/hi';
import { useTheme } from '@/contexts/ThemeContext';
import styles from './ThemeToggle.module.css';

export default function ThemeToggle() {
    const { theme, toggleTheme } = useTheme();

    return (
        <button
            className={styles.themeToggle}
            onClick={toggleTheme}
            aria-label="Toggle theme"
        >
            <div className={styles.icon}>
                {theme === 'dark' ? <HiMoon size={20} /> : <HiSun size={20} />}
            </div>
        </button>
    );
}
