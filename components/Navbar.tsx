'use client';

import { useState, useEffect } from 'react';
import { smoothScrollTo } from '@/utils/smoothScroll';
import { HiMenu, HiX } from 'react-icons/hi';
import ThemeToggle from './ThemeToggle';
import styles from './Navbar.module.css';

const navItems = [
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'blog', label: 'Writing' },
    { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('');

    useEffect(() => {
        const handleScroll = () => {
            const sections = navItems.map((item) => item.id);
            let current = '';
            for (const section of sections) {
                const element = document.getElementById(section);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    if (rect.top <= 140) {
                        current = section;
                    }
                }
            }
            setActiveSection(current);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleNavClick = (id: string) => {
        smoothScrollTo(id);
        setIsMobileMenuOpen(false);
    };

    return (
        <header className={styles.header}>
            <div className={styles.inner}>
                <button
                    type="button"
                    className={styles.brand}
                    onClick={() => smoothScrollTo('hero')}
                >
                    tushar<span className={styles.brandMuted}>.dev</span>
                </button>

                <nav className={styles.desktopNav} aria-label="Primary navigation">
                    {navItems.map((item) => (
                        <button
                            key={item.id}
                            type="button"
                            onClick={() => handleNavClick(item.id)}
                            className={`${styles.navLink} ${activeSection === item.id ? styles.active : ''}`}
                        >
                            {item.label}
                        </button>
                    ))}
                </nav>

                <div className={styles.actions}>
                    <ThemeToggle />
                    <button
                        type="button"
                        className={styles.mobileMenuButton}
                        onClick={() => setIsMobileMenuOpen((prev) => !prev)}
                        aria-label="Toggle menu"
                        aria-expanded={isMobileMenuOpen}
                        aria-controls="mobile-navigation"
                    >
                        {isMobileMenuOpen ? <HiX size={18} /> : <HiMenu size={18} />}
                    </button>
                </div>
            </div>

            {isMobileMenuOpen && (
                <div className={styles.mobileMenu} id="mobile-navigation">
                    {navItems.map((item) => (
                        <button
                            key={item.id}
                            type="button"
                            onClick={() => handleNavClick(item.id)}
                            className={`${styles.mobileNavLink} ${activeSection === item.id ? styles.active : ''}`}
                        >
                            {item.label}
                        </button>
                    ))}
                </div>
            )}
        </header>
    );
}
