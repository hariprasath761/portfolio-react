import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import {
    FiSmartphone,
    FiDollarSign,
    FiMapPin,
    FiLayers,
    FiPenTool,
    FiZap
} from 'react-icons/fi';
import './Skills.css';

const skills = [
    {
        icon: FiSmartphone,
        title: 'Cross-Platform Development',
        description: 'Expert in building beautiful, native-quality iOS and Android apps from a single codebase using Flutter. Ensuring pixel-perfect UI and smooth performance across all devices.',
        color: '#00D9FF',
    },
    {
        icon: FiDollarSign,
        title: 'Fintech Solutions',
        description: 'Experienced in developing secure financial applications with payment integrations, transaction handling, and compliance features for clients like Canfin Home & Fleximart.',
        color: '#50fa7b',
    },
    {
        icon: FiMapPin,
        title: 'Location Services',
        description: 'Specialized in implementing real-time GPS tracking, geofencing, and background location services for fleet management and employee tracking applications.',
        color: '#ff79c6',
    },
    {
        icon: FiLayers,
        title: 'Clean Architecture',
        description: 'Building scalable applications with proper state management (BLoC, Provider, Riverpod), dependency injection, and mono-repo setups for maintainable codebases.',
        color: '#bd93f9',
    },
    {
        icon: FiPenTool,
        title: 'UI/UX Excellence',
        description: 'Creating stunning, intuitive interfaces with smooth animations, custom widgets, and responsive designs that users love to interact with.',
        color: '#f1fa8c',
    },
    {
        icon: FiZap,
        title: 'Performance Optimization',
        description: 'Expert in optimizing app performance, reducing bundle sizes, implementing lazy loading, and ensuring smooth 60fps animations across all devices.',
        color: '#ff5555',
    },
];

const Skills = () => {
    const [ref, inView] = useInView({
        threshold: 0.1,
        triggerOnce: true,
    });

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: { duration: 0.5, ease: 'easeOut' }
        },
    };

    return (
        <section id="skills" className="skills-section section" ref={ref}>
            <div className="section-container">
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="section-title">
                        What I <span className="gradient-text">Bring</span>
                    </h2>
                    <p className="section-subtitle">
                        Specialized skills and expertise to turn your ideas into reality
                    </p>
                </motion.div>

                <motion.div
                    className="skills-grid"
                    variants={containerVariants}
                    initial="hidden"
                    animate={inView ? "visible" : "hidden"}
                >
                    {skills.map((skill, index) => (
                        <motion.div
                            key={index}
                            className="skill-card"
                            variants={itemVariants}
                            whileHover={{
                                y: -10,
                                transition: { duration: 0.3 }
                            }}
                        >
                            <div
                                className="skill-icon"
                                style={{ '--icon-color': skill.color }}
                            >
                                <skill.icon size={28} />
                            </div>
                            <h3>{skill.title}</h3>
                            <p>{skill.description}</p>
                            <div className="skill-card-glow" style={{ background: skill.color }} />
                        </motion.div>
                    ))}
                </motion.div>

                {/* Tech Stack Marquee */}
                <motion.div
                    className="tech-marquee-container"
                    initial={{ opacity: 0 }}
                    animate={inView ? { opacity: 1 } : {}}
                    transition={{ delay: 0.8 }}
                >
                    <div className="tech-marquee">
                        <div className="tech-marquee-content">
                            {['Flutter', 'Dart', 'Firebase', 'REST APIs', 'BLoC', 'Provider', 'Riverpod', 'GetX', 'SQLite', 'Hive', 'Google Maps', 'Git', 'CI/CD', 'Figma'].map((tech, i) => (
                                <span key={i} className="tech-marquee-item">{tech}</span>
                            ))}
                        </div>
                        <div className="tech-marquee-content" aria-hidden="true">
                            {['Flutter', 'Dart', 'Firebase', 'REST APIs', 'BLoC', 'Provider', 'Riverpod', 'GetX', 'SQLite', 'Hive', 'Google Maps', 'Git', 'CI/CD', 'Figma'].map((tech, i) => (
                                <span key={i} className="tech-marquee-item">{tech}</span>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Skills;
