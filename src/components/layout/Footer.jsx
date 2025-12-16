import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { duration: 0.5, ease: "easeOut" }
        }
    };

    return (
        <footer className="footer">
            <motion.div
                className="footer-container"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={containerVariants}
            >
                <motion.div className="footer-col footer-brand" variants={itemVariants}>
                    <h2>VYZE Labs<span>.</span></h2>
                    <p><em>Sign in and Shine Out.</em><br />Elevating brands through digital innovation and immersive web experiences.</p>
                </motion.div>

                <motion.div className="footer-col" variants={itemVariants}>
                    <h3 className="footer-heading">Services</h3>
                    <ul className="footer-links">
                        <li><NavLink to="/services">Web Design</NavLink></li>
                        <li><NavLink to="/services">Development</NavLink></li>
                        <li><NavLink to="/services">SEO Optimization</NavLink></li>
                        <li><NavLink to="/services">Branding</NavLink></li>
                    </ul>
                </motion.div>

                <motion.div className="footer-col" variants={itemVariants}>
                    <h3 className="footer-heading">Company</h3>
                    <ul className="footer-links">
                        <li><NavLink to="/about">About Us</NavLink></li>
                        <li><NavLink to="/careers">Careers</NavLink></li>
                        <li><NavLink to="/blog">Blog</NavLink></li>
                        <li><NavLink to="/contact">Contact</NavLink></li>
                    </ul>
                </motion.div>

                <motion.div className="footer-col" variants={itemVariants}>
                    <h3 className="footer-heading">Connect</h3>
                    <ul className="footer-links">
                        <li><a href="#">Twitter</a></li>
                        <li><a href="#">Instagram</a></li>
                        <li><a href="#">LinkedIn</a></li>
                        <li><a href="#">Behance</a></li>
                    </ul>
                </motion.div>
            </motion.div>

            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} VYZE Labs. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
