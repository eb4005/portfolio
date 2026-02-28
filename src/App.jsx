import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Contact from './components/Contact';

function App() {
    return (
        <div className="app-container">
            <Navbar />
            <main>
                <Hero />
                <About />
                <Experience />
                <Projects />
                <Skills />
                <Contact />
            </main>
            <footer>
                <p>© {new Date().getFullYear()} Edwin Binu. All rights reserved.</p>
                <div className="footer-links">
                    <a href="mailto:edwinbinu07@gmail.com">edwinbinu07@gmail.com</a>
                    <a href="https://eb4005.github.io" target="_blank" rel="noopener noreferrer">Website</a>
                </div>
            </footer>
        </div>
    );
}

export default App;
