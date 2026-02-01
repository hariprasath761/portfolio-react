import React from 'react';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import Skills from './components/Skills/Skills';
import Experience from './components/Experience/Experience';
import DeployedApps from './components/DeployedApps/DeployedApps';
import Projects from './components/Projects/Projects';
import Testimonials from './components/Testimonials/Testimonials';
import Contact from './components/Contact/Contact';
import './App.css';

function App() {
    return (
        <div className="app">
            {/* Background Floating Shapes */}
            <div className="floating-bg-shapes">
                <div className="bg-shape bg-shape-1" />
                <div className="bg-shape bg-shape-2" />
                <div className="bg-shape bg-shape-3" />
            </div>

            {/* Navigation */}
            <Navbar />

            {/* Main Content */}
            <main>
                <Hero />
                <Skills />
                <Experience />
                <DeployedApps />
                <Projects />

                <Contact />
            </main>
        </div>
    );
}

export default App;
