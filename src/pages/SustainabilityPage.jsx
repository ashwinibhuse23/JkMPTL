import React, { useState, useEffect, useRef } from 'react';
import PageHeader from '../components/AboutHeader/PageHeader';
import ButtonOne from '../components/ButtonOne/ButtonOne';
import PartnerModal from '../components/PartnerModal/PartnerModal';
import { FiArrowRight } from 'react-icons/fi';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './SustainabilityPage.css';

gsap.registerPlugin(ScrollTrigger);

const SustainabilityPage = () => {
    const [isPartnerModalOpen, setIsPartnerModalOpen] = useState(false);
    const energySectionRef = useRef(null);
    const stewardshipSectionRef = useRef(null);
    const governanceSectionRef = useRef(null);

    // GSAP Refs for Sustainability Goals Section
    const sgSectionRef = useRef(null);
    const sgBadgeRef = useRef(null);
    const sgHeadingRef = useRef(null);
    const sgDescRef = useRef(null);
    const sgCardsGridRef = useRef(null);

    // GSAP Refs for Performance Indicators Section
    const eepBadgeRef = useRef(null);
    const eepHeadingRef = useRef(null);
    const eepSubtitleRef = useRef(null);
    const eepGraphCardRef = useRef(null);
    const impactBarRef = useRef(null);
    const impactTagRef = useRef(null);
    const impactItemsRef = useRef(null);

    // GSAP Refs for Environmental Stewardship Section
    const esHeadingRef = useRef(null);
    const esSubtitleRef = useRef(null);
    const esOrbitStageRef = useRef(null);
    const esOrbitSvgRef = useRef(null);
    const esOrbitRingRef = useRef(null);
    const esGlobeRef = useRef(null);
    const esImpactBarRef = useRef(null);
    const esImpactTagRef = useRef(null);
    const esImpactItemsRef = useRef(null);

    // GSAP Refs for Governance & Ethics Section
    const geHeadingRef = useRef(null);
    const geSubtitleRef = useRef(null);
    const geOrbitStageRef = useRef(null);
    const geOrbitSvgRef = useRef(null);
    const geOrbitRingRef = useRef(null);
    const geGlobeRef = useRef(null);
    const geImpactBarRef = useRef(null);
    const geImpactTagRef = useRef(null);
    const geImpactItemsRef = useRef(null);

    // GSAP Refs for Trust & Transparency (Certifications & Compliance) Section
    const certSectionRef = useRef(null);
    const certBadgeRef = useRef(null);
    const certHeadingRef = useRef(null);
    const certSubtitleRef = useRef(null);
    const certTimelineRef = useRef(null);

    // GSAP Refs for Reports & Data Section
    const reportsSectionRef = useRef(null);
    const reportsHeadingRef = useRef(null);
    const reportsDescRef = useRef(null);
    const reportsCardsRef = useRef(null);

    // GSAP Refs for Get in Touch Section
    const gitSectionRef = useRef(null);
    const gitBadgeRef = useRef(null);
    const gitHeadingRef = useRef(null);
    const gitDescRef = useRef(null);
    const gitBtnRef = useRef(null);

    useEffect(() => {
        window.scrollTo(0, 0);
        document.title = "Sustainability | Environmental, Social & Governance (ESG) | JK Maini";

        const ctx = gsap.context(() => {
            // ── Sustainability Goals Section (Slow, Graceful Entrance) ──
            gsap.fromTo(
                sgBadgeRef.current,
                { autoAlpha: 0, y: 45, scale: 0.88 },
                {
                    autoAlpha: 1,
                    y: 0,
                    scale: 1,
                    duration: 2.2,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: sgSectionRef.current,
                        start: 'top 85%',
                        once: true,
                    },
                }
            );

            gsap.fromTo(
                sgHeadingRef.current,
                { autoAlpha: 0, y: 65 },
                {
                    autoAlpha: 1,
                    y: 0,
                    duration: 2.4,
                    ease: 'power2.out',
                    delay: 0.25,
                    scrollTrigger: {
                        trigger: sgSectionRef.current,
                        start: 'top 85%',
                        once: true,
                    },
                }
            );

            gsap.fromTo(
                sgDescRef.current,
                { autoAlpha: 0, y: 50 },
                {
                    autoAlpha: 1,
                    y: 0,
                    duration: 2.5,
                    ease: 'power2.out',
                    delay: 0.45,
                    scrollTrigger: {
                        trigger: sgSectionRef.current,
                        start: 'top 85%',
                        once: true,
                    },
                }
            );

            if (sgCardsGridRef.current) {
                const cards = sgCardsGridRef.current.querySelectorAll('.sg-card');
                if (cards.length > 0) {
                    gsap.fromTo(
                        cards,
                        { autoAlpha: 0, y: 60, scale: 0.94 },
                        {
                            autoAlpha: 1,
                            y: 0,
                            scale: 1,
                            duration: 2.2,
                            stagger: 0.25,
                            ease: 'power2.out',
                            delay: 0.6,
                            scrollTrigger: {
                                trigger: sgSectionRef.current,
                                start: 'top 82%',
                                once: true,
                            },
                        }
                    );
                }
            }

            // ── Performance Indicators (Energy & Emissions) Section ──
            gsap.fromTo(
                eepBadgeRef.current,
                { autoAlpha: 0, y: 45, scale: 0.88 },
                {
                    autoAlpha: 1,
                    y: 0,
                    scale: 1,
                    duration: 2.2,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: energySectionRef.current,
                        start: 'top 85%',
                        once: true,
                    },
                }
            );

            gsap.fromTo(
                eepHeadingRef.current,
                { autoAlpha: 0, y: 65 },
                {
                    autoAlpha: 1,
                    y: 0,
                    duration: 2.4,
                    ease: 'power2.out',
                    delay: 0.25,
                    scrollTrigger: {
                        trigger: energySectionRef.current,
                        start: 'top 85%',
                        once: true,
                    },
                }
            );

            gsap.fromTo(
                eepSubtitleRef.current,
                { autoAlpha: 0, y: 50 },
                {
                    autoAlpha: 1,
                    y: 0,
                    duration: 2.5,
                    ease: 'power2.out',
                    delay: 0.45,
                    scrollTrigger: {
                        trigger: energySectionRef.current,
                        start: 'top 85%',
                        once: true,
                    },
                }
            );

            if (eepGraphCardRef.current) {
                gsap.fromTo(
                    eepGraphCardRef.current,
                    { autoAlpha: 0, y: 65, scale: 0.95, x: 25 },
                    {
                        autoAlpha: 1,
                        y: 0,
                        scale: 1,
                        x: 0,
                        duration: 2.5,
                        ease: 'power2.out',
                        delay: 0.35,
                        scrollTrigger: {
                            trigger: energySectionRef.current,
                            start: 'top 85%',
                            once: true,
                        },
                    }
                );
            }

            if (impactBarRef.current) {
                gsap.fromTo(
                    impactBarRef.current,
                    { autoAlpha: 0, y: 55, scale: 0.96 },
                    {
                        autoAlpha: 1,
                        y: 0,
                        scale: 1,
                        duration: 2.2,
                        ease: 'power2.out',
                        scrollTrigger: {
                            trigger: impactBarRef.current,
                            start: 'top 88%',
                            once: true,
                        },
                    }
                );

                if (impactTagRef.current) {
                    gsap.fromTo(
                        impactTagRef.current,
                        { autoAlpha: 0, x: -35, scale: 0.9 },
                        {
                            autoAlpha: 1,
                            x: 0,
                            scale: 1,
                            duration: 2.0,
                            ease: 'power2.out',
                            delay: 0.25,
                            scrollTrigger: {
                                trigger: impactBarRef.current,
                                start: 'top 88%',
                                once: true,
                            },
                        }
                    );
                }

                if (impactItemsRef.current) {
                    const items = impactItemsRef.current.querySelectorAll('.sib-item');
                    if (items.length > 0) {
                        gsap.fromTo(
                            items,
                            { autoAlpha: 0, y: 35 },
                            {
                                autoAlpha: 1,
                                y: 0,
                                duration: 2.0,
                                stagger: 0.28,
                                ease: 'power2.out',
                                delay: 0.45,
                                scrollTrigger: {
                                    trigger: impactBarRef.current,
                                    start: 'top 88%',
                                    once: true,
                                },
                            }
                        );
                    }
                }
            }

            // ── Environmental Stewardship Section (Slow, Elegant Orbital Entrance) ──
            gsap.fromTo(
                esHeadingRef.current,
                { autoAlpha: 0, y: 55 },
                {
                    autoAlpha: 1,
                    y: 0,
                    duration: 3.2,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: stewardshipSectionRef.current,
                        start: 'top 85%',
                        once: true,
                    },
                }
            );

            gsap.fromTo(
                esSubtitleRef.current,
                { autoAlpha: 0, y: 35 },
                {
                    autoAlpha: 1,
                    y: 0,
                    duration: 3.2,
                    ease: 'power2.out',
                    delay: 0.35,
                    scrollTrigger: {
                        trigger: stewardshipSectionRef.current,
                        start: 'top 85%',
                        once: true,
                    },
                }
            );

            // Center Earth Globe: gentle scale & fade in
            if (esGlobeRef.current) {
                gsap.fromTo(
                    esGlobeRef.current,
                    { autoAlpha: 0, scale: 0.86, xPercent: -50, yPercent: -50 },
                    {
                        autoAlpha: 1,
                        scale: 1,
                        xPercent: -50,
                        yPercent: -50,
                        duration: 3.6,
                        ease: 'power2.out',
                        delay: 0.4,
                        scrollTrigger: {
                            trigger: stewardshipSectionRef.current,
                            start: 'top 82%',
                            once: true,
                        },
                    }
                );
            }

            // Orbital Ring: Rounded draw-in effect (stroke-dashoffset from 1257 to 0)
            if (esOrbitRingRef.current) {
                gsap.fromTo(
                    esOrbitRingRef.current,
                    { strokeDasharray: 1257, strokeDashoffset: 1257 },
                    {
                        strokeDashoffset: 0,
                        duration: 3.8,
                        ease: 'power1.inOut',
                        delay: 0.3,
                        scrollTrigger: {
                            trigger: stewardshipSectionRef.current,
                            start: 'top 82%',
                            once: true,
                        },
                    }
                );
            }

            // Orbital Ring SVG: slow rounded rotation from -90deg to 0deg, then gentle continuous orbit
            if (esOrbitSvgRef.current) {
                gsap.fromTo(
                    esOrbitSvgRef.current,
                    { autoAlpha: 0, scale: 0.9, rotation: -90 },
                    {
                        autoAlpha: 1,
                        scale: 1,
                        rotation: 0,
                        duration: 3.8,
                        ease: 'power2.out',
                        delay: 0.3,
                        scrollTrigger: {
                            trigger: stewardshipSectionRef.current,
                            start: 'top 82%',
                            once: true,
                        },
                        onComplete: () => {
                            gsap.to(esOrbitSvgRef.current, {
                                rotation: 360,
                                duration: 55,
                                repeat: -1,
                                ease: 'none',
                            });
                        },
                    }
                );

                // Intermediate Orbit Dots pop in smoothly along the rounded curve
                const esDots = esOrbitSvgRef.current.querySelectorAll('.es-orbit-dot');
                if (esDots.length > 0) {
                    gsap.fromTo(
                        esDots,
                        { autoAlpha: 0, scale: 0 },
                        {
                            autoAlpha: 1,
                            scale: 1,
                            duration: 1.8,
                            stagger: 0.25,
                            ease: 'back.out(1.6)',
                            delay: 0.8,
                            scrollTrigger: {
                                trigger: stewardshipSectionRef.current,
                                start: 'top 82%',
                                once: true,
                            },
                        }
                    );
                }
            }

            // 6 Feature Nodes: slow sequential float-in
            if (esOrbitStageRef.current) {
                const nodes = esOrbitStageRef.current.querySelectorAll('.es-feature-node');
                if (nodes.length > 0) {
                    gsap.fromTo(
                        nodes,
                        { autoAlpha: 0, scale: 0.82, xPercent: -50, yPercent: -50 },
                        {
                            autoAlpha: 1,
                            scale: 1,
                            xPercent: -50,
                            yPercent: -50,
                            duration: 3.0,
                            stagger: 0.35,
                            ease: 'power2.out',
                            delay: 0.7,
                            scrollTrigger: {
                                trigger: stewardshipSectionRef.current,
                                start: 'top 82%',
                                once: true,
                            },
                        }
                    );
                }
            }

            // Bottom Impact Highlights Bar for Environmental Stewardship
            if (esImpactBarRef.current) {
                gsap.fromTo(
                    esImpactBarRef.current,
                    { autoAlpha: 0, y: 45, scale: 0.96 },
                    {
                        autoAlpha: 1,
                        y: 0,
                        scale: 1,
                        duration: 3.0,
                        ease: 'power2.out',
                        scrollTrigger: {
                            trigger: esImpactBarRef.current,
                            start: 'top 88%',
                            once: true,
                        },
                    }
                );

                if (esImpactTagRef.current) {
                    gsap.fromTo(
                        esImpactTagRef.current,
                        { autoAlpha: 0, x: -30, scale: 0.92 },
                        {
                            autoAlpha: 1,
                            x: 0,
                            scale: 1,
                            duration: 2.8,
                            ease: 'power2.out',
                            delay: 0.3,
                            scrollTrigger: {
                                trigger: esImpactBarRef.current,
                                start: 'top 88%',
                                once: true,
                            },
                        }
                    );
                }

                if (esImpactItemsRef.current) {
                    const items = esImpactItemsRef.current.querySelectorAll('.sib-item');
                    if (items.length > 0) {
                        gsap.fromTo(
                            items,
                            { autoAlpha: 0, y: 30 },
                            {
                                autoAlpha: 1,
                                y: 0,
                                duration: 2.8,
                                stagger: 0.38,
                                ease: 'power2.out',
                                delay: 0.5,
                                scrollTrigger: {
                                    trigger: esImpactBarRef.current,
                                    start: 'top 88%',
                                    once: true,
                                },
                            }
                        );
                    }
                }
            }

            // ── Governance & Ethics Section (Slow, Graceful Orbital Entrance) ──
            gsap.fromTo(
                geHeadingRef.current,
                { autoAlpha: 0, y: 55 },
                {
                    autoAlpha: 1,
                    y: 0,
                    duration: 3.2,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: governanceSectionRef.current,
                        start: 'top 85%',
                        once: true,
                    },
                }
            );

            gsap.fromTo(
                geSubtitleRef.current,
                { autoAlpha: 0, y: 35 },
                {
                    autoAlpha: 1,
                    y: 0,
                    duration: 3.2,
                    ease: 'power2.out',
                    delay: 0.35,
                    scrollTrigger: {
                        trigger: governanceSectionRef.current,
                        start: 'top 85%',
                        once: true,
                    },
                }
            );

            // Center Visual (Ethics.png): gentle scale & fade in
            if (geGlobeRef.current) {
                gsap.fromTo(
                    geGlobeRef.current,
                    { autoAlpha: 0, scale: 0.86, xPercent: -50, yPercent: -50 },
                    {
                        autoAlpha: 1,
                        scale: 1,
                        xPercent: -50,
                        yPercent: -50,
                        duration: 3.6,
                        ease: 'power2.out',
                        delay: 0.4,
                        scrollTrigger: {
                            trigger: governanceSectionRef.current,
                            start: 'top 82%',
                            once: true,
                        },
                    }
                );
            }

            // Orbital Ring: Rounded draw-in effect (stroke-dashoffset from 1257 to 0)
            if (geOrbitRingRef.current) {
                gsap.fromTo(
                    geOrbitRingRef.current,
                    { strokeDasharray: 1257, strokeDashoffset: 1257 },
                    {
                        strokeDashoffset: 0,
                        duration: 3.8,
                        ease: 'power1.inOut',
                        delay: 0.3,
                        scrollTrigger: {
                            trigger: governanceSectionRef.current,
                            start: 'top 82%',
                            once: true,
                        },
                    }
                );
            }

            // Orbital Ring SVG: slow rounded rotation from -90deg to 0deg, then gentle continuous orbit
            if (geOrbitSvgRef.current) {
                gsap.fromTo(
                    geOrbitSvgRef.current,
                    { autoAlpha: 0, scale: 0.9, rotation: -90 },
                    {
                        autoAlpha: 1,
                        scale: 1,
                        rotation: 0,
                        duration: 3.8,
                        ease: 'power2.out',
                        delay: 0.3,
                        scrollTrigger: {
                            trigger: governanceSectionRef.current,
                            start: 'top 82%',
                            once: true,
                        },
                        onComplete: () => {
                            gsap.to(geOrbitSvgRef.current, {
                                rotation: 360,
                                duration: 55,
                                repeat: -1,
                                ease: 'none',
                            });
                        },
                    }
                );

                // Intermediate Orbit Dots pop in smoothly along the rounded curve
                const geDots = geOrbitSvgRef.current.querySelectorAll('.ge-orbit-dot');
                if (geDots.length > 0) {
                    gsap.fromTo(
                        geDots,
                        { autoAlpha: 0, scale: 0 },
                        {
                            autoAlpha: 1,
                            scale: 1,
                            duration: 1.8,
                            stagger: 0.25,
                            ease: 'back.out(1.6)',
                            delay: 0.8,
                            scrollTrigger: {
                                trigger: governanceSectionRef.current,
                                start: 'top 82%',
                                once: true,
                            },
                        }
                    );
                }
            }

            // 5 Feature Nodes: slow sequential float-in
            if (geOrbitStageRef.current) {
                const nodes = geOrbitStageRef.current.querySelectorAll('.ge-feature-node');
                if (nodes.length > 0) {
                    gsap.fromTo(
                        nodes,
                        { autoAlpha: 0, scale: 0.82, xPercent: -50, yPercent: -50 },
                        {
                            autoAlpha: 1,
                            scale: 1,
                            xPercent: -50,
                            yPercent: -50,
                            duration: 3.0,
                            stagger: 0.35,
                            ease: 'power2.out',
                            delay: 0.7,
                            scrollTrigger: {
                                trigger: governanceSectionRef.current,
                                start: 'top 82%',
                                once: true,
                            },
                        }
                    );
                }
            }

            // Bottom Impact Highlights Bar for Governance & Ethics
            if (geImpactBarRef.current) {
                gsap.fromTo(
                    geImpactBarRef.current,
                    { autoAlpha: 0, y: 45, scale: 0.96 },
                    {
                        autoAlpha: 1,
                        y: 0,
                        scale: 1,
                        duration: 3.0,
                        ease: 'power2.out',
                        scrollTrigger: {
                            trigger: geImpactBarRef.current,
                            start: 'top 88%',
                            once: true,
                        },
                    }
                );

                if (geImpactTagRef.current) {
                    gsap.fromTo(
                        geImpactTagRef.current,
                        { autoAlpha: 0, x: -30, scale: 0.92 },
                        {
                            autoAlpha: 1,
                            x: 0,
                            scale: 1,
                            duration: 2.8,
                            ease: 'power2.out',
                            delay: 0.3,
                            scrollTrigger: {
                                trigger: geImpactBarRef.current,
                                start: 'top 88%',
                                once: true,
                            },
                        }
                    );
                }

                if (geImpactItemsRef.current) {
                    const items = geImpactItemsRef.current.querySelectorAll('.sib-item');
                    if (items.length > 0) {
                        gsap.fromTo(
                            items,
                            { autoAlpha: 0, y: 30 },
                            {
                                autoAlpha: 1,
                                y: 0,
                                duration: 2.8,
                                stagger: 0.38,
                                ease: 'power2.out',
                                delay: 0.5,
                                scrollTrigger: {
                                    trigger: geImpactBarRef.current,
                                    start: 'top 88%',
                                    once: true,
                                },
                            }
                        );
                    }
                }
            }

            // ── Trust & Transparency (Certifications & Compliance) Section (Slow, Graceful Reveal) ──
            gsap.fromTo(
                certBadgeRef.current,
                { autoAlpha: 0, y: 35, scale: 0.9 },
                {
                    autoAlpha: 1,
                    y: 0,
                    scale: 1,
                    duration: 2.8,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: certSectionRef.current,
                        start: 'top 85%',
                        once: true,
                    },
                }
            );

            gsap.fromTo(
                certHeadingRef.current,
                { autoAlpha: 0, y: 55 },
                {
                    autoAlpha: 1,
                    y: 0,
                    duration: 3.2,
                    ease: 'power2.out',
                    delay: 0.2,
                    scrollTrigger: {
                        trigger: certSectionRef.current,
                        start: 'top 85%',
                        once: true,
                    },
                }
            );

            gsap.fromTo(
                certSubtitleRef.current,
                { autoAlpha: 0, y: 35 },
                {
                    autoAlpha: 1,
                    y: 0,
                    duration: 3.2,
                    ease: 'power2.out',
                    delay: 0.35,
                    scrollTrigger: {
                        trigger: certSectionRef.current,
                        start: 'top 85%',
                        once: true,
                    },
                }
            );

            if (certTimelineRef.current) {
                const nodes = certTimelineRef.current.querySelectorAll('.cert-node');
                const connectors = certTimelineRef.current.querySelectorAll('.cert-connector');

                if (nodes.length > 0) {
                    gsap.fromTo(
                        nodes,
                        { autoAlpha: 0, y: 45, scale: 0.88 },
                        {
                            autoAlpha: 1,
                            y: 0,
                            scale: 1,
                            duration: 2.8,
                            stagger: 0.32,
                            ease: 'power2.out',
                            delay: 0.5,
                            scrollTrigger: {
                                trigger: certTimelineRef.current,
                                start: 'top 85%',
                                once: true,
                            },
                        }
                    );
                }

                if (connectors.length > 0) {
                    gsap.fromTo(
                        connectors,
                        { autoAlpha: 0, scale: 0.5 },
                        {
                            autoAlpha: 1,
                            scale: 1,
                            duration: 2.6,
                            stagger: 0.32,
                            ease: 'power2.out',
                            delay: 0.65,
                            scrollTrigger: {
                                trigger: certTimelineRef.current,
                                start: 'top 85%',
                                once: true,
                            },
                        }
                    );
                }
            }

            // Soft rounded breathing pulse on the central halos
            gsap.to('.es-globe-halo, .ge-globe-halo', {
                scale: 1.14,
                opacity: 0.85,
                duration: 3.8,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut',
            });

            // ── Reports & Data Section (Slow, Graceful Reveal) ──
            gsap.fromTo(
                reportsHeadingRef.current,
                { autoAlpha: 0, x: -45, y: 15 },
                {
                    autoAlpha: 1,
                    x: 0,
                    y: 0,
                    duration: 3.0,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: reportsSectionRef.current,
                        start: 'top 85%',
                        once: true,
                    },
                }
            );

            gsap.fromTo(
                reportsDescRef.current,
                { autoAlpha: 0, x: -35 },
                {
                    autoAlpha: 1,
                    x: 0,
                    duration: 3.0,
                    ease: 'power2.out',
                    delay: 0.25,
                    scrollTrigger: {
                        trigger: reportsSectionRef.current,
                        start: 'top 85%',
                        once: true,
                    },
                }
            );

            if (reportsCardsRef.current) {
                const cards = reportsCardsRef.current.querySelectorAll('.report-card');
                const downloadBtns = reportsCardsRef.current.querySelectorAll('.report-download-btn');

                if (cards.length > 0) {
                    gsap.fromTo(
                        cards,
                        { autoAlpha: 0, y: 60, scale: 0.9 },
                        {
                            autoAlpha: 1,
                            y: 0,
                            scale: 1,
                            duration: 2.8,
                            stagger: 0.35,
                            ease: 'power2.out',
                            delay: 0.45,
                            scrollTrigger: {
                                trigger: reportsSectionRef.current,
                                start: 'top 85%',
                                once: true,
                            },
                        }
                    );
                }

                if (downloadBtns.length > 0) {
                    gsap.fromTo(
                        downloadBtns,
                        { autoAlpha: 0, scale: 0.92 },
                        {
                            autoAlpha: 1,
                            scale: 1,
                            duration: 2.2,
                            stagger: 0.35,
                            ease: 'back.out(1.5)',
                            delay: 0.8,
                            scrollTrigger: {
                                trigger: reportsSectionRef.current,
                                start: 'top 85%',
                                once: true,
                            },
                        }
                    );
                }
            }

            // ── Get in Touch (Sustainability CTA) Section (Slow, Graceful Reveal) ──
            gsap.fromTo(
                gitBadgeRef.current,
                { autoAlpha: 0, y: 35, scale: 0.9 },
                {
                    autoAlpha: 1,
                    y: 0,
                    scale: 1,
                    duration: 2.6,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: gitSectionRef.current,
                        start: 'top 85%',
                        once: true,
                    },
                }
            );

            gsap.fromTo(
                gitHeadingRef.current,
                { autoAlpha: 0, y: 50 },
                {
                    autoAlpha: 1,
                    y: 0,
                    duration: 3.0,
                    ease: 'power2.out',
                    delay: 0.2,
                    scrollTrigger: {
                        trigger: gitSectionRef.current,
                        start: 'top 85%',
                        once: true,
                    },
                }
            );

            gsap.fromTo(
                gitDescRef.current,
                { autoAlpha: 0, y: 35 },
                {
                    autoAlpha: 1,
                    y: 0,
                    duration: 3.0,
                    ease: 'power2.out',
                    delay: 0.35,
                    scrollTrigger: {
                        trigger: gitSectionRef.current,
                        start: 'top 85%',
                        once: true,
                    },
                }
            );

            gsap.fromTo(
                gitBtnRef.current,
                { autoAlpha: 0, y: 40, scale: 0.92 },
                {
                    autoAlpha: 1,
                    y: 0,
                    scale: 1,
                    duration: 2.8,
                    ease: 'back.out(1.5)',
                    delay: 0.55,
                    scrollTrigger: {
                        trigger: gitSectionRef.current,
                        start: 'top 85%',
                        once: true,
                    },
                }
            );
        });

        return () => {
            ctx.revert();
        };
    }, []);

    const sustainabilityGoals = [
        {
            id: 1,
            title: "Carbon\nReduction",
            desc: "Reducing our carbon footprint through responsible operations and cleaner technologies.",
            icon: (
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/>
                    <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>
                </svg>
            )
        },
        {
            id: 2,
            title: "Water\nConservation",
            desc: "Conserving water and optimizing usage across our operations.",
            icon: (
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/>
                </svg>
            )
        },
        {
            id: 3,
            title: "Energy\nEfficiency",
            desc: "Improving efficiency through innovative technologies and smarter processes.",
            icon: (
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
                </svg>
            )
        },
        {
            id: 4,
            title: "Waste\nReduction",
            desc: "Minimizing waste through responsible sourcing and circular practices.",
            icon: (
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.785 1.785 0 0 1-.004-1.784L7.196 9.5"/>
                    <path d="M11 19h8.2a1.8 1.8 0 0 0 1.565-.91 1.78 1.78 0 0 0-.012-1.79L18 11.5"/>
                    <path d="m14 4.5 3.5 6H6.5z"/>
                    <path d="m2 16 3 3-3 3"/>
                    <path d="m14 19 3 3 3-3"/>
                    <path d="m17 7-3-5-3 5"/>
                </svg>
            )
        }
    ];

    return (
        <div className="sustainability-page">

            {/* ── Page Hero Header ── */}
            <PageHeader
                title={<>Environmental, Social &amp; Governance(ESG)</>}
                showTopSubtitle={true}
                desc="Precision with purpose. Engineering a sustainable future."
                bgImg="/images/sustainbility/sustainability-bg.png"
            />

            {/* ── Sustainability Goals Section (Matches Image & Background) ── */}
            <section ref={sgSectionRef} className="sustainability-goals-section">
                <div className="sg-container">
                    <div className="sg-content-wrapper">
                        
                        {/* Pill Badge — matches site-wide style */}
                        <div ref={sgBadgeRef} className="sg-pill-badge">
                            <span className="sg-pill-dot" />
                            Sustainability Goals
                        </div>

                        {/* Heading — matches site heading theme */}
                        <h2 ref={sgHeadingRef} className="sg-main-heading">
                            OUR COMMITMENT TO SUSTAINABILITY
                        </h2>

                        {/* Description */}
                        <p ref={sgDescRef} className="sg-description">
                            We are dedicated to building a future where business growth goes hand in hand
                            with environmental stewardship and social responsibility. By embracing innovative
                            technologies and responsible sourcing, we strive to create lasting value for our
                            communities and the planet.
                        </p>

                        {/* 4 Feature Goal Cards */}
                        <div ref={sgCardsGridRef} className="sg-cards-grid">
                            {sustainabilityGoals.map((goal) => (
                                <div key={goal.id} className="sg-card">
                                    <div className="sg-icon-wrap">
                                        {goal.icon}
                                    </div>
                                    <h3 className="sg-card-title">
                                        {goal.title.replace('\n', ' ')}
                                    </h3>
                                    <p className="sg-card-desc">{goal.desc}</p>
                                </div>
                            ))}
                        </div>

                    </div>
                </div>
            </section>

            {/* ── Energy & Emissions Performance Section ── */}
            <section ref={energySectionRef} className="energy-emissions-section">
                <div className="eep-banner-layout">
                    {/* ── LEFT: Text Content ── */}
                    <div className="eep-left-content">
                        {/* Pill Badge */}
                        <div ref={eepBadgeRef} className="eep-pill-badge">
                            <span className="eep-pill-dot" />
                            Performance Indicators
                        </div>

                        {/* Main Heading */}
                        <h2 ref={eepHeadingRef} className="eep-main-heading">
                            ENERGY &amp; EMISSIONS<br /> PERFORMANCE
                        </h2>

                        {/* Description */}
                        <p ref={eepSubtitleRef} className="eep-subtitle">
                            Monitoring renewable energy adoption and carbon intensity reduction through measurable environmental performance indicators.
                        </p>

                      
                    </div>

                    {/* ── CENTER-RIGHT: Graph Card ── */}
                    <div ref={eepGraphCardRef} className="eep-graph-card">
                        <img
                            src="/images/sustainbility/GWH-graph.png"
                            alt="Energy Units consumption (GWH) and Green Energy initiatives (Solar-GWH)"
                            className="eep-graph-img"
                            loading="lazy"
                        />
                    </div>


                </div>

                {/* ── Impact Highlights Bar (Inside Performance Indicators Section) ── */}
                <div className="eep-impact-container">
                    <div ref={impactBarRef} className="sustainability-impact-bar">
                        {/* Red IMPACT angled tag */}
                        <div ref={impactTagRef} className="sib-impact-tag">
                            <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="sib-target-icon">
                                <circle cx="12" cy="12" r="1.2" fill="currentColor" />
                                <path d="M12 7a5 5 0 1 0 5 5" />
                                <path d="M13 3.055A9 9 0 1 0 20.941 11" />
                                <path d="M15 6v3h3l3-3h-3V3z" fill="currentColor" />
                                <path d="M15 9l-3 3" />
                            </svg>
                            <span className="sib-impact-text">IMPACT</span>
                        </div>

                        {/* Impact Items */}
                        <div ref={impactItemsRef} className="sib-items-wrapper">
                            {/* Item 1: Increased solar energy contribution */}
                            <div className="sib-item">
                                <div className="sib-icon-wrap">
                                    <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="sib-item-icon">
                                        <polygon points="2 18 7 9 17 11 13 21" />
                                        <line x1="4.5" y1="13.5" x2="15" y2="16" />
                                        <line x1="9.5" y1="10" x2="7.5" y2="19.5" />
                                        <line x1="13.2" y1="10.5" x2="10.8" y2="20.2" />
                                        <circle cx="19" cy="5.5" r="2" fill="currentColor" stroke="none" />
                                        <line x1="19" y1="1.5" x2="19" y2="2.5" />
                                        <line x1="22" y1="3" x2="21.2" y2="3.8" />
                                        <line x1="23" y1="5.5" x2="22" y2="5.5" />
                                        <line x1="22" y1="8" x2="21.2" y2="7.2" />
                                        <line x1="16.5" y1="3" x2="17.2" y2="3.8" />
                                    </svg>
                                </div>
                                <div className="sib-item-text">
                                    <span>Increased solar energy contribution</span>
                                </div>
                            </div>

                            <div className="sib-divider" />

                            {/* Item 2: Reduced carbon intensity */}
                            <div className="sib-item">
                                <div className="sib-icon-wrap">
                                    <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="sib-item-icon">
                                        <path d="M12 21a8 8 0 0 1-8-8c0-5 4-8 8-10 4 2 8 5 8 10a8 8 0 0 1-8 8Z" />
                                        <path d="M12 8v8m-3-3l3 3 3-3" strokeWidth="2.2" />
                                    </svg>
                                </div>
                                <div className="sib-item-text">
                                    <span>Reduced carbon intensity</span>
                                </div>
                            </div>

                            <div className="sib-divider" />

                            {/* Item 3: Strengthened ESG performance */}
                            <div className="sib-item">
                                <div className="sib-icon-wrap">
                                    <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="sib-item-icon">
                                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                                        <path d="M8 14l3-3 2 2 3.5-4.5" strokeWidth="2" />
                                        <path d="M14 8.5h2.5V11" strokeWidth="2" />
                                    </svg>
                                </div>
                                <div className="sib-item-text">
                                    <span>Strengthened ESG performance</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── SECTION: Environmental Stewardship ── */}
            <section ref={stewardshipSectionRef} className="environmental-stewardship-section">
                {/* Ambient Soft Glow Background Elements */}
                <div className="es-bg-ambient-center" />

                <div className="es-container">
                    {/* Header */}
                    <div className="es-header">
                        <h2 ref={esHeadingRef} className="es-main-heading">
                            Environmental Stewardship
                        </h2>
                        <p ref={esSubtitleRef} className="es-subtitle">
                            We are committed to reducing our environmental footprint through resource efficiency and sustainable operations.
                        </p>
                    </div>

                    {/* Orbital Infographic Stage */}
                    <div ref={esOrbitStageRef} className="es-orbit-stage">
                        <div className="es-orbit-core">
                            {/* SVG Continuous Red Orbital Ring with 6 Intermediate Red Dots */}
                            <svg ref={esOrbitSvgRef} className="es-orbit-svg" viewBox="0 0 480 480" fill="none" xmlns="http://www.w3.org/2000/svg">
                                {/* The Continuous Red Circle (r = 200) with rounded draw effect */}
                                <circle
                                    ref={esOrbitRingRef}
                                    className="es-orbit-circle"
                                    cx="240"
                                    cy="240"
                                    r="200"
                                    stroke="#ea2e38"
                                    strokeWidth="2.2"
                                    strokeLinecap="round"
                                />

                                {/* 6 Red Dots alternating between the 6 Badges (every 60°, offset by 30°) */}
                                <circle className="es-orbit-dot" cx="240" cy="40" r="5" fill="#ea2e38" />
                                <circle className="es-orbit-dot" cx="413.2" cy="140" r="5" fill="#ea2e38" />
                                <circle className="es-orbit-dot" cx="413.2" cy="340" r="5" fill="#ea2e38" />
                                <circle className="es-orbit-dot" cx="240" cy="440" r="5" fill="#ea2e38" />
                                <circle className="es-orbit-dot" cx="66.8" cy="340" r="5" fill="#ea2e38" />
                                <circle className="es-orbit-dot" cx="66.8" cy="140" r="5" fill="#ea2e38" />
                            </svg>

                            {/* Center Earth Globe Visual */}
                            <div ref={esGlobeRef} className="es-center-globe">
                                <div className="es-globe-halo" />
                                <img
                                    src="/images/sustainbility/EnvironmentalStewardship.png"
                                    alt="Environmental Stewardship"
                                    className="es-globe-img"
                                    loading="lazy"
                                />
                            </div>

                            {/* ── 6 FEATURE NODES (Centers exactly on circle r=200) ── */}

                            {/* 1. Top Left (120° / 10:30): 100% RO-treated water recycling */}
                            <div className="es-feature-node es-node-tl">
                                <div className="es-node-text es-node-text-left">
                                    <span>100% RO-treated</span>
                                    <span>water recycling</span>
                                </div>
                                <div className="es-node-badge">
                                    <img
                                        src="/images/sustainbility/water-recycle.svg"
                                        alt="100% RO-treated water recycling"
                                        className="es-node-icon"
                                        loading="lazy"
                                    />
                                </div>
                            </div>

                            {/* 2. Middle Left (180° / 9:00): Rainwater harvesting system */}
                            <div className="es-feature-node es-node-ml">
                                <div className="es-node-text es-node-text-left">
                                    <span>Rainwater</span>
                                    <span>harvesting system</span>
                                </div>
                                <div className="es-node-badge">
                                    <img
                                        src="/images/sustainbility/rainwater-harvesting.svg"
                                        alt="Rainwater harvesting system"
                                        className="es-node-icon"
                                        loading="lazy"
                                    />
                                </div>
                            </div>

                            {/* 3. Bottom Left (240° / 7:30): Air pollution control */}
                            <div className="es-feature-node es-node-bl">
                                <div className="es-node-text es-node-text-left">
                                    <span>Air pollution control</span>
                                    <span>with scrubbers and blowers</span>
                                </div>
                                <div className="es-node-badge">
                                    <img
                                        src="/images/sustainbility/air-pollution-control.svg"
                                        alt="Air pollution control with scrubbers and blowers"
                                        className="es-node-icon"
                                        loading="lazy"
                                    />
                                </div>
                            </div>

                            {/* 4. Top Right (60° / 1:30): Installation of solar panels */}
                            <div className="es-feature-node es-node-tr">
                                <div className="es-node-badge">
                                    <img
                                        src="/images/sustainbility/solar-panel.svg"
                                        alt="Installation of solar panels"
                                        className="es-node-icon"
                                        loading="lazy"
                                    />
                                </div>
                                <div className="es-node-text es-node-text-right">
                                    <span>Installation</span>
                                    <span>of solar panels</span>
                                </div>
                            </div>

                            {/* 5. Middle Right (0° / 3:00): High-efficiency LED lighting */}
                            <div className="es-feature-node es-node-mr">
                                <div className="es-node-badge">
                                    <img
                                        src="/images/sustainbility/LED.svg"
                                        alt="High-efficiency LED lighting across facilities"
                                        className="es-node-icon"
                                        loading="lazy"
                                    />
                                </div>
                                <div className="es-node-text es-node-text-right">
                                    <span>High-efficiency LED</span>
                                    <span>lighting across facilities</span>
                                </div>
                            </div>

                            {/* 6. Bottom Right (300° / 4:30): Responsible chemical disposal systems */}
                            <div className="es-feature-node es-node-br">
                                <div className="es-node-badge">
                                    <img
                                        src="/images/sustainbility/chemical-disposal.svg"
                                        alt="Responsible chemical disposal systems"
                                        className="es-node-icon"
                                        loading="lazy"
                                    />
                                </div>
                                <div className="es-node-text es-node-text-right">
                                    <span>Responsible chemical</span>
                                    <span>disposal systems</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* ── BOTTOM IMPACT HIGHLIGHTS BAR (Matching Image 2) ── */}
                    <div className="es-impact-wrapper">
                        <div ref={esImpactBarRef} className="sustainability-impact-bar">
                            {/* Red IMPACT angled tag */}
                            <div ref={esImpactTagRef} className="sib-impact-tag">
                                <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="sib-target-icon">
                                    <circle cx="12" cy="12" r="1.2" fill="currentColor" />
                                    <path d="M12 7a5 5 0 1 0 5 5" />
                                    <path d="M13 3.055A9 9 0 1 0 20.941 11" />
                                    <path d="M15 6v3h3l3-3h-3V3z" fill="currentColor" />
                                    <path d="M15 9l-3 3" />
                                </svg>
                                <span className="sib-impact-text">IMPACT</span>
                            </div>

                            {/* Impact Items */}
                            <div ref={esImpactItemsRef} className="sib-items-wrapper">
                                {/* Item 1: Reduced water waste */}
                                <div className="sib-item">
                                    <div className="sib-icon-wrap">
                                        <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="sib-item-icon">
                                            <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
                                            <path d="M9 13.5l3 3 3-3" strokeWidth="2.2" />
                                        </svg>
                                    </div>
                                    <div className="sib-item-text">
                                        <span>Reduced water waste</span>
                                    </div>
                                </div>

                                <div className="sib-divider" />

                                {/* Item 2: Lower carbon footprint */}
                                <div className="sib-item">
                                    <div className="sib-icon-wrap">
                                        <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="sib-item-icon">
                                            <circle cx="12" cy="12" r="9.5" />
                                            <path d="M12 7v10m-3-3l3 3 3-3" strokeWidth="2.2" />
                                        </svg>
                                    </div>
                                    <div className="sib-item-text">
                                        <span>Lower carbon footprint</span>
                                    </div>
                                </div>

                                <div className="sib-divider" />

                                {/* Item 3: Improved energy efficiency */}
                                <div className="sib-item">
                                    <div className="sib-icon-wrap">
                                        <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="sib-item-icon">
                                            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                                            <path d="M8 14l3-3 2 2 3.5-4.5" strokeWidth="2" />
                                            <path d="M14 8.5h2.5V11" strokeWidth="2" />
                                        </svg>
                                    </div>
                                    <div className="sib-item-text">
                                        <span>Improved energy efficiency</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
 
            {/* ── SECTION: Governance & Ethics ── */}
            <section ref={governanceSectionRef} className="governance-ethics-section">
                {/* Ambient Soft Glow Background Elements */}
                <div className="ge-bg-ambient-center" />

                <div className="ge-container">
                    {/* Header */}
                    <div className="ge-header">
                        <h2 ref={geHeadingRef} className="ge-main-heading">
                            Governance &amp; Ethics
                        </h2>
                        <p ref={geSubtitleRef} className="ge-subtitle">
                            Integrity, compliance, and transparency are central to our operations.
                        </p>
                    </div>

                    {/* Orbital Infographic Stage */}
                    <div ref={geOrbitStageRef} className="ge-orbit-stage">
                        <div className="ge-orbit-core">
                            {/* SVG Continuous Red Orbital Ring with Intermediate Red Dots */}
                            <svg ref={geOrbitSvgRef} className="ge-orbit-svg" viewBox="0 0 480 480" fill="none">
                                {/* The Continuous Red Circle (r = 200) with rounded draw effect */}
                                <circle
                                    ref={geOrbitRingRef}
                                    className="ge-orbit-circle"
                                    cx="240"
                                    cy="240"
                                    r="200"
                                    stroke="#ea2e38"
                                    strokeWidth="2.4"
                                    strokeLinecap="round"
                                />
                                {/* Top Apex dot */}
                                <circle className="ge-orbit-dot" cx="240" cy="40" r="4.5" fill="#ea2e38" />
                                {/* Bottom Apex dot */}
                                <circle className="ge-orbit-dot" cx="240" cy="440" r="4.5" fill="#ea2e38" />
                                {/* Right Apex dot */}
                                <circle className="ge-orbit-dot" cx="440" cy="240" r="4.5" fill="#ea2e38" />
                                {/* Intermediate dots */}
                                <circle className="ge-orbit-dot" cx="324.5" cy="58.7" r="4.5" fill="#ea2e38" />
                                <circle className="ge-orbit-dot" cx="324.5" cy="421.3" r="4.5" fill="#ea2e38" />
                                <circle className="ge-orbit-dot" cx="62.6" cy="147.6" r="4.5" fill="#ea2e38" />
                                <circle className="ge-orbit-dot" cx="62.6" cy="332.4" r="4.5" fill="#ea2e38" />
                            </svg>

                            {/* Center Visual (Ethics.png) */}
                            <div ref={geGlobeRef} className="ge-center-globe">
                                <div className="ge-globe-halo" />
                                <img
                                    src="/images/sustainbility/Ethics.png"
                                    alt="Governance & Ethics"
                                    className="ge-globe-img"
                                    loading="lazy"
                                />
                            </div>

                            {/* ── 5 Feature Nodes ── */}
                            {/* Node 1: Top-Left - Ethical procurement and vendor management */}
                            <div className="ge-feature-node ge-node-tl">
                                <div className="ge-node-text ge-node-text-left">
                                    <span>Ethical procurement and</span>
                                    <span>vendor management</span>
                                </div>
                                <div className="ge-node-badge">
                                    <img
                                        src="/images/sustainbility/vendor.svg"
                                        alt="Ethical procurement and vendor management"
                                        className="ge-node-icon"
                                        loading="lazy"
                                    />
                                </div>
                            </div>

                            {/* Node 2: Middle-Left - Strong compliance with industry standards */}
                            <div className="ge-feature-node ge-node-ml">
                                <div className="ge-node-text ge-node-text-left">
                                    <span>Strong compliance with</span>
                                    <span>industry standards</span>
                                </div>
                                <div className="ge-node-badge">
                                    <img
                                        src="/images/sustainbility/compliance.svg"
                                        alt="Strong compliance with industry standards"
                                        className="ge-node-icon"
                                        loading="lazy"
                                    />
                                </div>
                            </div>

                            {/* Node 3: Bottom-Left - Data integrity and responsible business practices */}
                            <div className="ge-feature-node ge-node-bl">
                                <div className="ge-node-text ge-node-text-left">
                                    <span>Data integrity and</span>
                                    <span>responsible business practices</span>
                                </div>
                                <div className="ge-node-badge">
                                    <img
                                        src="/images/sustainbility/data.svg"
                                        alt="Data integrity and responsible business practices"
                                        className="ge-node-icon"
                                        loading="lazy"
                                    />
                                </div>
                            </div>

                            {/* Node 4: Top-Right - Employee training and development programs */}
                            <div className="ge-feature-node ge-node-tr">
                                <div className="ge-node-badge">
                                    <img
                                        src="/images/sustainbility/employeetraning.svg"
                                        alt="Employee training and development programs"
                                        className="ge-node-icon"
                                        loading="lazy"
                                    />
                                </div>
                                <div className="ge-node-text ge-node-text-right">
                                    <span>Employee training and</span>
                                    <span>development programs</span>
                                </div>
                            </div>

                            {/* Node 5: Bottom-Right - Workplace safety and quality focus */}
                            <div className="ge-feature-node ge-node-br">
                                <div className="ge-node-badge">
                                    <img
                                        src="/images/sustainbility/workplacesaftey.svg"
                                        alt="Workplace safety and quality focus"
                                        className="ge-node-icon"
                                        loading="lazy"
                                    />
                                </div>
                                <div className="ge-node-text ge-node-text-right">
                                    <span>Workplace safety and</span>
                                    <span>quality focus</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* ── BOTTOM IMPACT HIGHLIGHTS BAR ── */}
                    <div className="ge-impact-wrapper">
                        <div ref={geImpactBarRef} className="sustainability-impact-bar">
                            {/* Red IMPACT angled tag */}
                            <div ref={geImpactTagRef} className="sib-impact-tag">
                                <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="sib-target-icon">
                                    <circle cx="12" cy="12" r="1.2" fill="currentColor" />
                                    <path d="M12 7a5 5 0 1 0 5 5" />
                                    <path d="M13 3.055A9 9 0 1 0 20.941 11" />
                                    <path d="M15 6v3h3l3-3h-3V3z" fill="currentColor" />
                                    <path d="M15 9l-3 3" />
                                </svg>
                                <span className="sib-impact-text">IMPACT</span>
                            </div>

                            {/* Impact Items */}
                            <div ref={geImpactItemsRef} className="sib-items-wrapper">
                                {/* Item 1: Trusted partnerships */}
                                <div className="sib-item">
                                    <div className="sib-icon-wrap">
                                        <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="sib-item-icon">
                                            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                                            <circle cx="9" cy="7" r="4" />
                                            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                                            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                                        </svg>
                                    </div>
                                    <div className="sib-item-text">
                                        <span>Trusted partnerships</span>
                                    </div>
                                </div>

                                <div className="sib-divider" />

                                {/* Item 2: Consistent quality */}
                                <div className="sib-item">
                                    <div className="sib-icon-wrap">
                                        <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="sib-item-icon">
                                            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                                            <path d="M9 12l2 2 4-4" strokeWidth="2.2" />
                                        </svg>
                                    </div>
                                    <div className="sib-item-text">
                                        <span>Consistent quality</span>
                                    </div>
                                </div>

                                <div className="sib-divider" />

                                {/* Item 3: Culture of accountability */}
                                <div className="sib-item">
                                    <div className="sib-icon-wrap">
                                        <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="sib-item-icon">
                                            <rect x="3" y="3" width="18" height="18" rx="3" />
                                            <path d="M8 12h8M12 8v8" strokeWidth="2.2" />
                                        </svg>
                                    </div>
                                    <div className="sib-item-text">
                                        <span>Culture of accountability</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── SECTION: Certifications & Compliance ── */}
            <section ref={certSectionRef} className="certifications-section">
                <div className="cert-container">
                    {/* Pill Badge */}
                    <div ref={certBadgeRef} className="cert-pill-badge">
                        <span className="cert-pill-dot" />
                        Trust &amp; Transparency
                    </div>

                    {/* Main Heading */}
                    <h2 ref={certHeadingRef} className="cert-main-heading">
                        CERTIFICATIONS &amp; COMPLIANCE
                    </h2>

                    {/* Subtitle */}
                    <p ref={certSubtitleRef} className="cert-subtitle">
                        We maintain the highest standards of integrity, compliance, and transparency through<br />
                        our comprehensive sustainability certifications and accreditations.
                    </p>

                    {/* Certificate Timeline Row */}
                    <div ref={certTimelineRef} className="cert-timeline">

                        {/* Node 1: IATF 16949 */}
                        <div className="cert-node">
                            <div className="cert-badge">
                                <img src="/images/sustainbility/certificates/IATF-2016.png" alt="IATF 16949" className="cert-logo" loading="lazy" />
                            </div>
                            <div className="cert-label">
                                <span className="cert-label-title">IATF16949</span>
                                <span className="cert-label-sub">Certified</span>
                            </div>
                        </div>

                        <div className="cert-connector"><span className="cert-dot" /></div>

                        {/* Node 2: ISO 45001 */}
                        <div className="cert-node">
                            <div className="cert-badge">
                                <img src="/images/sustainbility/certificates/ISO-45001.png" alt="ISO 45001" className="cert-logo" loading="lazy" />
                            </div>
                            <div className="cert-label">
                                <span className="cert-label-title">ISO 45001</span>
                                <span className="cert-label-sub">Certification</span>
                            </div>
                        </div>

                        <div className="cert-connector"><span className="cert-dot" /></div>

                        {/* Node 3: ISO 14001 */}
                        <div className="cert-node">
                            <div className="cert-badge">
                                <img src="/images/sustainbility/certificates/ISO-14001.png" alt="ISO 14001" className="cert-logo" loading="lazy" />
                            </div>
                            <div className="cert-label">
                                <span className="cert-label-title">ISO 14001</span>
                                <span className="cert-label-sub">Certification</span>
                            </div>
                        </div>

                        <div className="cert-connector"><span className="cert-dot" /></div>

                        {/* Node 4: REACH/RoHS */}
                        <div className="cert-node">
                            <div className="cert-badge">
                                <img src="/images/sustainbility/certificates/reach&rohs.png" alt="REACH/RoHS" className="cert-logo cert-logo-rohs" loading="lazy" />
                            </div>
                            <div className="cert-label">
                                <span className="cert-label-title">REACH/RoHS</span>
                                <span className="cert-label-sub">Compliance</span>
                            </div>
                        </div>

                        <div className="cert-connector"><span className="cert-dot" /></div>

                        {/* Node 5: Commitment to SDGs */}
                        <div className="cert-node">
                            <div className="cert-badge">
                                <img src="/images/sustainbility/certificates/trophy.png" alt="Commitment to SDGs" className="cert-logo" loading="lazy" />
                            </div>
                            <div className="cert-label">
                                <span className="cert-label-title">Commitment</span>
                                <span className="cert-label-sub">to SDGs</span>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* ── SECTION: Reports & Data ── */}
            <section ref={reportsSectionRef} className="reports-section">
                {/* Background Image */}
                <div className="reports-bg" />

                <div className="reports-container">
                    {/* Left: Text Block */}
                    <div className="reports-left">
                        {/* Heading — one line matching website section heading theme */}
                        <h2 ref={reportsHeadingRef} className="reports-heading">
                            REPORTS &amp; DATA
                        </h2>

                        <p ref={reportsDescRef} className="reports-desc">
                          Access our compliance scores, rating indices, and sustainability disclosures across our manufacturing units.
                        </p>
                    </div>

                    {/* Right: PDF Cards */}
                    <div ref={reportsCardsRef} className="reports-cards">

                        {/* Card 1 — Peenya */}
                        <div className="report-card">
                            <div className="report-card-icon">
                                <svg viewBox="0 0 72 84" fill="none" xmlns="http://www.w3.org/2000/svg" width="54" height="62">
                                    {/* Page body */}
                                    <path d="M0 8C0 3.58 3.58 0 8 0H52L72 20V76C72 80.42 68.42 84 64 84H8C3.58 84 0 80.42 0 76V8Z" fill="#fff0f0"/>
                                    {/* Folded corner */}
                                    <path d="M52 0L72 20H60C55.58 20 52 16.42 52 12V0Z" fill="#fca5a5"/>
                                    {/* PDF badge */}
                                    <rect x="10" y="40" width="52" height="22" rx="4" fill="url(#redGrad)"/>
                                    <defs>
                                        <linearGradient id="redGrad" x1="10" y1="40" x2="62" y2="62" gradientUnits="userSpaceOnUse">
                                            <stop stopColor="#c8102e"/>
                                            <stop offset="1" stopColor="#e81c3d"/>
                                        </linearGradient>
                                    </defs>
                                    <text x="36" y="56" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="800" fontFamily="Arial, sans-serif" letterSpacing="1">PDF</text>
                                </svg>
                            </div>
                            <div className="report-card-title">SAQ 5.0 Rating</div>
                            <div className="report-card-sub">Bengaluru BU (Peenya)</div>
                            <a
                                href="/images/sustainbility/pdf/peenya.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="report-download-btn"
                            >
                                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                                    <polyline points="7 10 12 15 17 10"/>
                                    <line x1="12" y1="15" x2="12" y2="3"/>
                                </svg>
                                View Disclosures
                            </a>
                        </div>

                        {/* Card 2 — Bommasandra */}
                        <div className="report-card">
                            <div className="report-card-icon">
                                <svg viewBox="0 0 72 84" fill="none" xmlns="http://www.w3.org/2000/svg" width="54" height="62">
                                    {/* Page body */}
                                    <path d="M0 8C0 3.58 3.58 0 8 0H52L72 20V76C72 80.42 68.42 84 64 84H8C3.58 84 0 80.42 0 76V8Z" fill="#fff0f0"/>
                                    {/* Folded corner */}
                                    <path d="M52 0L72 20H60C55.58 20 52 16.42 52 12V0Z" fill="#fca5a5"/>
                                    {/* PDF badge */}
                                    <rect x="10" y="40" width="52" height="22" rx="4" fill="url(#redGrad2)"/>
                                    <defs>
                                        <linearGradient id="redGrad2" x1="10" y1="40" x2="62" y2="62" gradientUnits="userSpaceOnUse">
                                            <stop stopColor="#c8102e"/>
                                            <stop offset="1" stopColor="#e81c3d"/>
                                        </linearGradient>
                                    </defs>
                                    <text x="36" y="56" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="800" fontFamily="Arial, sans-serif" letterSpacing="1">PDF</text>
                                </svg>
                            </div>
                            <div className="report-card-title">SAQ 5.0 Rating</div>
                            <div className="report-card-sub">Bengaluru BU (Bommasandra)</div>
                            <a
                                href="/images/sustainbility/pdf/bommasandra.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="report-download-btn"
                            >
                                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                                    <polyline points="7 10 12 15 17 10"/>
                                    <line x1="12" y1="15" x2="12" y2="3"/>
                                </svg>
                                View Disclosures
                            </a>
                        </div>

                    </div>
                </div>
            </section>

            {/* ── SECTION: Get in Touch / Sustainability CTA ── */}
            <section ref={gitSectionRef} className="git-sustainability-section">
                <div className="git-container">
                    <div className="git-content">
                        {/* Pill Badge — matches website tag design theme */}
                        <div ref={gitBadgeRef} className="git-pill-badge">
                            <span className="git-pill-dot" />
                            Get in Touch
                        </div>

                        {/* Main Heading — one line matching website section heading theme */}
                        <h2 ref={gitHeadingRef} className="git-heading">
                            EMPOWERING CHANGE, SUSTAINING TOMORROW!
                        </h2>

                        {/* Description */}
                        <p ref={gitDescRef} className="git-desc">
                            Our commitment to the environment, communities, and innovation drives every initiative we undertake, because sustainable progress is a shared journey.
                        </p>

                        {/* ButtonOne CTA Component */}
                        <div ref={gitBtnRef} className="git-btn-wrapper">
                            <ButtonOne
                                text="Partner With Us for a Sustainable Future"
                                icon={<FiArrowRight />}
                                iconPosition="right"
                                withIconBg={true}
                                onClick={() => setIsPartnerModalOpen(true)}
                                className="git-btn-one"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Partner with Us Modal Form */}
            <PartnerModal
                isOpen={isPartnerModalOpen}
                onClose={() => setIsPartnerModalOpen(false)}
            />
        </div>
    );
};

export default SustainabilityPage;
