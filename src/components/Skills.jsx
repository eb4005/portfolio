import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Database, Layout, Terminal } from 'lucide-react';
import './Skills.css';

const Skills = () => {
    const categories = [
        {
            title: 'Programming Languages',
            icon: <Code2 size={24} />,
            skills: ['Python', 'JavaScript', 'C', 'C++', 'SQL', 'HTML', 'CSS']
        },
        {
            title: 'Frameworks & Libraries',
            icon: <Layout size={24} />,
            skills: ['React.js', 'Next.js', 'Node.js', 'PyTorch', 'TensorFlow', 'FastAPI']
        },
        {
            title: 'DevOps & Tools',
            icon: <Terminal size={24} />,
            skills: ['Docker', 'Kubernetes', 'Git', 'GitHub Actions', 'Postman', 'Jira']
        },
        {
            title: 'Databases & AI',
            icon: <Database size={24} />,
            skills: ['MongoDB', 'Oracle NetSuite', 'LLMs (Hugging Face)', 'RAG', 'FAISS', 'Prompt Engineering']
        }
    ];

    return (
        <section id="skills" className="skills-section">
            <div className="container">
                <motion.h2
                    className="section-title heading-gradient"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    Technical Skills
                </motion.h2>

                <div className="skills-grid">
                    {categories.map((category, index) => (
                        <motion.div
                            key={index}
                            className="skill-category glass-panel"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                            whileHover={{ scale: 1.02 }}
                        >
                            <div className="category-header">
                                <div className="category-icon">
                                    {category.icon}
                                </div>
                                <h3>{category.title}</h3>
                            </div>

                            <div className="skills-wrap">
                                {category.skills.map((skill, i) => (
                                    <span key={i} className="skill-item">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
