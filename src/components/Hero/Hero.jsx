import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight, FiMail } from 'react-icons/fi';
import { useInView } from 'react-intersection-observer';

import './Hero.css';

// Import profile image (replace 'profile.jpg' with your actual filename)
// Recommended size: 300x300px minimum, 1:1 ratio, JPG/PNG format
let profileImage;
try {
    profileImage = require('../../assets/profile/profile.jpg');
} catch (err) {
    // Fallback to placeholder if image not found
    profileImage = 'https://via.placeholder.com/150x150/1a1a2e/00D9FF?text=HP';
}

const stats = [
    { number: '10+', label: 'Projects Delivered' },
    { number: '4+', label: 'Happy Clients' },
    { number: '2+', label: 'Years Experience' },
];

const Hero = () => {
    const [ref, inView] = useInView({
        threshold: 0.1,
        triggerOnce: true,
    });

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.3,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.6, ease: 'easeOut' }
        },
    };

    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <section id="home" className="hero" ref={ref}>
            {/* Floating Background Shapes */}
            <div className="floating-shapes">
                <div className="shape shape-1" />
                <div className="shape shape-2" />
                <div className="shape shape-3" />
                <div className="shape shape-4" />
            </div>

            {/* Animated Grid Background */}
            <div className="grid-background" />

            <div className="hero-content">
                <motion.div
                    className="hero-text"
                    variants={containerVariants}
                    initial="hidden"
                    animate={inView ? "visible" : "hidden"}
                >
                    <motion.div className="hero-badge" variants={itemVariants}>
                        <span className="badge-dot" />
                        Available for Freelance Work
                    </motion.div>

                    <motion.h1 variants={itemVariants}>
                        Hi, I'm{' '}
                        <span className="gradient-text">Hari Prasath</span>
                    </motion.h1>

                    <motion.p className="hero-description" variants={itemVariants}>
                        A passionate <strong>Flutter Developer</strong> crafting beautiful, high-performance
                        cross-platform mobile applications for Android & iOS. Specializing in fintech solutions
                        and real-time location services.
                    </motion.p>

                    <motion.div className="hero-stats" variants={itemVariants}>
                        {stats.map((stat, index) => (
                            <motion.div
                                key={index}
                                className="stat-box"
                                whileHover={{ scale: 1.05, y: -5 }}
                                transition={{ type: 'spring', stiffness: 300 }}
                            >
                                <span className="stat-number">{stat.number}</span>
                                <span className="stat-label">{stat.label}</span>
                            </motion.div>
                        ))}
                    </motion.div>

                    <motion.div className="cta-buttons" variants={itemVariants}>
                        <motion.button
                            className="btn btn-primary"
                            onClick={() => scrollToSection('projects')}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            View My Work
                            <FiArrowRight className="btn-icon" />
                        </motion.button>
                        <motion.button
                            className="btn btn-secondary"
                            onClick={() => scrollToSection('contact')}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <FiMail className="btn-icon-left" />
                            Get In Touch
                        </motion.button>
                    </motion.div>
                </motion.div>

                <motion.div
                    className="hero-visual"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                >
                    {/* Large Profile Picture */}
                    <motion.div
                        className="profile-picture-container-large"
                        initial={{ opacity: 0, scale: 0.5 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                    >
                        <div className="profile-picture-large">
                            <img
                                src={profileImage}
                                alt="Hari Prasath"
                            />
                            <div className="profile-status-large">
                                <span className="status-dot-large" />
                            </div>
                        </div>
                    </motion.div>

                    <div className="flutter-logo-container">
                        <motion.div
                            className="flutter-logo"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                        >
                            <svg viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg">
                                <defs>
                                    <linearGradient id="flutterGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                        <stop offset="0%" style={{ stopColor: '#13B9FD', stopOpacity: 1 }} />
                                        <stop offset="100%" style={{ stopColor: '#00D9FF', stopOpacity: 1 }} />
                                    </linearGradient>
                                </defs>
                                <polygon fill="url(#flutterGradient)" points="128,0 256,128 192,192 64,64" />
                                <polygon fill="url(#flutterGradient)" opacity="0.7" points="128,64 256,192 192,256 64,128" />
                                <polygon fill="url(#flutterGradient)" opacity="0.4" points="128,128 192,192 128,256 64,192" />
                            </svg>
                        </motion.div>

                        {/* Orbital Rings */}
                        <div className="orbital-ring ring-1" />
                        <div className="orbital-ring ring-2" />
                        <div className="orbital-ring ring-3" />
                    </div>

                    {/* Code Snippets */}
                    <motion.div
                        className="code-snippet snippet-1"
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.8 }}
                    >
                        <div className="snippet-header">
                            <span className="dot red" />
                            <span className="dot yellow" />
                            <span className="dot green" />
                        </div>
                        <code>
                            <span className="keyword">class</span> <span className="class-name">FlutterDev</span> {'{'}
                            <br />
                            {'  '}<span className="method">buildApp</span>() {'{'}
                            <br />
                            {'    '}<span className="keyword">return</span> <span className="string">Magic</span>;
                            <br />
                            {'  }{'}
                            <br />
                            {'}'}
                        </code>
                    </motion.div>

                    <motion.div
                        className="code-snippet snippet-2"
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 1 }}
                    >
                        <div className="snippet-header">
                            <span className="dot red" />
                            <span className="dot yellow" />
                            <span className="dot green" />
                        </div>
                        <code>
                            <span className="method">Widget</span> <span className="function">build</span>() {'{'}
                            <br />
                            {'  '}<span className="keyword">return</span> Beautiful
                            <br />
                            {'    '}.crossPlatform()
                            <br />
                            {'    '}.apps();
                            <br />
                            {'}'}
                        </code>
                    </motion.div>

                    {/* Tech Pills */}
                    <motion.div
                        className="tech-pills"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.2 }}
                    >
                        {['Flutter', 'Dart', 'Firebase', 'REST API'].map((tech, i) => (
                            <motion.span
                                key={tech}
                                className="tech-pill"
                                initial={{ opacity: 0, scale: 0 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 1.3 + i * 0.1 }}
                                whileHover={{ scale: 1.1, y: -3 }}
                            >
                                {tech}
                            </motion.span>
                        ))}
                    </motion.div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                className="scroll-indicator"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5 }}
                onClick={() => scrollToSection('skills')}
            >
                <span>Scroll Down</span>
                <motion.div
                    className="scroll-arrow"
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                />
            </motion.div>
        </section>
    );
};

export default Hero;
