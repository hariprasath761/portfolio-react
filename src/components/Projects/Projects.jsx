import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiGithub, FiFilter } from 'react-icons/fi';
import { SiGoogleplay, SiAppstore } from 'react-icons/si';
import './Projects.css';

// Import project screenshots (add your actual image files to assets/screenshots/)
// Recommended size: 800x500px, 16:10 ratio, JPG/PNG format
const importScreenshot = (filename) => {
    try {
        return require(`../../assets/screenshots/${filename}`);
    } catch (err) {
        // Return placeholder if image not found
        return `https://via.placeholder.com/400x250/667eea/ffffff?text=${filename}`;
    }
};

const projects = [
    {
        id: 1,
        screenshot: importScreenshot('finflow-screenshot.jpg'),
        tags: ['Featured', 'Fintech'],
        category: 'fintech',
        title: 'FinFlow - Finance Manager',
        description: 'A comprehensive personal finance management app with AI-powered insights, budget tracking, expense categorization, and investment portfolio management. Features real-time synchronization across devices and bank integrations.',
        techStack: ['Flutter', 'BLoC', 'Firebase', 'SQLite', 'Charts'],
        links: {
            playstore: '#',
            appstore: '#',
            github: '#',
        },
    },
    {
        id: 2,
        screenshot: importScreenshot('trackmate-screenshot.jpg'),
        tags: ['Client Project', 'GPS'],
        category: 'location',
        title: 'TrackMate - Employee Tracker',
        description: 'Real-time employee location tracking system with geofencing, attendance automation, route history, and detailed analytics. Supports background tracking with battery optimization and offline sync capabilities.',
        techStack: ['Flutter', 'Google Maps', 'Provider', 'Background Services', 'REST API'],
        links: {
            playstore: '#',
            appstore: '#',
        },
    },
    {
        id: 3,
        screenshot: importScreenshot('shophub-screenshot.jpg'),
        tags: ['E-commerce', 'Full Stack'],
        category: 'ecommerce',
        title: 'ShopHub - Shopping Platform',
        description: 'Modern e-commerce platform with product browsing, advanced search and filters, secure payment gateway integration, order tracking, and user reviews. Includes seller dashboard and inventory management.',
        techStack: ['Flutter', 'Riverpod', 'Stripe', 'Node.js', 'MongoDB'],
        links: {
            playstore: '#',
            github: '#',
        },
    },
    {
        id: 4,
        screenshot: importScreenshot('fitpro-screenshot.jpg'),
        tags: ['Health & Fitness', 'IoT'],
        category: 'health',
        title: 'FitPro - Fitness Companion',
        description: 'Comprehensive fitness tracking app with workout planning, nutrition tracking, progress analytics, and social features. Integrates with wearable devices and includes AI-powered personal trainer recommendations.',
        techStack: ['Flutter', 'GetX', 'HealthKit', 'Google Fit', 'ML Kit'],
        links: {
            playstore: '#',
            appstore: '#',
        },
    },
    {
        id: 5,
        screenshot: importScreenshot('learnsphere-screenshot.jpg'),
        tags: ['EdTech', 'Featured'],
        category: 'education',
        title: 'LearnSphere - Learning Platform',
        description: 'Interactive learning platform with video courses, live classes, quizzes, progress tracking, and certification. Features include offline course downloads, discussion forums, and personalized learning paths.',
        techStack: ['Flutter', 'BLoC', 'Video Player', 'WebRTC', 'Firebase'],
        links: {
            playstore: '#',
            appstore: '#',
            github: '#',
        },
    },
    {
        id: 6,
        screenshot: importScreenshot('skyview-screenshot.jpg'),
        tags: ['Utility', 'Design'],
        category: 'utility',
        title: 'SkyView - Weather App',
        description: 'Beautiful weather application with hyperlocal forecasts, severe weather alerts, interactive radar maps, and hourly/daily predictions. Features stunning animations and customizable widgets.',
        techStack: ['Flutter', 'Provider', 'Weather API', 'Animations', 'Maps'],
        links: {
            playstore: '#',
            appstore: '#',
        },
    },
];

const filters = [
    { id: 'all', label: 'All Projects' },
    { id: 'fintech', label: 'Fintech' },
    { id: 'location', label: 'Location' },
    { id: 'ecommerce', label: 'E-commerce' },
    { id: 'health', label: 'Health' },
    { id: 'education', label: 'Education' },
];

const Projects = () => {
    const [activeFilter, setActiveFilter] = useState('all');
    const [ref, inView] = useInView({
        threshold: 0.1,
        triggerOnce: true,
    });

    const filteredProjects = activeFilter === 'all'
        ? projects
        : projects.filter(p => p.category === activeFilter);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30, scale: 0.95 },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: { duration: 0.4, ease: 'easeOut' }
        },
        exit: {
            opacity: 0,
            y: -20,
            scale: 0.95,
            transition: { duration: 0.2 }
        }
    };

    return (
        <section id="projects" className="projects-section section" ref={ref}>
            <div className="section-container">
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="section-title">
                        Featured <span className="gradient-text">Projects</span>
                    </h2>
                    <p className="section-subtitle">
                        A showcase of my best work and innovative solutions
                    </p>
                </motion.div>

                {/* Filter Buttons */}
                <motion.div
                    className="project-filters"
                    initial={{ opacity: 0, y: 20 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.2 }}
                >
                    <FiFilter className="filter-icon" />
                    {filters.map(filter => (
                        <motion.button
                            key={filter.id}
                            className={`filter-btn ${activeFilter === filter.id ? 'active' : ''}`}
                            onClick={() => setActiveFilter(filter.id)}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            {filter.label}
                        </motion.button>
                    ))}
                </motion.div>

                {/* Projects Grid */}
                <motion.div
                    className="projects-grid"
                    variants={containerVariants}
                    initial="hidden"
                    animate={inView ? "visible" : "hidden"}
                >
                    <AnimatePresence mode="popLayout">
                        {filteredProjects.map((project) => (
                            <motion.article
                                key={project.id}
                                className="project-card"
                                variants={itemVariants}
                                layout
                                initial="hidden"
                                animate="visible"
                                exit="exit"
                            >
                                <div className="project-image">
                                    <img
                                        src={project.screenshot}
                                        alt={`${project.title} screenshot`}
                                        className="project-screenshot"
                                    />
                                </div>

                                <div className="project-info">
                                    <div className="project-tags">
                                        {project.tags.map((tag, i) => (
                                            <span key={i} className="tag">{tag}</span>
                                        ))}
                                    </div>

                                    <h3>{project.title}</h3>
                                    <p>{project.description}</p>

                                    <div className="tech-stack">
                                        <span className="tech-label">Tech Stack</span>
                                        <div className="tech-items">
                                            {project.techStack.map((tech, i) => (
                                                <span key={i} className="tech-item">{tech}</span>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="project-links">
                                        {project.links.playstore && (
                                            <motion.a
                                                href={project.links.playstore}
                                                className="project-link playstore"
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >
                                                <SiGoogleplay size={16} />
                                                Play Store
                                            </motion.a>
                                        )}
                                        {project.links.appstore && (
                                            <motion.a
                                                href={project.links.appstore}
                                                className="project-link appstore"
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >
                                                <SiAppstore size={16} />
                                                App Store
                                            </motion.a>
                                        )}
                                        {project.links.github && (
                                            <motion.a
                                                href={project.links.github}
                                                className="project-link github"
                                                whileHover={{ scale: 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                            >
                                                <FiGithub size={16} />
                                                Source
                                            </motion.a>
                                        )}
                                    </div>
                                </div>
                            </motion.article>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    );
};

export default Projects;
