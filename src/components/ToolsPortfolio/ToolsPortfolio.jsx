import React, { useEffect, useRef } from 'react';
import './ToolsPortfolio.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ButtonOne from '../ButtonOne/ButtonOne';
import { FiArrowRight } from 'react-icons/fi';

gsap.registerPlugin(ScrollTrigger);

const toolsPortfolio = [
    {
        image: '/images/tools/files.png',
        text: 'FILES',
    },
    {
        image: '/images/tools/cutting-tools.png',
        text: 'CUTTING TOOLS',
    },
    {
        image: '/images/tools/hand-tools.png',
        text: 'HAND TOOLS',
    },
    {
        image: '/images/tools/power-tools.png',
        text: 'POWER TOOLS',
    },
    {
        image: '/images/tools/power-tools-accessories.png',
        text: 'POWER TOOLS ACCESSORIES',
    },
];

const ToolsPortfolio = () => {
    const sectionRef = useRef(null);
    const badgeRef = useRef(null);
    const descRef = useRef(null);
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

            // 2. Description text reveal with blur dissolve
            gsap.fromTo(descRef.current,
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

            // 3. Staggered card entrance across 5 cards
            gsap.fromTo(cardsRef.current,
                { autoAlpha: 0, y: 55, scale: 0.92, filter: 'blur(10px)' },
                {
                    autoAlpha: 1, y: 0, scale: 1, filter: 'blur(0px)',
                    duration: 2.0,
                    stagger: 0.16,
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
        <section ref={sectionRef} className="tools-portfolio">
            <div className="container tp-custom-container">
                
                {/* ── Header ── */}
                <div className="tp-header-container">
                    <div className="tp-header-left">
                        <div className="section-title">
                            {/* Pill Badge */}
                            <div ref={badgeRef} className="tools-portfolio-badge">
                                <span className="tools-portfolio-badge-dot" />
                                OUR PORTFOLIO
                            </div>
                            
                            <p ref={descRef} className="tp-header-desc">
                                We Offer A Comprehensive Product Portfolio That Caters To A Wide Spectrum
                                Of Manufacturing, Construction, Automotive, And Industrial Needs. Our Range Includes:
                            </p>
                        </div>
                    </div>
                </div>

                {/* ── 5 Card Grid ── */}
                <div className="tp-grid-container">
                    <div className="tp-grid">
                        {toolsPortfolio.map((item, index) => (
                            <div 
                                key={index} 
                                ref={(el) => (cardsRef.current[index] = el)}
                                className="tp-card"
                            >
                                <div className="tp-card-image-box">
                                    <img src={item.image} alt={item.text} className="tp-card-image" />
                                </div>
                                <div className="tp-card-content">
                                    <h3 className="tp-card-title">{item.text}</h3>
                                    <ButtonOne
                                        text="Explore More"
                                        icon={<FiArrowRight />}
                                        iconPosition="left"
                                        withIconBg={true}
                                        size="small"
                                        className="tp-card-btn"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
};

export default ToolsPortfolio;