import { motion } from 'framer-motion';
import SplineScene from '../components/ui/SplineScene';
import PageTransition from '../components/layout/PageTransition';
import { NavLink } from 'react-router-dom';
import About from './About';
import Services from './Services';
import Testimonials from './Testimonials';
import Contact from './Contact';
import './Home.css';

const Home = () => {
    const scrollToContact = () => {
        const contactSection = document.getElementById('contact');
        if (contactSection) {
            contactSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <PageTransition>
            <div className="home-page" id="home">
                <section className="hero-section">
                    <div className="hero-content">
                        <motion.h1
                            className="hero-title"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2, duration: 0.8 }}
                        >
                            Digital Reality <br /> Reimagined.
                        </motion.h1>
                        <motion.p
                            className="hero-subtitle"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4, duration: 0.8 }}
                        >
                            We craft immersive digital experiences that captivate, convert, and elevate your brand to new dimensions.
                        </motion.p>
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6, duration: 0.8 }}
                        >
                            <button onClick={scrollToContact} className="cta-button">
                                Start Your Project
                            </button>
                        </motion.div>
                    </div>

                    <div className="hero-3d">
                        {/* Generic abstract shape scene from Spline community */}
                        <SplineScene sceneUrl="https://prod.spline.design/6Wq1Q7YGyM-iab9i/scene.splinecode" />
                    </div>
                </section>

                <section className="intro-section">
                    <motion.div
                        className="intro-text"
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-100px" }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2>Beyond Traditional Marketing</h2>
                        <p>
                            In a crowded digital landscape, standing out requires more than just a website.
                            It demands an experience. We combine cutting-edge technology with award-winning design
                            to tell your story in three dimensions.
                        </p>
                    </motion.div>
                </section>

                <div id="about">
                    <About />
                </div>
                <div id="services">
                    <Services />
                </div>
                <div id="testimonials">
                    <Testimonials />
                </div>
                <Contact />
            </div>
        </PageTransition>
    );
};

export default Home;
