import React, { useEffect, useRef } from 'react';
import './ToolsNumbers.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AiFillProduct } from 'react-icons/ai';
import { IoSettingsSharp } from 'react-icons/io5';
import { FaIndustry } from 'react-icons/fa6';
import { BiWorld } from 'react-icons/bi';

gsap.registerPlugin(ScrollTrigger);

const toolsNumbersData = [
    { icon: <AiFillProduct />, count: '5000+', countDesc: 'PRODUCT SKUs' },
    { icon: <IoSettingsSharp />, count: '1000+', countDesc: 'DEALERS GLOBALLY' },
    { icon: <FaIndustry />, count: '4', countDesc: 'PLANTS' },
    { icon: <BiWorld />, count: '55+', countDesc: 'COUNTRIES' },
];

const ToolsNumbers = () => {
    const sectionRef = useRef(null);
    const badgeRef = useRef(null);
    const titleRef = useRef(null);
    const cardsRef = useRef([]);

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

            // 2. Title reveal with blur dissolve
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
        <section ref={sectionRef} className="tools-numbers-section">
            <div className="container">
                {/* ── Section Title ── */}
                <div className="section-title">
                    {/* Pill Badge */}
                    <div ref={badgeRef} className="tools-numbers-badge">
                        <span className="tools-numbers-badge-dot" />
                        Our Impact
                    </div>

                    <h2 ref={titleRef} className="text-anime-style-3">
                        A LEGACY OF EXCELLENCE, A FUTURE OF INNOVATION
                    </h2>
                </div>

                {/* ── 4-Column Grid Layout ── */}
                <div className="tools-numbers-grid">
                    {toolsNumbersData.map((item, index) => (
                        <div 
                            key={index} 
                            ref={(el) => (cardsRef.current[index] = el)}
                            className="tools-number-box"
                        >
                            <div className="tools-number-box-content">
                                <div className="tools-box-icon">
                                    {item.icon}
                                </div>
                                <div className="tools-box-text">
                                    <h3 className="count">{item.count}</h3>
                                    <p className="count-desc">{item.countDesc}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default ToolsNumbers;
