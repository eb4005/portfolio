import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award, BookOpen } from 'lucide-react';
import './About.css';

const About = () => {
    return (
        <section id="about" className="about-section">
            <div className="container">
                <motion.h2
                    className="section-title heading-gradient"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    About Me
                </motion.h2>

                <div className="about-content">
                    <motion.div
                        className="about-text glass-panel"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <p>
                            Hello! I'm Edwin, an aspiring AI Engineer and Full-Stack Developer with a deep passion for building intelligent Web Solutions, API Orchestration, and deploying machine learning models into robust production environments.
                        </p>
                        <p>
                            I recently graduated from Anna University with a B.E. in Computer Science and I am currently extending my knowledge through an MSc in Artificial Intelligence at Heriot-Watt University, Dubai.
                        </p>
                        <p>
                            My expertise bridges the gap between complex backend architectures and sleek, user-friendly frontend interfaces. I enjoy translating business objectives into scalable technical workflows and taking ideas from concept to production.
                        </p>
                    </motion.div>

                    <motion.div
                        className="about-highlights"
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="highlight-card top">
                            <GraduationCap className="highlight-icon" />
                            <h3>Education Fast Track</h3>
                            <p>MSc AI (In Progress) and B.E. Computer Science Graduate with 8.5/10.0 GPA.</p>
                        </div>
                        <div className="highlight-card middle">
                            <Award className="highlight-icon" />
                            <h3>Certifications</h3>
                            <p>IBM Certified: Machine Learning with Python & Inside LVMH Business Certification.</p>
                        </div>
                        <div className="highlight-card bottom">
                            <BookOpen className="highlight-icon" />
                            <h3>Publications</h3>
                            <p>"Trash Image Detection Using Autoencoder" (2023) within the International Conference on Computing.</p>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default About;
