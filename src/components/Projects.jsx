import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, MonitorPlay } from 'lucide-react';
import './Projects.css';

const Projects = () => {
    const projects = [
        {
            title: 'AI Multi-Agent Finance Assistant',
            duration: 'Mar - May 2025',
            description: 'Built a modular multi-agent finance assistant using FastAPI microservices. Implemented RAG pipelines using Hugging Face LLMs, SentenceTransformers, and FAISS for dynamic market briefings. Demonstrated AI agent orchestration with voice-based interaction (STT/TTS).',
            tags: ['FastAPI', 'Hugging Face', 'FAISS', 'Docker', 'RAG'],
            github: '#',
            demo: '#'
        },
        {
            title: "Parkinson's Disease Detection",
            duration: 'June 2025',
            description: 'Developing a hybrid CNN-Transformer model for Parkinson\'s detection from vocal features (jitter, shimmer, MFCCs). Applied model regularization and built a dashboard using Streamlit for evaluation.',
            tags: ['PyTorch', 'CNN-Transformer', 'Streamlit', 'Python'],
            github: '#',
            demo: '#'
        },
        {
            title: 'Hospital Management System with DevOps',
            duration: 'Jan - Apr 2025',
            description: 'Designed backend APIs using Node.js and MongoDB. Integrated Docker and automated CI/CD via GitHub Actions. Deployed microservices on Kubernetes with health checks and RBAC.',
            tags: ['Node.js', 'MongoDB', 'Kubernetes', 'CI/CD'],
            github: '#',
            demo: '#'
        },
        {
            title: 'Neural Network Optimization with PSO',
            duration: 'Sep - Dec 2024',
            description: 'Developed an Artificial Neural Network optimized using Particle Swarm Optimization (PSO). Tuned hyperparameters to minimize mean square error for parameter search problems.',
            tags: ['Python', 'ANN', 'PSO', 'Optimization'],
            github: '#',
            demo: '#'
        }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.5
            }
        }
    };

    return (
        <section id="projects" className="projects-section">
            <div className="container">
                <motion.h2
                    className="section-title heading-gradient"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    Selected Projects
                </motion.h2>
                <motion.p
                    className="section-subtitle"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    A collection of my recent work focusing on AI integration, modern web development, and cloud-native architecture.
                </motion.p>

                <motion.div
                    className="projects-grid"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    {projects.map((project, index) => (
                        <motion.div
                            key={index}
                            className="project-card glass-panel"
                            variants={itemVariants}
                        >
                            <div className="project-card-header">
                                <div className="folder-icon">
                                    <MonitorPlay size={32} color="var(--accent-primary)" />
                                </div>
                                <div className="project-links">
                                    <a href={project.github} className="project-link" aria-label="GitHub Repository">
                                        <Github size={20} />
                                    </a>
                                    <a href={project.demo} className="project-link" aria-label="Live Demo">
                                        <ExternalLink size={20} />
                                    </a>
                                </div>
                            </div>

                            <div className="project-content">
                                <h3 className="project-title">{project.title}</h3>
                                <span className="project-duration">{project.duration}</span>
                                <p className="project-desc">{project.description}</p>
                            </div>

                            <div className="project-tags">
                                {project.tags.map((tag, i) => (
                                    <span key={i} className="tag">{tag}</span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Projects;
