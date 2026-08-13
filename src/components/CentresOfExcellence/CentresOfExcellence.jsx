import React, { useEffect, useRef } from 'react';
import './CentresOfExcellence.css';
import { 
    FaTruck, 
    FaGraduationCap, 
    FaEdit, 
    FaMicrochip 
} from 'react-icons/fa';

const COE_PILLARS = [
    {
        id: 'jit',
        icon: <FaTruck />,
        title: 'Just-in-Time (JIT) Fulfillment',
        description: 'We have established strategically located warehouses in the US and EU to meet our customers\' Just-in-Time (JIT) delivery requirements. This ensures reduced lead times, optimized inventory, and seamless supply chain integration.'
    },
    {
        id: 'training',
        icon: <FaGraduationCap />,
        title: 'Training & Upskilling',
        description: 'Our DOJO Center provides both real-time and simulation-based training for new workers. This hands-on approach accelerates skill development, promotes safety, and ensures operational excellence from day one on the shop floor.'
    },
    {
        id: 'validation',
        icon: <FaEdit />,
        title: 'Design Test & Validation',
        description: 'Innovation starts at the drawing board. Our in-house design & development team partners closely with clients to transform concepts into manufacturable products. We prioritize performance, manufacturability, and cost-efficiency leveraging advanced tools & engineering know-how to deliver production-ready components.'
    },
    {
        id: 'digital',
        icon: <FaMicrochip />,
        title: 'Robust Digital Systems',
        description: 'Our operations are powered by a strong backbone of digital infrastructure including advanced ERP systems, AI-enabled tools, supply chain automation, and a well-integrated dealer and distributor management platform. This ensures agility, visibility, and reliability across all business functions.'
    }
];

const CentresOfExcellence = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('coe-visible');
                    }
                });
            },
            { threshold: 0.12 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <section ref={sectionRef} className="coe-new-section" id="centres-of-excellence">
            {/* Dark gradient overlay on top of fixed background */}
            <div className="coe-section-overlay"></div>

            <div className="coe-new-container">
                
                {/* Header */}
                <div className="coe-new-header coe-header-reveal">
                    <h2 className="coe-new-title">
                        CENTRES OF EXCELLENCE
                    </h2>
                   
                    <p className="coe-new-subtitle">
                        Our Centres of Excellence are built on four key pillars that empower us to deliver precision, performance, and partnership at every stage of the manufacturing journey.
                    </p>
                </div>

                {/* 4 Card Grid */}
                <div className="coe-new-grid">
                    {COE_PILLARS.map((pillar, idx) => (
                        <div 
                            key={pillar.id} 
                            className="coe-new-card coe-card-reveal"
                            style={{ transitionDelay: `${0.22 * idx + 0.35}s` }}
                        >
                            {/* Top 3D Circular Badge with Glowing Red Arc */}
                            <div className="coe-badge-container">
                                <svg className="coe-badge-svg" viewBox="0 0 100 100">
                                    <defs>
                                        <filter id={`coe-glow-${pillar.id}`} x="-30%" y="-30%" width="160%" height="160%">
                                            <feGaussianBlur stdDeviation="3" result="blur" />
                                            <feMerge>
                                                <feMergeNode in="blur" />
                                                <feMergeNode in="SourceGraphic" />
                                            </feMerge>
                                        </filter>
                                    </defs>
                                    {/* Outer dark ring track */}
                                    <circle cx="50" cy="50" r="43" className="coe-svg-track" />
                                    {/* Continuously Rotating Glowing Red Arc & Dot */}
                                    <g className="coe-svg-rotating-group">
                                        <path 
                                            d="M 14.78 25.34 A 43 43 0 0 1 85.22 25.34" 
                                            className="coe-svg-arc" 
                                            filter={`url(#coe-glow-${pillar.id})`}
                                        />
                                        <circle cx="85.22" cy="25.34" r="4.5" className="coe-svg-dot-outer" />
                                        <circle cx="85.22" cy="25.34" r="2.5" className="coe-svg-dot-inner" />
                                    </g>
                                </svg>

                                {/* Inner Emblem with White Icon */}
                                <div className="coe-badge-inner-disk">
                                    <span className="coe-badge-icon">{pillar.icon}</span>
                                </div>
                            </div>

                            {/* Red Accent Bar */}
                            <div className="coe-card-red-bar"></div>

                            {/* Card Content */}
                            <h3 className="coe-card-main-title">{pillar.title}</h3>
                            <p className="coe-card-description-text">{pillar.description}</p>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
};

export default CentresOfExcellence;
