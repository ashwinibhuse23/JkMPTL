import React, { useEffect, useRef } from 'react';
import "./AerospacePortfolio.css";
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TbPlane, TbPlaneDeparture, TbShieldChevron, TbHelicopter } from "react-icons/tb";

gsap.registerPlugin(ScrollTrigger);

const AerospacePortfolioData = [
    { 
        image: "/images/aero/commercial-aircraft.jpeg", 
        text: "COMMERCIAL AIRCRAFT", 
        icon: <TbPlane size={32} color="#E81C3D" strokeWidth={1.5} /> 
    },
    { 
        image: "/images/aero/business-jets.jpeg", 
        text: "BUSINESS JETS", 
        icon: <TbPlaneDeparture size={32} color="#E81C3D" strokeWidth={1.5} /> 
    },
    { 
        image: "/images/aero/defence-aviation.jpeg", 
        text: "DEFENCE AVIATION", 
        icon: <TbShieldChevron size={32} color="#E81C3D" strokeWidth={1.5} /> 
    },
    { 
        image: "/images/aero/helicopter.jpeg", 
        text: "HELICOPTER PROGRAMS", 
        icon: <TbHelicopter size={32} color="#E81C3D" strokeWidth={1.5} /> 
    },
];

const AerospacePortfolio = () => {
    const sectionRef = useRef(null);
    const badgeRef = useRef(null);
    const titleRef = useRef(null);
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

            // 3. Description reveal
            gsap.fromTo(descRef.current,
                { autoAlpha: 0, y: 45, filter: 'blur(10px)' },
                {
                    autoAlpha: 1, y: 0, filter: 'blur(0px)',
                    duration: 2.0,
                    ease: 'power3.out',
                    delay: 0.45,
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 82%',
                        once: true,
                    }
                }
            );

            // 4. Staggered card entrance
            gsap.fromTo(cardsRef.current,
                { autoAlpha: 0, y: 55, scale: 0.92, filter: 'blur(10px)' },
                {
                    autoAlpha: 1, y: 0, scale: 1, filter: 'blur(0px)',
                    duration: 2.0,
                    stagger: 0.18,
                    ease: 'power3.out',
                    delay: 0.55,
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
        <section ref={sectionRef} className="aero-portfolio-section">
            <div className="container aero-custom-container">
                <div className="aero-header-container">
                    <div className="section-title">
                        {/* Pill Badge Tag */}
                        <div ref={badgeRef} className="aero-portfolio-badge">
                            <span className="aero-portfolio-badge-dot" />
                            Our Portfolio
                        </div>

                        <h2 ref={titleRef}>
                            AEROSPACE PORTFOLIO
                        </h2>
                        <p ref={descRef} className="mt-3">
                            JK Maini offers a comprehensive product portfolio that caters to a wide spectrum of manufacturing, construction, automotive, and industrial needs. Our range includes:
                        </p>
                    </div>
                </div>

                <div className="aero-grid-container">
                    <div className="aero-grid">
                        {AerospacePortfolioData.map((item, index) => (
                            <div 
                                key={index} 
                                ref={(el) => (cardsRef.current[index] = el)}
                                className="aero-card-new"
                            >
                                <div className="aero-image-wrapper">
                                    <img src={item.image} alt={item.text} className="aero-card-img" />
                                </div>
                                <div className="aero-card-divider">
                                    <div className="aero-card-dot" />
                                </div>
                                <div className="aero-card-content-new">
                                    <div className="aero-card-icon">
                                        {item.icon}
                                    </div>
                                    <h3 className="aero-card-title-new">
                                        {item.text}
                                    </h3>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AerospacePortfolio;