import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar } from 'lucide-react';
import './Experience.css';

const Experience = () => {
    const experiences = [
        {
            title: 'Teaching Assistant',
            company: 'Heriot-Watt University',
            location: 'Dubai',
            period: 'Jan 2026 - Present',
            description: [
                'Supported postgraduate and undergraduate lab sessions across Network Security, Wireless Security, and Penetration Testing.',
                'Supervised ethical hacking labs: DNS cache poisoning, ARP poisoning, MITM, and TCP session hijacking.',
                'Conducted SEED Labs on Ubuntu-based VMs and assisted with Docker troubleshooting.',
                'Created guided walkthroughs and exam-focused lab reviews grounded in real-world threat scenarios.'
            ]
        },
        {
            title: 'NetSuite Consultant',
            company: 'Zenardy',
            location: 'Chennai',
            period: 'Feb 2023 - Aug 2023',
            description: [
                'Developed proof-of-concept ERP solutions aligned with client requirements.',
                'Translated business objectives into technical workflows and coordinated solution implementations.',
                'Collaborated with project managers and technical teams for solution delivery.',
                'Ensured cross-functional communication for client satisfaction.'
            ]
        }
    ];

    return (
        <section id="experience" className="experience-section">
            <div className="container">
                <motion.h2
                    className="section-title heading-gradient"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    Work Experience
                </motion.h2>

                <div className="timeline-container">
                    <div className="timeline-line"></div>
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            className="timeline-item"
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-100px" }}
                            transition={{ duration: 0.5, delay: index * 0.2 }}
                        >
                            <div className="timeline-dot">
                                <Briefcase size={20} />
                            </div>

                            <div className="timeline-content glass-panel">
                                <div className="timeline-header">
                                    <h3 className="timeline-title">{exp.title}</h3>
                                    <div className="timeline-meta">
                                        <span className="company">{exp.company} | {exp.location}</span>
                                        <span className="date"><Calendar size={14} /> {exp.period}</span>
                                    </div>
                                </div>

                                <ul className="timeline-list">
                                    {exp.description.map((item, i) => (
                                        <li key={i}>{item}</li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
