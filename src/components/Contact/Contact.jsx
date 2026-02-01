import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
    FiMail,
    FiLinkedin,
    FiGithub,
    FiMapPin,
    FiSend,
    FiCheck,
    FiAlertCircle
} from 'react-icons/fi';
import './Contact.css';

const socialLinks = [
    { icon: FiMail, label: 'Email', href: 'mailto:hariprasath.p79@gmail.com', color: '#EA4335' },
    { icon: FiLinkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/hari-prasath-0b2961215/', color: '#0A66C2' },
    { icon: FiGithub, label: 'GitHub', href: 'https://github.com/hariprasath761', color: '#000000' },

];

const Contact = () => {
    const [ref, inView] = useInView({
        threshold: 0.1,
        triggerOnce: true,
    });

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const [formStatus, setFormStatus] = useState({
        submitting: false,
        success: false,
        error: false,
        message: ''
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setFormStatus({ submitting: true, success: false, error: false, message: '' });

        try {
            // Create mailto link with form data
            const subject = encodeURIComponent(formData.subject || 'Portfolio Contact');
            const body = encodeURIComponent(
                `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
            );

            // Open default email client
            window.location.href = `mailto:hariprasath.p79@gmail.com?subject=${subject}&body=${body}`;

            // Show success message
            setFormStatus({
                submitting: false,
                success: true,
                error: false,
                message: 'Email client opened! Your message is ready to send.'
            });

            // Reset form after 3 seconds
            setTimeout(() => {
                setFormData({ name: '', email: '', subject: '', message: '' });
                setFormStatus({ submitting: false, success: false, error: false, message: '' });
            }, 3000);

        } catch (error) {
            setFormStatus({
                submitting: false,
                success: false,
                error: true,
                message: 'Something went wrong. Please try again or email directly.'
            });
        }
    };

    return (
        <section id="contact" className="contact-section" ref={ref}>
            <div className="contact-container">
                {/* Background Elements */}
                <div className="contact-bg-shapes">
                    <div className="contact-shape shape-1" />
                    <div className="contact-shape shape-2" />
                </div>

                <div className="contact-content">
                    <motion.div
                        className="contact-info"
                        initial={{ opacity: 0, x: -50 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6 }}
                    >
                        <h2>
                            Let's Build Something{' '}
                            <span className="gradient-text">Amazing</span>
                        </h2>
                        <p>
                            Have a project in mind? Let's turn your ideas into reality.
                            Get in touch and let's discuss how I can help bring your vision to life.
                        </p>

                        <div className="contact-details">
                            <div className="contact-item">
                                <div className="contact-item-icon">
                                    <FiMail />
                                </div>
                                <div>
                                    <span className="contact-item-label">Email</span>
                                    <a href="mailto:hariprasath.p79@gmail.com">hariprasath.p79@gmail.com</a>
                                </div>
                            </div>
                            <div className="contact-item">
                                <div className="contact-item-icon">
                                    <FiMapPin />
                                </div>
                                <div>
                                    <span className="contact-item-label">Location</span>
                                    <span>Coimbatore, India</span>
                                </div>
                            </div>
                        </div>

                        <div className="social-links">
                            {socialLinks.map((link, index) => (
                                <motion.a
                                    key={index}
                                    href={link.href}
                                    className="social-link"
                                    title={link.label}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={inView ? { opacity: 1, y: 0 } : {}}
                                    transition={{ delay: 0.2 + index * 0.1 }}
                                    whileHover={{
                                        scale: 1.15,
                                        y: -5,
                                        backgroundColor: link.color,
                                        borderColor: link.color,
                                    }}
                                    whileTap={{ scale: 0.95 }}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <link.icon size={22} />
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        className="contact-form-container"
                        initial={{ opacity: 0, x: 50 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.2 }}
                    >
                        <form className="contact-form" onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label htmlFor="name">Your Name</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    placeholder="John Doe"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    disabled={formStatus.submitting}
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="email">Email Address</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    placeholder="john@example.com"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    disabled={formStatus.submitting}
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="subject">Subject</label>
                                <input
                                    type="text"
                                    id="subject"
                                    name="subject"
                                    placeholder="Project Discussion"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    disabled={formStatus.submitting}
                                />
                            </div>
                            <div className="form-group">
                                <label htmlFor="message">Message</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    rows="5"
                                    placeholder="Tell me about your project..."
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    disabled={formStatus.submitting}
                                />
                            </div>

                            {/* Status Messages */}
                            {formStatus.success && (
                                <motion.div
                                    className="form-message success"
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                >
                                    <FiCheck /> {formStatus.message}
                                </motion.div>
                            )}
                            {formStatus.error && (
                                <motion.div
                                    className="form-message error"
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                >
                                    <FiAlertCircle /> {formStatus.message}
                                </motion.div>
                            )}

                            <motion.button
                                type="submit"
                                className="btn btn-primary submit-btn"
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                disabled={formStatus.submitting}
                            >
                                {formStatus.submitting ? 'Sending...' : 'Send Message'}
                                <FiSend />
                            </motion.button>
                        </form>
                    </motion.div>
                </div>
            </div>

            {/* Footer */}
            <footer className="footer">
                <div className="footer-content">
                    <p>&copy; 2026 Hari Prasath. Crafted with Flutter & passion.</p>
                    <p className="footer-tagline">
                        Building beautiful cross-platform experiences, one widget at a time.
                    </p>
                </div>
            </footer>
        </section>
    );
};

export default Contact;
