import { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import logo from '../../assets/images/logo.jpg';
import './Header.css';

const Header = () => {
    const [scrolled, setScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMenu = () => setIsOpen(!isOpen);

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            setIsOpen(false);
        }
    };

    const navItems = [
        { name: 'Home', id: 'home' },
        { name: 'About', id: 'about' },
        { name: 'Services', id: 'services' },
        { name: 'Testimonials', id: 'testimonials' },
        { name: 'Contact', id: 'contact' },
    ];

    return (
        <motion.header
            className={`header ${scrolled ? 'scrolled' : ''}`}
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.8, ease: [0.6, 0.05, -0.01, 0.9] }}
        >
            <div className="header-container">
                <div className="logo" onClick={() => scrollToSection('home')} style={{ cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
                    <img src={logo} alt="VYZE Labs" style={{ height: '40px', objectFit: 'contain' }} />
                </div>

                <nav className="nav-desktop">
                    <ul className="nav-links">
                        {navItems.map((item) => (
                            <li key={item.name}>
                                <span
                                    className="nav-link"
                                    onClick={() => scrollToSection(item.id)}
                                    style={{ cursor: 'pointer' }}
                                >
                                    {item.name}
                                </span>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="hamburger" onClick={toggleMenu}>
                    <motion.div
                        className="bar"
                        animate={isOpen ? { rotate: 45, y: 8 } : { rotate: 0, y: 0 }}
                    />
                    <motion.div
                        className="bar"
                        animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
                    />
                    <motion.div
                        className="bar"
                        animate={isOpen ? { rotate: -45, y: -8 } : { rotate: 0, y: 0 }}
                    />
                </div>

                <AnimatePresence>
                    {isOpen && (
                        <motion.nav
                            className="nav-mobile"
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.3 }}
                        >
                            <ul className="nav-links">
                                {navItems.map((item) => (
                                    <li key={item.name}>
                                        <span
                                            className="nav-link"
                                            onClick={() => scrollToSection(item.id)}
                                        >
                                            {item.name}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </motion.nav>
                    )}
                </AnimatePresence>
            </div>
        </motion.header>
    );
};

export default Header;
