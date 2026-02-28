import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Github, ExternalLink, Download } from 'lucide-react';
import './Hero.css';

const Hero = () => {
    return (
        <section id="hero" className="hero-section">
            <div className="container hero-container">
                <motion.div
                    className="hero-content"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <motion.p
                        className="hero-greeting"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                    >
                        Hi, my name is
                    </motion.p>

                    <motion.h1
                        className="hero-title"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4, duration: 0.5 }}
                    >
                        Edwin Binu.
                    </motion.h1>

                    <motion.h2
                        className="hero-subtitle heading-gradient"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6, duration: 0.5 }}
                    >
                        I build intelligent full-stack applications.
                    </motion.h2>

                    <motion.p
                        className="hero-description"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8, duration: 0.5 }}
                    >
                        I'm a software engineer and AI specialist currently pursuing an MSc in Artificial Intelligence.
                        I specialize in building scalable web applications, integrating LLMs, and deploying robust
                        architectures using modern DevOps practices.
                    </motion.p>

                    <motion.div
                        className="hero-cta"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1, duration: 0.5 }}
                    >
                        <a href="#projects" className="btn btn-primary">
                            View My Work
                        </a>
                        <a href="mailto:edwinbinu07@gmail.com" className="btn btn-outline">
                            <Mail size={18} /> Contact Me
                        </a>
                        {/* The user didn't provide a CV file to download, so we just add a placeholder or website link */}
                        <a href="https://eb4005.github.io" target="_blank" rel="noopener noreferrer" className="btn btn-icon">
                            <ExternalLink size={20} />
                        </a>
                    </motion.div>
                </motion.div>

                <motion.div
                    className="hero-visual"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                >
                    <div className="blob blob-1"></div>
                    <div className="blob blob-2"></div>
                    <div className="hero-card glass-panel">
                        <div className="code-header">
                            <span className="dot red"></span>
                            <span className="dot yellow"></span>
                            <span className="dot green"></span>
                        </div>
                        <pre>
                            <code>
                                <span className="keyword">const</span> <span className="entity">developer</span> = {'{'} <br />
                                &nbsp;&nbsp;name: <span className="string">'Edwin Binu'</span>,<br />
                                &nbsp;&nbsp;focus: [<span className="string">'AI/ML'</span>, <span className="string">'Full Stack'</span>, <span className="string">'DevOps'</span>],<br />
                                &nbsp;&nbsp;location: <span className="string">'Dubai, UAE'</span>,<br />
                                &nbsp;&nbsp;passion: <span className="string">'Building impactful solutions'</span><br />
                                {'}'};
                            </code>
                        </pre>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Hero;
