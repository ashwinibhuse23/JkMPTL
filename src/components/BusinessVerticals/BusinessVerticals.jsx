import React, { useEffect, useRef } from 'react';
import './BusinessVerticals.css';
import { FiArrowRight } from 'react-icons/fi';
import ButtonOne from '../ButtonOne/ButtonOne';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const BusinessVerticals = () => {
    const sectionRef = useRef(null);
    const headerBadgeRef = useRef(null);
    const headerTitleRef = useRef(null);
    const leftCardRef = useRef(null);
    const rightCardRef = useRef(null);


    useEffect(() => {
        const ctx = gsap.context(() => {
            // Header animations
            if (headerBadgeRef.current) {
                gsap.fromTo(
                    headerBadgeRef.current,
                    { y: -30, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 1.4,
                        ease: 'power2.out',
                        scrollTrigger: {
                            trigger: sectionRef.current,
                            start: 'top 80%',
                        },
                    }
                );
            }

            if (headerTitleRef.current) {
                gsap.fromTo(
                    headerTitleRef.current,
                    { y: 40, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 1.6,
                        delay: 0.25,
                        ease: 'power2.out',
                        scrollTrigger: {
                            trigger: sectionRef.current,
                            start: 'top 80%',
                        },
                    }
                );
            }

            // Left Card Entrance
            if (leftCardRef.current) {
                gsap.fromTo(
                    leftCardRef.current,
                    { x: -80, opacity: 0, scale: 0.95 },
                    {
                        x: 0,
                        opacity: 1,
                        scale: 1,
                        duration: 1.8,
                        ease: 'power2.out',
                        scrollTrigger: {
                            trigger: leftCardRef.current,
                            start: 'top 85%',
                        },
                    }
                );

                // Internal left card content stagger
                const leftItems = leftCardRef.current.querySelectorAll('.bv-card-logo, .bv-card-title, .bv-card-subtitle, .bv-card-desc, .custom-button');
                gsap.fromTo(
                    leftItems,
                    { y: 25, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 1.2,
                        stagger: 0.15,
                        delay: 0.3,
                        ease: 'power2.out',
                        scrollTrigger: {
                            trigger: leftCardRef.current,
                            start: 'top 80%',
                        },
                    }
                );
            }

            // Right Card Entrance
            if (rightCardRef.current) {
                gsap.fromTo(
                    rightCardRef.current,
                    { x: 80, opacity: 0, scale: 0.95 },
                    {
                        x: 0,
                        opacity: 1,
                        scale: 1,
                        duration: 1.8,
                        ease: 'power2.out',
                        scrollTrigger: {
                            trigger: rightCardRef.current,
                            start: 'top 85%',
                        },
                    }
                );

                // Internal right card content stagger
                const rightItems = rightCardRef.current.querySelectorAll('.bv-card-logo, .bv-card-title, .bv-card-subtitle, .bv-card-desc, .custom-button');
                gsap.fromTo(
                    rightItems,
                    { y: 25, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 1.2,
                        stagger: 0.15,
                        delay: 0.3,
                        ease: 'power2.out',
                        scrollTrigger: {
                            trigger: rightCardRef.current,
                            start: 'top 80%',
                        },
                    }
                );
            }


        }, sectionRef);

        return () => ctx.revert();
    }, []);

    // Hover Animation Handlers using GSAP (Slow & Silky)
    const handleCardMouseEnter = (cardRef) => {
        if (!cardRef.current) return;
        const bgImg = cardRef.current.querySelector('.bv-card-bg-img');
        const content = cardRef.current.querySelector('.bv-card-content');

        gsap.to(cardRef.current, {
            y: -8,
            scale: 1.015,
            boxShadow: '0 28px 60px rgba(0, 0, 0, 0.35)',
            duration: 0.8,
            ease: 'power2.out',
        });

        if (bgImg) {
            gsap.to(bgImg, {
                scale: 1.12,
                duration: 1.4,
                ease: 'power2.out',
            });
        }

        if (content) {
            gsap.to(content, {
                y: -2,
                duration: 0.8,
                ease: 'power2.out',
            });
        }
    };

    const handleCardMouseLeave = (cardRef) => {
        if (!cardRef.current) return;
        const bgImg = cardRef.current.querySelector('.bv-card-bg-img');
        const content = cardRef.current.querySelector('.bv-card-content');

        gsap.to(cardRef.current, {
            y: 0,
            scale: 1,
            boxShadow: '0 16px 40px rgba(0, 0, 0, 0.16)',
            duration: 0.8,
            ease: 'power2.out',
        });

        if (bgImg) {
            gsap.to(bgImg, {
                scale: 1,
                duration: 1.4,
                ease: 'power2.out',
            });
        }

        if (content) {
            gsap.to(content, {
                y: 0,
                duration: 0.8,
                ease: 'power2.out',
            });
        }
    };

    return (
        <section className="bv-section" ref={sectionRef}>
            <div className="bv-container">

                {/* Section Header */}
                <div className="bv-header">
                    <div className="bv-pill-badge" ref={headerBadgeRef}>
                        <span className="bv-badge-dot"></span>
                        <span>Our Business Verticals</span>
                    </div>
                    <h2 className="bv-main-headline" ref={headerTitleRef}>
                        A STRATEGIC CONVERGENCE OF TWO BUSINESS PILLARS,<br />
                        DELIVERING PRECISION, SPARKING INNOVATION,<br />
                        AND POWERING FUTURE-READY GROWTH.
                    </h2>
                </div>

                {/* Main 2-Card Layout with Ampersand Divider */}
                <div className="bv-cards-wrapper">

                    {/* LEFT CARD — AUTOMOTIVE AND INDUSTRIAL COMPONENTS */}
                    <div 
                        className="bv-card bv-card-red" 
                        ref={leftCardRef}
                        onMouseEnter={() => handleCardMouseEnter(leftCardRef)}
                        onMouseLeave={() => handleCardMouseLeave(leftCardRef)}
                    >
                        <div className="bv-card-content">
                            {/* Logo */}
                            <div className="bv-card-logo">
                                <img src="/images/JK-Maini.svg" alt="JK Maini Precision Technology" />
                            </div>

                            {/* Content Body */}
                            <div className="bv-card-body">
                                <h3 className="bv-card-title">
                                    Automotive and Industrial Components
                                </h3>
                                <h4 className="bv-card-subtitle">
                                    Engineering Precision for Performance
                                </h4>
                                <p className="bv-card-desc">
                                    A trusted OEM supplier of precision automotive components, delivering high-performance parts built to precise engineering standards.
                                </p>
                            </div>

                            {/* Action Button */}
                            <ButtonOne 
                                text="Visit Site" 
                                icon={<FiArrowRight />} 
                                iconPosition="right" 
                                link="/automotive" 
                                size="small"
                            />
                        </div>

                        {/* Right Background Image */}
                        <div className="bv-card-bg-image-wrapper">
                            <img src="/images/automobile.png" alt="Automotive Components" className="bv-card-bg-img" />
                            <div className="bv-card-overlay-red"></div>
                        </div>
                    </div>



                    {/* RIGHT CARD — TOOLS & HARDWARE */}
                    <div 
                        className="bv-card bv-card-blue" 
                        ref={rightCardRef}
                        onMouseEnter={() => handleCardMouseEnter(rightCardRef)}
                        onMouseLeave={() => handleCardMouseLeave(rightCardRef)}
                    >
                        <div className="bv-card-content">
                            {/* Logo */}
                            <div className="bv-card-logo bv-card-logo-tools">
                                <img src="/images/jk-super-and-hammer.png" alt="Super Drive Tools & Hardware" />
                            </div>

                            {/* Content Body */}
                            <div className="bv-card-body">
                                <h3 className="bv-card-title">
                                    Tools &amp; Hardware
                                </h3>
                                <h4 className="bv-card-subtitle">
                                    Craftsmanship That Empowers Professionals
                                </h4>
                                <p className="bv-card-desc">
                                    We bring over seven decades of expertise in delivering high-quality tools and hardware solutions trusted by professionals across industries.
                                </p>
                            </div>

                            {/* Action Button */}
                            <ButtonOne 
                                text="Visit Site" 
                                icon={<FiArrowRight />} 
                                iconPosition="right" 
                                link="/tools-and-hardware" 
                                size="small"
                            />
                        </div>

                        {/* Right Background Image */}
                        <div className="bv-card-bg-image-wrapper">
                            <img src="/images/tools.png" alt="Tools & Hardware" className="bv-card-bg-img" />
                            <div className="bv-card-overlay-blue"></div>
                        </div>
                    </div>

                </div>

            </div>
        </section>
    );
};

export default BusinessVerticals;
