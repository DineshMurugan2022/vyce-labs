import { motion } from 'framer-motion';
import { FaCode, FaPaintBrush, FaBullhorn, FaMobileAlt, FaSearch, FaRocket } from 'react-icons/fa';
import './Services.css';

const Services = () => {
    const services = [
        { icon: <FaCode />, title: 'Web Development', description: 'Custom, high-performance websites built with modern technologies like React, Next.js, and WebGL.' },
        { icon: <FaPaintBrush />, title: 'UI/UX Design', description: 'User-centric design that combines aesthetics with functionality to create intuitive digital experiences.' },
        { icon: <FaBullhorn />, title: 'Digital Marketing', description: 'Data-driven strategies to increase visibility, drive traffic, and convert visitors into loyal customers.' },
        { icon: <FaMobileAlt />, title: 'App Development', description: 'Native and cross-platform mobile applications that put your brand in the palm of your customers\' hands.' },
        { icon: <FaSearch />, title: 'SEO Optimization', description: 'Boost your rankings and organic reach with our comprehensive search engine optimization services.' },
        { icon: <FaRocket />, title: 'Brand Strategy', description: 'Defining your unique voice and positioning to stand out in a crowded marketplace.' }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const cardVariants = {
        hidden: { y: 50, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { duration: 0.6, ease: "easeOut" }
        }
    };

    return (
        <div className="services-page">
            <div className="services-hero">
                <motion.h1
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                >
                    Our Expertise
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                >
                    Comprehensive digital solutions tailored to help your business grow and succeed in the modern era.
                </motion.p>
            </div>

            <motion.div
                className="services-grid"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
            >
                {services.map((service, index) => (
                    <motion.div
                        className="service-card"
                        key={index}
                        variants={cardVariants}
                        whileHover={{ y: -10 }}
                    >
                        <div className="service-bg-glow" />
                        <div className="service-content">
                            <div className="service-icon">{service.icon}</div>
                            <h3>{service.title}</h3>
                            <p>{service.description}</p>
                            <div className="service-link">Learn More &rarr;</div>
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </div>
    );
};

export default Services;
