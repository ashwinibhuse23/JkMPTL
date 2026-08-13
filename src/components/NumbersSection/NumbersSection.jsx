import React, { useEffect, useRef } from 'react';
import './NumbersSection.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AiFillProduct } from 'react-icons/ai';
import { IoSettingsSharp } from 'react-icons/io5';
import { FaIndustry } from 'react-icons/fa6';
import { MdWarehouse } from 'react-icons/md';
import { BsPeopleFill } from 'react-icons/bs';
import { BiWorld } from 'react-icons/bi';

gsap.registerPlugin(ScrollTrigger);

const NumbersSection = () => {
    const sectionRef = useRef(null);
    const badgeRef = useRef(null);
    const titleRef = useRef(null);
    const cardsRef = useRef([]);

    const numbers = [
        { icon: <AiFillProduct />, count: '2000+', countDesc: 'PRODUCT SKUs' },
        { icon: <IoSettingsSharp />, count: '10 Mn+', countDesc: 'RING GEAR' },
        { icon: <FaIndustry />, count: '13', countDesc: 'PLANTS' },
        { icon: <MdWarehouse />, count: '17', countDesc: 'WAREHOUSES' },
        { icon: <BsPeopleFill />, count: '100+', countDesc: 'CUSTOMERS' },
        { icon: <BiWorld />, count: '18+', countDesc: 'COUNTRIES' },
    ];

    useEffect(() => {
        const ctx = gsap.context(() => {
            // 1. Badge reveal
            gsap.fromTo(badgeRef.current,
                { autoAlpha: 0, y: 30, scale: 0.85 },
                {
                    autoAlpha: 1, y: 0, scale: 1,
                    duration: 1.2,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 82%',
                        once: true,
                    }
                }
            );

            // 2. Title reveal with blur dissolve
            gsap.fromTo(titleRef.current,
                { autoAlpha: 0, y: 40, filter: 'blur(8px)' },
                {
                    autoAlpha: 1, y: 0, filter: 'blur(0px)',
                    duration: 1.4,
                    ease: 'power3.out',
                    delay: 0.15,
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 82%',
                        once: true,
                    }
                }
            );

            // 3. Staggered card entrance with blur & scale
            gsap.fromTo(cardsRef.current,
                { autoAlpha: 0, y: 55, scale: 0.92, filter: 'blur(8px)' },
                {
                    autoAlpha: 1, y: 0, scale: 1, filter: 'blur(0px)',
                    duration: 1.3,
                    stagger: 0.12,
                    ease: 'power3.out',
                    delay: 0.3,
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
        <section ref={sectionRef} className="numbers-section">
            <div className="container">
                {/* ── Section Title ── */}
                <div className="section-title">
                    {/* Pill Badge */}
                    <div ref={badgeRef} className="numbers-badge">
                        <span className="numbers-badge-dot" />
                        Our Impact
                    </div>

                    <h2 ref={titleRef} className="text-anime-style-3">
                        A LEGACY OF EXCELLENCE,<br />
                        A FUTURE OF INNOVATION
                    </h2>
                </div>

                {/* ── Grid Layout ── */}
                <div className="parent">
                    {numbers.map((number, index) => (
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

export default NumbersSection;