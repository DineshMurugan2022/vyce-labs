import { motion } from 'framer-motion';
import { FaMapMarkerAlt, FaEnvelope, FaPhone } from 'react-icons/fa';
import './Contact.css';

const Contact = () => {
    const handleSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const data = Object.fromEntries(formData.entries());

        // Construct mailto link
        // Using encodeURIComponent for safety
        const subject = encodeURIComponent(`New Inquiry from ${data.name}`);
        const body = encodeURIComponent(`Name: ${data.name}\nEmail: ${data.email}\nMessage: ${data.message}`);

        window.location.href = `mailto:2002dineshmurugan@gmail.com?subject=${subject}&body=${body}`;
    };

    return (
        <div className="contact-page" id="contact" style={{ paddingTop: '100px' }}>
            <div className="contact-container">
                <motion.div
                    className="contact-info"
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h1>Let's Create <br /> Something <span style={{ color: 'var(--color-primary)' }}>Real.</span></h1>
                    <p>Ready to take your brand to the next dimension? Reach out to us and let's discuss your vision.</p>

                    <div className="info-item">
                        <div className="info-icon"><FaMapMarkerAlt /></div>
                        <div className="info-details">
                            <h3>Our Studio</h3>
                            <p>Chennai, 600028<br />Tamil Nadu, India</p>
                        </div>
                    </div>

                    <div className="info-item">
                        <div className="info-icon"><FaEnvelope /></div>
                        <div className="info-details">
                            <h3>Email Us</h3>
                            <p>2002dineshmurugan@gmail.com</p>
                        </div>
                    </div>

                    <div className="info-item">
                        <div className="info-icon"><FaPhone /></div>
                        <div className="info-details">
                            <h3>Call Us</h3>
                            <p>+91 98432 40703</p>
                        </div>
                    </div>
                </motion.div>

                <motion.div
                    className="contact-form-container"
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>Name</label>
                            <input type="text" name="name" className="form-control" placeholder="Your Name" required />
                        </div>
                        <div className="form-group">
                            <label>Email</label>
                            <input type="email" name="email" className="form-control" placeholder="your@email.com" required />
                        </div>
                        <div className="form-group">
                            <label>Message</label>
                            <textarea name="message" className="form-control" placeholder="Tell us about your project..." required></textarea>
                        </div>
                        <button type="submit" className="submit-btn">Send Message</button>
                    </form>
                </motion.div>
            </div>
        </div>
    );
};

export default Contact;
