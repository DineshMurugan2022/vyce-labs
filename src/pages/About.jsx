import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './About.css';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
    const timelineRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const items = document.querySelectorAll('.timeline-item');

            items.forEach((item) => {
                gsap.to(item, {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: item,
                        start: 'top 80%',
                        toggleActions: 'play none none reverse'
                    }
                });
            });
        }, timelineRef);

        return () => ctx.revert();
    }, []);

    const story = [
        { year: '2019', title: 'The Inception', description: 'Started in a small garage with a vision to redefine digital aesthetics.' },
        { year: '2021', title: 'Going Global', description: 'Expanded our operations to 3 continents, serving clients worldwide.' },
        { year: '2023', title: 'Innovation Award', description: 'Recognized as the most innovative digital agency by TechDesign Weekly.' },
        { year: '2025', title: 'The Future', description: 'Pioneering the next generation of web3 and immersive web experiences.' }
    ];

    return (
        <div className="about-page" ref={timelineRef}>
            <section className="about-hero">
                <h1>Crafting The Extraordinary</h1>
                <p>
                    We are a team of visionaries, developers, and artists united by a single purpose:
                    to create digital experiences that leave a lasting impact.
                </p>
            </section>

            <section className="timeline-section">
                {story.map((item, index) => (
                    <div className="timeline-item" key={index}>
                        <div className="timeline-year">{item.year}</div>
                        <div className="timeline-content">
                            <h3>{item.title}</h3>
                            <p>{item.description}</p>
                        </div>
                    </div>
                ))}
            </section>
        </div>
    );
};

export default About;
