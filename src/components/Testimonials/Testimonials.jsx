import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiMessageCircle, FiStar } from 'react-icons/fi';
import './Testimonials.css';

const testimonials = [
    {
        id: 1,
        text: "Hari's expertise in Flutter development is exceptional. He delivered our fintech application ahead of schedule with outstanding quality. His attention to detail and problem-solving skills made him an invaluable asset to our project. Highly recommended!",
        author: 'Rajesh Kumar',
        role: 'CTO, Inforvo Technologies',
        rating: 5,
    },
    {
        id: 2,
        text: "Working with Hari was a fantastic experience. He transformed our complex requirements into a beautiful, functional app. His technical skills combined with excellent communication made the entire process smooth and enjoyable.",
        author: 'Priya Sharma',
        role: 'Product Manager, TechStart',
        rating: 5,
    },
    {
        id: 3,
        text: "Hari delivered our employee tracking app with features we didn't even know we needed. His proactive approach and deep understanding of mobile development resulted in a product that exceeded our expectations.",
        author: 'Arun Menon',
        role: 'Operations Head, FleetMaster',
        rating: 5,
    },
];

const Testimonials = () => {
    const [ref, inView] = useInView({
        threshold: 0.1,
        triggerOnce: true,
    });

    return (
        <section className="testimonials-section" ref={ref}>
            <div className="testimonials-container">
                <motion.div
                    className="testimonials-header"
                    initial={{ opacity: 0, y: 30 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <FiMessageCircle className="testimonials-icon" />
                    <h2>What <span className="gradient-text">Clients Say</span></h2>
                </motion.div>

                <div className="testimonials-grid">
                    {testimonials.map((testimonial, index) => (
                        <motion.div
                            key={testimonial.id}
                            className="testimonial-card"
                            initial={{ opacity: 0, y: 30 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: index * 0.15, duration: 0.5 }}
                            whileHover={{ y: -5 }}
                        >
                            <div className="quote-mark">"</div>
                            <div className="rating">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <FiStar key={i} className="star filled" />
                                ))}
                            </div>
                            <p className="testimonial-text">{testimonial.text}</p>
                            <div className="testimonial-author-info">
                                <div className="author-avatar">
                                    {testimonial.author.charAt(0)}
                                </div>
                                <div>
                                    <div className="author-name">{testimonial.author}</div>
                                    <div className="author-role">{testimonial.role}</div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
