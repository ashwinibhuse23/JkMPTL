import React, { useEffect, useRef } from 'react';
import './ToolsAbout.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const ToolsAbout = () => {
    const sectionRef = useRef(null);
    const badgeRef = useRef(null);
    const headingRef = useRef(null);
    const paraRef = useRef(null);
    const imageRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // 1. Badge reveal — slow smooth pop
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

            // 2. Heading reveal with slow blur dissolve
            gsap.fromTo(headingRef.current,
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

            // 3. Paragraph reveal — slow float
            gsap.fromTo(paraRef.current,
                { autoAlpha: 0, y: 50 },
                {
                    autoAlpha: 1, y: 0,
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

            // 4. Right Image reveal — silky slow scale and blur
            gsap.fromTo(imageRef.current,
                { autoAlpha: 0, y: 55, scale: 0.92, filter: 'blur(10px)' },
                {
                    autoAlpha: 1, y: 0, scale: 1, filter: 'blur(0px)',
                    duration: 2.2,
                    ease: 'power3.out',
                    delay: 0.6,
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
        <section ref={sectionRef} className="tools-about-section">
            <div className="container">
                <div className="row align-items-center">

                    {/* ── Left: Text Content ── */}
                    <div className="col-lg-6">
                        <div className="tools-about-content">
                            <div className="section-title">

                                {/* Pill Badge */}
                                <div ref={badgeRef} className="tools-about-badge">
                                    <span className="tools-about-badge-dot" />
                                    Precision in Every Cut
                                </div>

                                {/* Heading */}
                                <h2 ref={headingRef}>
                                    THE TOOLS &amp; HARDWARE<br />
                                    LEGACY OF JK FILES
                                </h2>

                                {/* Paragraph */}
                                <p ref={paraRef}>
                                    At JK Files, we bring over seven decades of expertise in delivering high-quality
                                    tools and hardware solutions trusted by professionals across industries. As a core
                                    part of JK Maini, our tools and hardware business stands as a symbol of precision,
                                    performance, and reliability.
                                </p>

                            </div>
                        </div>
                    </div>

                    {/* ── Right: Image Composition ── */}
                    <div className="col-lg-6">
                        <div ref={imageRef} className="tools-about-image-wrap">
                            <img
                                src="/images/tools-right.png"
                                alt="The Tools & Hardware Legacy of JK Files"
                                className="tab-img"
                            />
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default ToolsAbout;