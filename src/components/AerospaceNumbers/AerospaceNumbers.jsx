import React, { useEffect, useRef } from 'react';
import '../NumbersSection/NumbersSection.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FaThLarge, FaIndustry } from 'react-icons/fa';
import { IoSettingsSharp } from 'react-icons/io5';
import { BiWorld } from 'react-icons/bi';

gsap.registerPlugin(ScrollTrigger);

const AeroNumbers = () => {
    const sectionRef = useRef(null);
    const badgeRef = useRef(null);
    const titleRef = useRef(null);
    const cardsRef = useRef([]);

    const Numbers = [
        { icon: <FaThLarge />, count: "90%", countDesc: "EXPORT DRIVEN BUSINESS" },
        { icon: <IoSettingsSharp />, count: "25+", countDesc: "CUSTOMERS" },
        { icon: <FaIndustry />, count: "2", countDesc: "DECADES OF EXPERIENCE" },
        { icon: <BiWorld />, count: "1200+", countDesc: "SKU'S" },
    ];

    useEffect(() => {
        const ctx = gsap.context(() => {
            // 1. Badge reveal
            gsap.fromTo(badgeRef.current,
                { autoAlpha: 0, y: 35, scale: 0.85 },
                {
                    autoAlpha: 1, y: 0, scale: 1,
                    duration: 1.8,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 82%',
                        once: true,
                    }
                }
            );

            // 2. Headline reveal with blur dissolve
            gsap.fromTo(titleRef.current,
                { autoAlpha: 0, y: 45, filter: 'blur(10px)' },
                {
                    autoAlpha: 1, y: 0, filter: 'blur(0px)',
                    duration: 2.0,
                    ease: 'power3.out',
                    delay: 0.25,
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 82%',
                        once: true,
                    }
                }
            );

            // 3. Staggered card entrance
            gsap.fromTo(cardsRef.current,
                { autoAlpha: 0, y: 55, scale: 0.92, filter: 'blur(10px)' },
                {
                    autoAlpha: 1, y: 0, scale: 1, filter: 'blur(0px)',
                    duration: 2.0,
                    stagger: 0.18,
                    ease: 'power3.out',
                    delay: 0.45,
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 82%',
                        once: true,
                    }
                }
            );
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="numbers-section aero-numbers-section">
            <div className="container">
                <div className="our-industries-content">
                    {/* Section Title Start */}
                    <div className="section-title">
                        <div ref={badgeRef} className="numbers-badge">
                            <span className="numbers-badge-dot" />
                            Our Impact
                        </div>

                        <h2 ref={titleRef} className="text-anime-style-3" data-cursor="-opaque">
                            A Legacy of Excellence, A Future of Innovation
                        </h2>
                    </div>
                </div>

                <div className="number-boxes parent">
                    {Numbers.map((number, index) => (
                        <div 
                            key={index} 
                            ref={(el) => (cardsRef.current[index] = el)}
                            className={`number-box div-${index}`}
                        >
                            <div className="number-box-content">
                                <div className="box-icon">
                                    {number.icon}
                                </div>
                                <div className="box-text-area">
                                    <h3 className="count">{number.count}</h3>
                                    <p className="count-desc">{number.countDesc}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AeroNumbers;