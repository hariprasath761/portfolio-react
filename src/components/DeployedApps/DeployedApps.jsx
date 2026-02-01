import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { SiGoogleplay, SiAppstore } from 'react-icons/si';
import { FiDownload } from 'react-icons/fi';
import './DeployedApps.css';

// Import app icons (add your actual icon files to assets/app-icons/)
// Recommended size: 512x512px, 1:1 ratio, PNG format with transparency
const importAppIcon = (filename) => {
    try {
        return require(`../../assets/app-icons/${filename}`);
    } catch (err) {
        // Return placeholder if icon not found
        return `https://via.placeholder.com/120x120/667eea/ffffff?text=${filename}`;
    }
};

const deployedApps = [
    {
        id: 1,
        name: 'CFHL Sampark',
        appIcon: importAppIcon('canfin-icon.png'),
        company: 'Inforvo Technologies',
        description: 'Official home loan management app',
        downloads: '2K+',
        playstore: 'https://play.google.com/store/apps/details?id=com.canfinhomes.employee&hl=en_IN',
        appstore: "https://apps.apple.com/in/app/cfhl-sampark/id6751193132",
    },
    {
        id: 2,
        name: 'White Light Festival',
        appIcon: importAppIcon('white-light-icon.png'),
        company: 'Next Age',
        description: 'Event management and ticketing',
        downloads: '100+',
        playstore: 'https://play.google.com/store/apps/details?id=com.risingstep.whitelightfestival&hl=en_IN',
        appstore: 'https://apps.apple.com/in/app/white-light-festival/id6754501838',
    },
    {
        id: 3,
        name: 'Routebus',
        appIcon: importAppIcon('routebus-icon.png'),
        company: 'Yellow Boards Pvt Ltd',
        description: 'Inter city bus ticket booking',
        downloads: '100+',
        playstore: 'https://play.google.com/store/apps/details?id=app.routebus.user&hl=en_IN',
        appstore: null,
    },
    {
        id: 4,
        name: 'TVK Products',
        appIcon: importAppIcon('tvk-products-icon.png'),
        company: 'Gotoz Techno Solutions',
        description: 'E-commerce app for TVK products',
        downloads: '50K+',
        playstore: 'https://play.google.com/store/apps/details?id=com.tvk.customer1&hl=en_IN',

    },
];

const DeployedApps = () => {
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
        hidden: { opacity: 0, y: 30, scale: 0.9 },
        visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: { duration: 0.5, ease: 'easeOut' }
        },
    };

    return (
        <section id="deployed-apps" className="deployed-apps-section section" ref={ref}>
            <div className="section-container">
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="section-title">
                        Live on <span className="gradient-text">App Stores</span>
                    </h2>
                    <p className="section-subtitle">
                        Apps I've developed and deployed for clients and companies I have worked with, available on Google Play & App Store
                    </p>
                </motion.div>

                <motion.div
                    className="deployed-apps-grid"
                    variants={containerVariants}
                    initial="hidden"
                    animate={inView ? "visible" : "hidden"}
                >
                    {deployedApps.map((app) => (
                        <motion.div
                            key={app.id}
                            className="deployed-app-card"
                            variants={itemVariants}
                            whileHover={{ y: -8, transition: { duration: 0.3 } }}
                        >
                            <div className="app-icon-wrapper">
                                <img
                                    src={app.appIcon}
                                    alt={`${app.name} icon`}
                                    className="app-icon"
                                />
                                <div className="app-downloads">
                                    <FiDownload size={12} />
                                    {app.downloads}
                                </div>
                            </div>

                            <div className="app-details">
                                <h3 className="app-name">{app.name}</h3>
                                <p className="app-description">{app.description}</p>
                                <div className="app-company">
                                    <span className="company-label">Deployed for</span>
                                    <span className="company-name">{app.company}</span>
                                </div>
                            </div>

                            <div className="store-links">
                                {app.playstore && (
                                    <motion.a
                                        href={app.playstore}
                                        className="store-link playstore"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        title="Get it on Google Play"
                                    >
                                        <SiGoogleplay size={20} />
                                    </motion.a>
                                )}
                                {app.appstore && (
                                    <motion.a
                                        href={app.appstore}
                                        className="store-link appstore"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        title="Download on App Store"
                                    >
                                        <SiAppstore size={20} />
                                    </motion.a>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Stats Banner */}
                <motion.div
                    className="store-stats"
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.6 }}
                >
                    <div className="store-stat">
                        <span className="store-stat-number">4+</span>
                        <span className="store-stat-label">Apps Published</span>
                    </div>
                    <div className="store-stat-divider" />
                    <div className="store-stat">
                        <span className="store-stat-number">50K+</span>
                        <span className="store-stat-label">Total Downloads</span>
                    </div>
                    <div className="store-stat-divider" />
                    <div className="store-stat">
                        <span className="store-stat-number">4.5★</span>
                        <span className="store-stat-label">Average Rating</span>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default DeployedApps;
