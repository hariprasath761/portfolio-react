import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiBriefcase, FiCalendar } from 'react-icons/fi';
import './Experience.css';

const experiences = [
    {
        type: 'Full-time',
        company: 'Inforvio Technologies',
        duration: 'December 2024 - Present',
        responsibilities: [
            'Architected and developed 5+ production-ready modules featuring advanced data capture mechanisms and finance-related functionalities for enterprise CRM applications',
            'Led the migration of a complex workflow system to Riverpod state management, significantly improving code maintainability and application structure',
            'Implemented real-time background location tracking system combining foreground services and WebSocket integration for sales monitoring and geo-tagged verification',
            'Contributed to the open-source Craft UX Dart package, developing dynamic form building capabilities from JSON configurations',
            'Designed and deployed a flexible, configuration-driven UI system enabling client-specific workflows for major financial institutions',
        ],
    },
    {
        type: 'Freelance',
        company: 'Yellowboards Private Limited',
        duration: 'January 2025 - October 2025',
        responsibilities: [
            'Spearheaded complete architectural migration from legacy setState patterns to modern MVVM architecture using BLoC and Provider, improving application scalability and maintainability',
            'Achieved significant performance improvements on legacy codebase through targeted refactoring and optimized state handling',
            'Built end-to-end bus ticket booking platform targeting underserved tier-2 transportation routes with comprehensive route management',
            'Implemented secure payment processing infrastructure with multi-gateway support using PayU service, ensuring PCI-compliant transaction handling',

        ],
    },
    {
        type: 'Full-time',
        company: 'Gotoz Techno Solutions',
        duration: 'June 2024 - December 2024',
        responsibilities: [
            'Developed and successfully deployed Visitz, a comprehensive visitor management system, to both Google Play Store and Apple App Store',
            'Created Tilez app featuring dynamic 3D model preview functionality, enabling customers to visualize different tile designs in realistic 3D room environments',
            'Implemented advanced 3D rendering and visualization features through Model Viewer web embedding for enhanced user experience',
            'Managed complete app lifecycle from development through testing, deployment, and store submission processes',
            'Delivered cross-platform mobile solutions ensuring consistent user experience across Android and iOS devices',
        ],
    },
];


const Experience = () => {
    const [ref, inView] = useInView({
        threshold: 0.1,
        triggerOnce: true,
    });

    return (
        <section id="experience" className="experience-section section" ref={ref}>
            <div className="section-container">
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="section-title">
                        Career <span className="gradient-text">Journey</span>
                    </h2>
                    <p className="section-subtitle">
                        My professional experience and contributions
                    </p>
                </motion.div>

                <div className="timeline">
                    <div className="timeline-line" />

                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}
                            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                            animate={inView ? { opacity: 1, x: 0 } : {}}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                        >
                            <div className="timeline-dot">
                                <FiBriefcase size={16} />
                            </div>

                            <motion.div
                                className="timeline-content"
                                whileHover={{ scale: 1.02 }}
                                transition={{ duration: 0.2 }}
                            >
                                <div className="timeline-header">
                                    <span className={`job-badge ${exp.type.toLowerCase().replace('-', '')}`}>
                                        {exp.type}
                                    </span>
                                    <div className="timeline-duration">
                                        <FiCalendar size={14} />
                                        {exp.duration}
                                    </div>
                                </div>

                                <h3>{exp.company}</h3>

                                <ul className="responsibilities">
                                    {exp.responsibilities.map((item, i) => (
                                        <motion.li
                                            key={i}
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={inView ? { opacity: 1, x: 0 } : {}}
                                            transition={{ delay: index * 0.2 + i * 0.1 }}
                                        >
                                            <span className="bullet" />
                                            {item}
                                        </motion.li>
                                    ))}
                                </ul>
                            </motion.div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
