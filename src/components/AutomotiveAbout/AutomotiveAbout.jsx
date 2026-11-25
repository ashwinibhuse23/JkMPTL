import React, { useEffect, useRef } from 'react';
import './AutomotiveAbout.css';

const AutomotiveAbout = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('aib-visible');
                    }
                });
            },
            { threshold: 0.15 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, []);

    return (
        <div ref={sectionRef} className="our-industries">
            <div className="container">
                <div className="row align-items-center">

                    {/* ── Left: Text Content ── */}
                    <div className="col-lg-6 aib-left-reveal">
                        <div className="our-industries-content">
                            <div className="section-title">

                                {/* Pill Badge */}
                                <div className="our-industries-badge">
                                    <span className="our-industries-badge-dot" />
                                    JK Maini Precision Technology
                                </div>

                                {/* Heading */}
                                <h2>
                                    PRECISION THAT DRIVES MOBILITY.<br />
                                    LEADERSHIP THAT SHAPES INDUSTRY
                                </h2>

                                {/* Paragraphs */}
                                <p>
                                    JK Maini Precision Technology Ltd. (JKMPTL) stands as a dominant force in the global auto components industry, delivering critical components that power the world's most trusted mobility brands. We hold a market-leading share across India's passenger and commercial vehicle segments, supplying to top OEMs and Tier-1 partners. Our leadership is built on decades of engineering expertise, deep partnerships, and an unrelenting focus on precision, reliability, and performance at scale.
                                </p>
                                <p>
                                    As the only domestic manufacturer of flexplates in India, we meet a significant share of the nation's demand for passenger vehicles. We are also making critical components for fuel injection systems and other automotive applications, combining scale with specialization and positioning JK Maini as a complete partner for mission-critical powertrain and motion technologies.
                                </p>
                                <p>
                                    With advanced manufacturing, future-ready technologies, and global quality systems, we are not just meeting the needs of today's mobility platforms, we're engineering what's next.
                                </p>

                            </div>
                        </div>
                    </div>

                    {/* ── Right: Image Composition ── */}
                    <div className="col-lg-6 aib-right-reveal">
                        <div className="our-industries-image-wrap">
                            <img
                                src="/images/automotive-right.png"
                                alt="JK Maini Automotive Precision Manufacturing"
                                className="aib-img"
                            />
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default AutomotiveAbout;