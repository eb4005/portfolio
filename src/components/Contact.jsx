import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';
import './Contact.css';

const Contact = () => {
    return (
        <section id="contact" className="contact-section">
            <div className="container">
                <motion.h2
                    className="section-title heading-gradient"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    Get In Touch
                </motion.h2>
                <motion.p
                    className="section-subtitle"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                >
                    Whether you have a question or just want to say hi, I'll try my best to get back to you!
                </motion.p>

                <div className="contact-content glass-panel">
                    <motion.div
                        className="contact-info"
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.6 }}
                    >
                        <h3>Contact Information</h3>
                        <p>I'm currently looking for new opportunities. Let's build something amazing together.</p>

                        <div className="info-items">
                            <div className="info-item">
                                <Mail className="info-icon" />
                                <div>
                                    <h4>Email</h4>
                                    <a href="mailto:edwinbinu07@gmail.com">edwinbinu07@gmail.com</a>
                                </div>
                            </div>

                            <div className="info-item">
                                <Phone className="info-icon" />
                                <div>
                                    <h4>Phone</h4>
                                    <a href="tel:050-2580178">050-2580178</a>
                                </div>
                            </div>

                            <div className="info-item">
                                <MapPin className="info-icon" />
                                <div>
                                    <h4>Location</h4>
                                    <p>Dubai, UAE</p>
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        className="contact-actions"
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.6 }}
                    >
                        <a href="mailto:edwinbinu07@gmail.com" className="btn btn-primary contact-btn">
                            <Send size={20} />
                            Say Hello
                        </a>

                        {/* Added animation to CTA for extra interactivity */}
                        <motion.div
                            className="availability-badge"
                            animate={{
                                boxShadow: ["0 0 0 0 rgba(39, 201, 63, 0.4)", "0 0 0 10px rgba(39, 201, 63, 0)"]
                            }}
                            transition={{ repeat: Infinity, duration: 2 }}
                        >
                            <span className="dot green"></span>
                            Available for Hire
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
