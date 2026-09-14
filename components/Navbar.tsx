'use client';

import { useState, useEffect } from 'react';
import { smoothScrollTo } from '@/utils/smoothScroll';
import { HiMenu, HiX, HiSparkles } from 'react-icons/hi';
import ThemeToggle from './ThemeToggle';
import styles from './Navbar.module.css';

const navItems = [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'achievements', label: 'Achievements' },
    { id: 'blog', label: 'Blog' },
    { id: 'contact', label: 'Contact' },
];

const scrolledNavItems = [
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'achievements', label: 'Achievements' },
    { id: 'blog', label: 'Blog' },
    { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('hero');

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 100);

            // Update active section based on scroll position
            const sections = navItems.map((item) => item.id);
            for (const section of sections) {
                const element = document.getElementById(section);
                if (element) {
                    const rect = element.getBoundingClientRect();
                    if (rect.top <= 100 && rect.bottom >= 100) {
                        setActiveSection(section);
                        break;
                    }
                }
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleNavClick = (id: string) => {
        smoothScrollTo(id);
        setIsMobileMenuOpen(false);
    };

    return (
        <nav className={`${styles.navbar} ${isScrolled ? styles.scrolled : ''}`}>
            {!isScrolled ? (
                // Initial State - Full Navbar
                <div className={styles.fullNavbar}>
                    <div className={styles.container}>
                        {/* Left Section - Logo & Navigation */}
                        <div className={styles.leftSection}>
                            <button
                                type="button"
                                className={styles.logo}
                                onClick={() => handleNavClick('hero')}
                            >
                                <span className={styles.logoText}>Portfolio</span>
                                <HiSparkles className={styles.logoIcon} />
                            </button>

                            {/* Desktop Navigation Links */}
                            <ul className={styles.navList}>
                                {navItems.slice(1, 6).map((item) => (
                                    <li key={item.id}>
                                        <button
                                            onClick={() => handleNavClick(item.id)}
                                            className={`${styles.navLink} ${activeSection === item.id ? styles.active : ''
                                                }`}
                                        >
                                            {item.label}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Right Section - CTAs */}
                        <div className={styles.rightSection}>
                            <button
                                onClick={() => handleNavClick('contact')}
                                className={styles.ctaPrimary}
                            >
                                <HiSparkles size={16} />
                                Get in Touch
                            </button>
                            <ThemeToggle />
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            className={styles.mobileMenuButton}
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            aria-label="Toggle menu"
                            aria-expanded={isMobileMenuOpen}
                            aria-controls="mobile-navigation"
                        >
                            {isMobileMenuOpen ? <HiX size={24} /> : <HiMenu size={24} />}
                        </button>
                    </div>
                </div>
            ) : (
                // Scrolled State - Centered Pill Navigation
                <div className={styles.scrolledNavbar}>
                    <div className={styles.pillContainer}>
                        {scrolledNavItems.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => handleNavClick(item.id)}
                                className={`${styles.pillButton} ${activeSection === item.id ? styles.pillActive : ''
                                    }`}
                            >
                                {item.label}
                            </button>
                        ))}
                    </div>

                    {/* Theme Toggle on Right */}
                    <div className={styles.scrolledThemeToggle}>
                        <ThemeToggle />
                    </div>
                </div>
            )}

            {/* Mobile Menu */}
            {isMobileMenuOpen && !isScrolled && (
                <div className={styles.mobileMenu} id="mobile-navigation">
                    <ul className={styles.mobileNavList}>
                        {navItems.map((item) => (
                            <li key={item.id}>
                                <button
                                    onClick={() => handleNavClick(item.id)}
                                    className={`${styles.mobileNavLink} ${activeSection === item.id ? styles.active : ''
                                        }`}
                                >
                                    {item.label}
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            )}
        </nav>
    );
}
