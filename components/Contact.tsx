'use client';

import { useState, useCallback } from 'react';
import { HiMail, HiLocationMarker } from 'react-icons/hi';
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import styles from './Contact.module.css';
import { contactEmail, socialLinks } from '@/lib/site';

type ContactMethod = 'email' | 'whatsapp';

export default function Contact() {
    const [contactMethod, setContactMethod] = useState<ContactMethod>('email');
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        message: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

    const handleChange = useCallback((
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus('idle');

        try {
            if (contactMethod === 'whatsapp') {
                // WhatsApp redirect with pre-filled message
                const phoneNumber = '917668839824'; // Replace with your WhatsApp number
                const text = `Hello! I'm ${formData.name}.\n\n${formData.message}\n\nYou can reach me at: ${formData.email || formData.phone}`;
                const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;
                window.open(whatsappUrl, '_blank');

                setSubmitStatus('success');
                setFormData({ name: '', email: '', phone: '', message: '' });
                setTimeout(() => setSubmitStatus('idle'), 5000);
                setIsSubmitting(false);
                return;
            }

            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    ...formData,
                    method: contactMethod,
                    website: '',
                }),
            });

            if (response && response.ok) {
                setSubmitStatus('success');
                setFormData({ name: '', email: '', phone: '', message: '' });
                setTimeout(() => setSubmitStatus('idle'), 5000);
            } else {
                const errorData = response ? await response.json() : null;
                console.error('Form submission failed:', errorData);
                setSubmitStatus('error');
            }
        } catch (error) {
            console.error('Form submission error:', error);
            setSubmitStatus('error');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="contact" className={styles.contact}>
            <div className="spec-container">
                <div className={styles.sectionHeader}>
                    <span className={styles.sectionIndex}>07</span>
                    <h2 className={styles.sectionTitle}>Contact</h2>
                </div>

                <div className={styles.content}>
                    <div className={styles.info}>
                        <h3 className={styles.infoTitle}>Let's Connect</h3>
                        <p className={styles.infoText}>
                            I'm always open to new opportunities, collaborations, and
                            interesting projects. Feel free to reach out!
                        </p>

                        <div className={styles.contactDetails}>
                            <div className={styles.contactItem}>
                                <HiMail size={24} />
                                <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
                            </div>
                            <div className={styles.contactItem}>
                                <HiLocationMarker size={24} />
                                <span>Gurgaon, Haryana</span>
                            </div>
                        </div>

                        <div className={styles.socials}>
                            <a
                                href={socialLinks.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.socialLink}
                                aria-label="Tushar Kumar on GitHub"
                            >
                                <FaGithub size={24} />
                            </a>
                            <a
                                href={socialLinks.linkedin}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.socialLink}
                                aria-label="Tushar Kumar on LinkedIn"
                            >
                                <FaLinkedin size={24} />
                            </a>
                            <a
                                href={socialLinks.x}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={styles.socialLink}
                                aria-label="Tushar Kumar on X"
                            >
                                <FaXTwitter size={24} />
                            </a>
                        </div>
                    </div>

                    <form className={styles.form} onSubmit={handleSubmit}>
                        {/* Contact Method Toggle */}
                        <div className={styles.toggleContainer}>
                            <button
                                type="button"
                                className={`${styles.toggleButton} ${contactMethod === 'email' ? styles.active : ''}`}
                                onClick={() => setContactMethod('email')}
                            >
                                <HiMail size={20} />
                                <span>Email</span>
                            </button>
                            <button
                                type="button"
                                className={`${styles.toggleButton} ${contactMethod === 'whatsapp' ? styles.active : ''}`}
                                onClick={() => setContactMethod('whatsapp')}
                            >
                                <FaWhatsapp size={20} />
                                <span>WhatsApp</span>
                            </button>
                        </div>

                        <div className={styles.formGroup}>
                            <label htmlFor="name" className={styles.label}>
                                Name
                            </label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                className={styles.input}
                                placeholder="Your name"
                                maxLength={100}
                            />
                        </div>

                        {contactMethod === 'email' ? (
                            <div className={styles.formGroup}>
                                <label htmlFor="email" className={styles.label}>
                                    Email
                                </label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className={styles.input}
                                placeholder="your.email@example.com"
                                maxLength={254}
                                />
                            </div>
                        ) : (
                            <div className={styles.formGroup}>
                                <label htmlFor="phone" className={styles.label}>
                                    Phone Number (Optional)
                                </label>
                                <input
                                    type="tel"
                                    id="phone"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className={styles.input}
                                placeholder="+91 1234567890"
                                maxLength={40}
                                />
                            </div>
                        )}

                        <div className={styles.formGroup}>
                            <label htmlFor="message" className={styles.label}>
                                Message
                            </label>
                            <textarea
                                id="message"
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                required
                                rows={5}
                                className={styles.textarea}
                                placeholder="Your message..."
                                maxLength={5000}
                            />
                        </div>

                        <button
                            type="submit"
                            className={styles.submitButton}
                            disabled={isSubmitting}
                        >
                            {isSubmitting
                                ? (contactMethod === 'whatsapp' ? 'Opening WhatsApp...' : 'Sending...')
                                : (contactMethod === 'whatsapp' ? 'Continue to WhatsApp' : 'Send Message')
                            }
                        </button>

                        {submitStatus === 'success' && (
                            <p className={styles.successMessage} role="status" aria-live="polite">
                                ✓ {contactMethod === 'whatsapp'
                                    ? 'WhatsApp opened! Continue the conversation there.'
                                    : "Message sent successfully! I'll get back to you soon."}
                            </p>
                        )}
                        {submitStatus === 'error' && (
                            <p className={styles.errorMessage} role="alert">
                                ✗ Failed to send. Please {contactMethod === 'whatsapp'
                                    ? 'contact via WhatsApp at +91 7668839824'
                                    : `email ${contactEmail} directly`}.
                            </p>
                        )}
                    </form>
                </div>
            </div>
        </section>
    );
}
