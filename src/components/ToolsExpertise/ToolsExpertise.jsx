import React, { useEffect, useRef } from 'react';
import './ToolsExpertise.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FaWrench, FaIndustry } from 'react-icons/fa';
import { MdVerified } from 'react-icons/md';

gsap.registerPlugin(ScrollTrigger);

const ToolsExpertise = () => {
    const sectionRef = useRef(null);
    const leftColRef = useRef(null);
    const badgeRef = useRef(null);
    const headlineRef = useRef(null);
    const materialsRef = useRef(null);
    const complianceRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // 1. Left icon column reveal
            gsap.fromTo(leftColRef.current,
                { autoAlpha: 0, x: -45, scale: 0.92, filter: 'blur(10px)' },
                {
                    autoAlpha: 1, x: 0, scale: 1, filter: 'blur(0px)',
                    duration: 1.8,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 82%',
                        once: true,
                    }
                }
            );

            // 2. Pill badge reveal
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

            // 3. Headline reveal with blur dissolve
            gsap.fromTo(headlineRef.current,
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

            // 4. Materials info block reveal
            gsap.fromTo(materialsRef.current,
                { autoAlpha: 0, y: 50, filter: 'blur(10px)' },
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

            // 5. Compliance info block reveal
            gsap.fromTo(complianceRef.current,
                { autoAlpha: 0, y: 50, filter: 'blur(10px)' },
                {
                    autoAlpha: 1, y: 0, filter: 'blur(0px)',
                    duration: 2.0,
                    ease: 'power3.out',
                    delay: 0.65,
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
        <section ref={sectionRef} className="te-section">
            <div className="te-outer-wrap">

                {/* ── Left: Split Icon Column ── */}
                <div ref={leftColRef} className="te-left-col">

                    {/* Icon 1 — Tools */}
                    <div className="te-icon-slot">
                        <div className="te-icon-ripple te-ripple-red">
                            <span className="te-ring te-ring-2" />
                            <span className="te-ring te-ring-1" />
                            <div className="te-icon-circle te-icon-circle-red">
                                <FaWrench />
                            </div>
                        </div>
                        <span className="te-icon-label">Tools</span>
                    </div>

                    {/* Divider */}
                    <div className="te-icon-divider" />

                    {/* Icon 2 — Hardware */}
                    <div className="te-icon-slot">
                        <div className="te-icon-ripple te-ripple-dark">
                            <span className="te-ring te-ring-2" />
                            <span className="te-ring te-ring-1" />
                            <div className="te-icon-circle te-icon-circle-dark">
                                <FaIndustry />
                            </div>
                        </div>
                        <span className="te-icon-label">Hardware</span>
                    </div>

                </div>

                {/* ── Right: Content Area ── */}
                <div className="te-right-col">
                    <div className="te-content-wrap">

                        {/* Section Header */}
                        <div className="te-head">
                            <div ref={badgeRef} className="te-badge">
                                <span className="te-badge-dot" />
                                OUR EXPERTISE IN
                            </div>
                            <h2 ref={headlineRef} className="te-headline">TOOLS &amp; HARDWARE</h2>
                        </div>

                        {/* Block 1: Materials */}
                        <div ref={materialsRef} className="te-info-block">
                            <h3 className="te-block-title">Materials, Tolerances &amp; Volume</h3>
                            <ul className="te-bullet-list">
                                <li className="te-bullet-item">
                                    <span className="te-bullet-dot" />
                                    <p className="te-bullet-text">
                                        <span className="te-bullet-key">Materials:</span>
                                        Expertise in steel, stainless steel, aluminum &amp; plastics, in various finishes
                                    </p>
                                </li>
                                <li className="te-bullet-item">
                                    <span className="te-bullet-dot" />
                                    <p className="te-bullet-text">
                                        <span className="te-bullet-key">Tolerances:</span>
                                        Precision machining to tight tolerances for perfect fit and performance
                                    </p>
                                </li>
                                <li className="te-bullet-item">
                                    <span className="te-bullet-dot" />
                                    <p className="te-bullet-text">
                                        <span className="te-bullet-key">Volume Capability:</span>
                                        From one-off prototypes to mass production (batch or CNC)
                                    </p>
                                </li>
                            </ul>
                        </div>

                        {/* Dotted Separator */}
                        <div className="te-separator" />

                        {/* Block 2: Compliance */}
                        <div ref={complianceRef} className="te-info-block te-compliance-block">
                            <div className="te-compliance-icon">
                                <MdVerified />
                            </div>
                            <div>
                                <h3 className="te-block-title">Industry Standards &amp; Compliance</h3>
                                <p className="te-compliance-text">
                                    We manufacture hardware and tools that meet global quality standards and industry
                                    regulations, ensuring consistency, reliability, and long-term performance.
                                </p>
                            </div>
                        </div>

                    </div>
                </div>

            </div>
        </section>
    );
};

export default ToolsExpertise;
