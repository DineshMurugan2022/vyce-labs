import { motion } from 'framer-motion';
import './Testimonials.css';

const Testimonials = () => {
    const testimonials = [
        {
            text: "VYZE Labs transformed our online presence completely. Their attention to detail and ability to translate our abstract ideas into a stunning 3D reality exceeded our expectations.",
            name: "Sarah Jenkins",
            title: "CEO, Nebula Tech",
            initials: "SJ"
        },
        {
            text: "The team at VYZE is simply phenomenal. The animations are smooth, the design is premium, and the site performance is rock solid. Highly recommended.",
            name: "Marcus Thorne",
            title: "Director of Marketing, Aura",
            initials: "MT"
        },
        {
            text: "We needed a website that would wow our investors, and VYZE delivered. The interactive elements hooked them immediately. A game-changer for our fundraising.",
            name: "Elena Rodriguez",
            title: "Founder, FutureScale",
            initials: "ER"
        }
    ];

    return (
        <div className="testimonials-page">
            <div className="testimonials-hero">
                <motion.h1
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                >
                    Client Stories
                </motion.h1>
                <p>Don't just take our word for it. Hear from the visionaries we've collaborated with.</p>
            </div>

            <div className="testimonials-grid">
                {testimonials.map((item, index) => (
                    <motion.div
                        className="testimonial-card"
                        key={index}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.2, duration: 0.6 }}
                        whileHover={{ y: -5, boxShadow: "0 10px 30px rgba(0,0,0,0.3)" }}
                    >
                        <div className="quote-icon">"</div>
                        <p className="testimonial-text">{item.text}</p>
                        <div className="client-info">
                            <div className="client-avatar">{item.initials}</div>
                            <div className="client-details">
                                <h4>{item.name}</h4>
                                <span>{item.title}</span>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default Testimonials;
