import React, { useState, useEffect, useRef } from 'react';
import PageHeader from '../components/AboutHeader/PageHeader';
import ButtonOne from '../components/ButtonOne/ButtonOne';
import PartnerModal from '../components/PartnerModal/PartnerModal';
import { FaUsers, FaHandshake, FaGlobeAsia, FaCog, FaSeedling, FaTree, FaHome, FaBolt, FaSolarPanel, FaHeart, FaHandHoldingMedical, FaProcedures, FaArrowRight } from 'react-icons/fa';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './CSR.css';

gsap.registerPlugin(ScrollTrigger);

const foundationsData = [
    {
        id: 1,
        name: 'Maini Samaj Kalyan Kendra',
        logo: '/images/csr/Maini-samaj.png',
        icon: <FaUsers />,
        isRed: false,
    },
    {
        id: 2,
        name: 'Sandeep & Gitanjali Maini Foundation',
        logo: '/images/csr/sandeep&gitanjali.png',
        icon: <FaHandshake />,
        isRed: false,
        isLarge: true,
    },
    {
        id: 3,
        name: 'Gramothan Foundation',
        logo: '/images/csr/gramothan-foundation.png',
        icon: <FaGlobeAsia />,
        isRed: false,
    },
    {
        id: 4,
        name: 'Rotary Club of Nasik',
        logo: '/images/csr/Rottery-clu.png',
        icon: <FaCog />,
        isRed: false,
    },
    {
        id: 5,
        name: 'Amar Seva Sangam',
        logo: '/images/csr/amar-seva-sangam.png',
        icon: <FaSeedling />,
        isRed: false,
    },
    {
        id: 6,
        name: 'Vanaprastha Foundation',
        logo: '/images/csr/vanaprasta-foundation.jpg',
        icon: <FaTree />,
        isRed: true,
        logoClass: 'csr-logo-vanaprastha',
    },
];

const ruralDevList = [
    {
        num: '01',
        title: 'Afforestation',
        icon: <FaSeedling />,
    },
    {
        num: '02',
        title: 'Rehabilitation & Sheltercare',
        icon: <FaHome />,
    },
    {
        num: '03',
        title: 'Swachh Bharat Mission',
        icon: <FaBolt />,
    },
    {
        num: '04',
        title: 'Solarization',
        icon: <FaSolarPanel />,
    },
];

const wellnessHealthList = [
    {
        num: '01',
        title: 'Installation of Life Saving Equipments',
        icon: <FaHeart />,
    },
    {
        num: '02',
        title: 'Revamp of Maternity & Child Health Center',
        icon: <FaHandHoldingMedical />,
    },
    {
        num: '03',
        title: 'Upgraded SNCU with Advanced Neonatal Equipment',
        icon: <FaProcedures />,
    },
];

const CSR = () => {
    const [isPartnerModalOpen, setIsPartnerModalOpen] = useState(false);

    // GSAP Refs for Our Foundations Section
    const foundationsSectionRef = useRef(null);
    const foundationsBadgeRef = useRef(null);
    const foundationsHeadingRef = useRef(null);
    const foundationsGridRef = useRef(null);

    // GSAP Refs for Giving Back to the Society Section
    const givingBackSectionRef = useRef(null);
    const givingBackCardRef = useRef(null);
    const givingBackBadgeRef = useRef(null);
    const givingBackLeftHeadingRef = useRef(null);
    const givingBackRightHeadingRef = useRef(null);
    const givingBackLeftListRef = useRef(null);
    const givingBackRightListRef = useRef(null);
    const centerBadgeWrapRef = useRef(null);
    const centerBadgeRef = useRef(null);
    const cardBottomBarRef = useRef(null);

    // GSAP Refs for CTA Section
    const ctaSectionRef = useRef(null);
    const ctaImgRef = useRef(null);
    const ctaBadgeRef = useRef(null);
    const ctaHeadingRef = useRef(null);
    const ctaDescRef = useRef(null);
    const ctaBtnRef = useRef(null);

    useEffect(() => {
        window.scrollTo(0, 0);
        document.title = 'Corporate Social Responsibility (CSR) | JK Maini Precision Technology Ltd.';

        let ctx = gsap.context(() => {
            // ── Our Foundations Section (Slow, Modern Reveal) ──
            if (foundationsBadgeRef.current) {
                gsap.fromTo(
                    foundationsBadgeRef.current,
                    { autoAlpha: 0, y: 35, scale: 0.9 },
                    {
                        autoAlpha: 1,
                        y: 0,
                        scale: 1,
                        duration: 2.6,
                        ease: 'power2.out',
                        scrollTrigger: {
                            trigger: foundationsSectionRef.current,
                            start: 'top 85%',
                            once: true,
                        },
                    }
                );
            }

            if (foundationsHeadingRef.current) {
                gsap.fromTo(
                    foundationsHeadingRef.current,
                    { autoAlpha: 0, y: 50 },
                    {
                        autoAlpha: 1,
                        y: 0,
                        duration: 3.0,
                        ease: 'power2.out',
                        delay: 0.2,
                        scrollTrigger: {
                            trigger: foundationsSectionRef.current,
                            start: 'top 85%',
                            once: true,
                        },
                    }
                );
            }

            if (foundationsGridRef.current) {
                const cards = foundationsGridRef.current.querySelectorAll('.csr-foundation-card');
                if (cards && cards.length > 0) {
                    gsap.fromTo(
                        cards,
                        {
                            autoAlpha: 0,
                            y: 60,
                            scale: 0.92,
                        },
                        {
                            autoAlpha: 1,
                            y: 0,
                            scale: 1,
                            duration: 2.8,
                            stagger: 0.16,
                            ease: 'power2.out',
                            delay: 0.35,
                            scrollTrigger: {
                                trigger: foundationsGridRef.current,
                                start: 'top 85%',
                                once: true,
                            },
                        }
                    );
                }

                // Floating top red icon badges pop in
                const badges = foundationsGridRef.current.querySelectorAll('.csr-foundation-icon-badge');
                if (badges && badges.length > 0) {
                    gsap.fromTo(
                        badges,
                        {
                            autoAlpha: 0,
                            scale: 0,
                            y: -15,
                        },
                        {
                            autoAlpha: 1,
                            scale: 1,
                            y: 0,
                            duration: 2.2,
                            stagger: 0.16,
                            ease: 'back.out(1.6)',
                            delay: 0.65,
                            scrollTrigger: {
                                trigger: foundationsGridRef.current,
                                start: 'top 85%',
                                once: true,
                            },
                        }
                    );
                }
            }

            // ── Giving Back to the Society Section (Slow, Modern GSAP Animation) ──
            if (givingBackSectionRef.current) {
                // Split Card Container Entrance
                if (givingBackCardRef.current) {
                    gsap.fromTo(
                        givingBackCardRef.current,
                        { autoAlpha: 0, y: 65, scale: 0.97 },
                        {
                            autoAlpha: 1,
                            y: 0,
                            scale: 1,
                            duration: 2.8,
                            ease: 'power2.out',
                            scrollTrigger: {
                                trigger: givingBackSectionRef.current,
                                start: 'top 82%',
                                once: true,
                            },
                        }
                    );
                }

                // Pill Badge
                if (givingBackBadgeRef.current) {
                    gsap.fromTo(
                        givingBackBadgeRef.current,
                        { autoAlpha: 0, y: -25, scale: 0.9 },
                        {
                            autoAlpha: 1,
                            y: 0,
                            scale: 1,
                            duration: 2.4,
                            ease: 'power2.out',
                            delay: 0.25,
                            scrollTrigger: {
                                trigger: givingBackSectionRef.current,
                                start: 'top 82%',
                                once: true,
                            },
                        }
                    );
                }

                // Left Heading
                if (givingBackLeftHeadingRef.current) {
                    gsap.fromTo(
                        givingBackLeftHeadingRef.current,
                        { autoAlpha: 0, x: -35 },
                        {
                            autoAlpha: 1,
                            x: 0,
                            duration: 2.6,
                            ease: 'power2.out',
                            delay: 0.35,
                            scrollTrigger: {
                                trigger: givingBackSectionRef.current,
                                start: 'top 82%',
                                once: true,
                            },
                        }
                    );
                }

                // Right Heading
                if (givingBackRightHeadingRef.current) {
                    gsap.fromTo(
                        givingBackRightHeadingRef.current,
                        { autoAlpha: 0, x: 35 },
                        {
                            autoAlpha: 1,
                            x: 0,
                            duration: 2.6,
                            ease: 'power2.out',
                            delay: 0.35,
                            scrollTrigger: {
                                trigger: givingBackSectionRef.current,
                                start: 'top 82%',
                                once: true,
                            },
                        }
                    );
                }

                // Center Green Circle & Orbital Line
                if (centerBadgeWrapRef.current) {
                    gsap.fromTo(
                        centerBadgeWrapRef.current,
                        { autoAlpha: 0, scale: 0.2, rotation: -60 },
                        {
                            autoAlpha: 1,
                            scale: 1,
                            rotation: 0,
                            duration: 2.6,
                            ease: 'back.out(1.5)',
                            delay: 0.45,
                            scrollTrigger: {
                                trigger: givingBackSectionRef.current,
                                start: 'top 82%',
                                once: true,
                            },
                        }
                    );
                }

                // Left Action Items
                if (givingBackLeftListRef.current) {
                    const leftItems = givingBackLeftListRef.current.querySelectorAll('.csr-action-item');
                    if (leftItems.length > 0) {
                        gsap.fromTo(
                            leftItems,
                            { autoAlpha: 0, x: -45 },
                            {
                                autoAlpha: 1,
                                x: 0,
                                duration: 2.6,
                                stagger: 0.16,
                                ease: 'power2.out',
                                delay: 0.5,
                                scrollTrigger: {
                                    trigger: givingBackSectionRef.current,
                                    start: 'top 82%',
                                    once: true,
                                },
                            }
                        );

                        const leftIcons = givingBackLeftListRef.current.querySelectorAll('.csr-action-icon-circle');
                        gsap.fromTo(
                            leftIcons,
                            { autoAlpha: 0, scale: 0.5 },
                            {
                                autoAlpha: 1,
                                scale: 1,
                                duration: 2.2,
                                stagger: 0.16,
                                ease: 'back.out(1.5)',
                                delay: 0.7,
                                scrollTrigger: {
                                    trigger: givingBackSectionRef.current,
                                    start: 'top 82%',
                                    once: true,
                                },
                            }
                        );
                    }
                }

                // Right Action Items
                if (givingBackRightListRef.current) {
                    const rightItems = givingBackRightListRef.current.querySelectorAll('.csr-action-item');
                    if (rightItems.length > 0) {
                        gsap.fromTo(
                            rightItems,
                            { autoAlpha: 0, x: 45 },
                            {
                                autoAlpha: 1,
                                x: 0,
                                duration: 2.6,
                                stagger: 0.16,
                                ease: 'power2.out',
                                delay: 0.5,
                                scrollTrigger: {
                                    trigger: givingBackSectionRef.current,
                                    start: 'top 82%',
                                    once: true,
                                },
                            }
                        );

                        const rightIcons = givingBackRightListRef.current.querySelectorAll('.csr-action-icon-circle');
                        gsap.fromTo(
                            rightIcons,
                            { autoAlpha: 0, scale: 0.5 },
                            {
                                autoAlpha: 1,
                                scale: 1,
                                duration: 2.2,
                                stagger: 0.16,
                                ease: 'back.out(1.5)',
                                delay: 0.7,
                                scrollTrigger: {
                                    trigger: givingBackSectionRef.current,
                                    start: 'top 82%',
                                    once: true,
                                },
                            }
                        );
                    }
                }

                // Card Bottom Gradient Bar
                if (cardBottomBarRef.current) {
                    gsap.fromTo(
                        cardBottomBarRef.current,
                        { scaleX: 0, transformOrigin: 'left center' },
                        {
                            scaleX: 1,
                            duration: 2.4,
                            ease: 'power2.out',
                            delay: 0.4,
                            scrollTrigger: {
                                trigger: givingBackSectionRef.current,
                                start: 'top 82%',
                                once: true,
                            },
                        }
                    );
                }
            }

            // ── CTA Section (Together, We Build A Better Tomorrow!) ──
            if (ctaSectionRef.current) {
                if (ctaImgRef.current) {
                    gsap.fromTo(
                        ctaImgRef.current,
                        { autoAlpha: 0, scale: 1.08, x: 50 },
                        {
                            autoAlpha: 1,
                            scale: 1,
                            x: 0,
                            duration: 2.8,
                            ease: 'power2.out',
                            scrollTrigger: {
                                trigger: ctaSectionRef.current,
                                start: 'top 85%',
                                once: true,
                            },
                        }
                    );
                }

                if (ctaBadgeRef.current) {
                    gsap.fromTo(
                        ctaBadgeRef.current,
                        { autoAlpha: 0, y: -25, scale: 0.9 },
                        {
                            autoAlpha: 1,
                            y: 0,
                            scale: 1,
                            duration: 2.4,
                            ease: 'power2.out',
                            scrollTrigger: {
                                trigger: ctaSectionRef.current,
                                start: 'top 85%',
                                once: true,
                            },
                        }
                    );
                }

                if (ctaHeadingRef.current) {
                    gsap.fromTo(
                        ctaHeadingRef.current,
                        { autoAlpha: 0, x: -40 },
                        {
                            autoAlpha: 1,
                            x: 0,
                            duration: 2.6,
                            ease: 'power2.out',
                            delay: 0.18,
                            scrollTrigger: {
                                trigger: ctaSectionRef.current,
                                start: 'top 85%',
                                once: true,
                            },
                        }
                    );
                }

                if (ctaDescRef.current) {
                    gsap.fromTo(
                        ctaDescRef.current,
                        { autoAlpha: 0, x: -35 },
                        {
                            autoAlpha: 1,
                            x: 0,
                            duration: 2.6,
                            ease: 'power2.out',
                            delay: 0.32,
                            scrollTrigger: {
                                trigger: ctaSectionRef.current,
                                start: 'top 85%',
                                once: true,
                            },
                        }
                    );
                }

                if (ctaBtnRef.current) {
                    gsap.fromTo(
                        ctaBtnRef.current,
                        { autoAlpha: 0, y: 30, scale: 0.92 },
                        {
                            autoAlpha: 1,
                            y: 0,
                            scale: 1,
                            duration: 2.4,
                            ease: 'back.out(1.5)',
                            delay: 0.48,
                            scrollTrigger: {
                                trigger: ctaSectionRef.current,
                                start: 'top 85%',
                                once: true,
                            },
                        }
                    );
                }
            }
        });

        return () => ctx.revert();
    }, []);

    return (
        <div className="csr-page">

            {/* ── Page Hero Header ── */}
            <PageHeader
                title={<>CORPORATE SOCIAL RESPONSIBILITY</>}
                showTopSubtitle={true}
                desc="Corporate Social Responsibility is about integrating ethical, social, and environmental considerations into business operations going beyond profit-making to positively impact employees, communities, and the environment."
                bgImg="/images/csr/csrback2.jpg"
            />

            {/* ═══════════════════════════════════════════════════════════════
               OUR FOUNDATIONS SECTION (Exact Design from Reference)
               ═══════════════════════════════════════════════════════════════ */}
            <section ref={foundationsSectionRef} className="csr-foundations-section">
                <div className="csr-container">
                    
                    {/* Header */}
                    <div className="csr-foundations-header">
                        <div ref={foundationsBadgeRef} className="csr-pill-badge">
                            <span className="csr-pill-dot" />
                            Our Foundations
                        </div>
                        <h2 ref={foundationsHeadingRef} className="csr-foundations-heading">
                            WORKING TOGETHER FOR A BETTER TOMORROW
                        </h2>
                    </div>

                    {/* Cards Grid */}
                    <div ref={foundationsGridRef} className="csr-foundations-grid">
                        {foundationsData.map((item) => (
                            <div key={item.id} className="csr-foundation-card">
                                {/* Floating Top Red Icon Badge */}
                                <div className="csr-foundation-icon-badge">
                                    {item.icon}
                                </div>

                                {/* Foundation Logo */}
                                <div className="csr-foundation-logo-box">
                                    <img
                                        src={item.logo}
                                        alt={item.name}
                                        className={`csr-foundation-logo ${item.logoClass || (item.isLarge ? 'csr-logo-large' : '')}`}
                                    />
                                </div>

                                {/* Foundation Name */}
                                <div className={`csr-foundation-name ${item.isRed ? 'text-red' : ''}`}>
                                    {item.name}
                                </div>
                            </div>
                        ))}
                    </div>

                </div>
            </section>

            {/* ═══════════════════════════════════════════════════════════════
               GIVING BACK TO THE SOCIETY (Split Section from Reference)
               ═══════════════════════════════════════════════════════════════ */}
            {/* ═══════════════════════════════════════════════════════════════
               GIVING BACK TO THE SOCIETY (Split Section from Reference)
               ═══════════════════════════════════════════════════════════════ */}
            <section ref={givingBackSectionRef} className="csr-giving-back-section">
                <div className="csr-container">
                    <div ref={givingBackCardRef} className="csr-split-card">
                        
                        {/* Left Column: Rural Development & Environment */}
                        <div className="csr-split-col csr-col-left">
                            <div ref={givingBackBadgeRef} className="csr-pill-badge">
                                <span className="csr-pill-dot" />
                                Giving Back to the Society
                            </div>
                            <div ref={givingBackLeftHeadingRef}>
                                <h3 className="csr-split-heading">
                                    Rural Development<br />
                                    &amp; Environment
                                </h3>
                                <div className="csr-heading-accent-line" />
                            </div>

                            <div ref={givingBackLeftListRef} className="csr-action-list">
                                {ruralDevList.map((item, idx) => (
                                    <div key={idx} className="csr-action-item">
                                        <span className="csr-action-num">{item.num}</span>
                                        <span className="csr-action-title">{item.title}</span>
                                        <div className="csr-action-icon-circle">
                                            {item.icon}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Center Dividing Line with Round Green Badge & Rotating Orbital Circle Line */}
                        <div className="csr-split-divider">
                            <div ref={centerBadgeWrapRef} className="csr-center-badge-wrap">
                                {/* Circular Backdrop to cleanly break the divider line */}
                                <div className="csr-orbital-backdrop" />

                                {/* Slowly Moving Circular Orbital Ring with Nodes */}
                                <div className="csr-orbital-ring-wrap">
                                    <svg className="csr-orbital-svg-ring" viewBox="0 0 100 100" aria-hidden="true">
                                        <defs>
                                            <linearGradient id="csrOrbitalGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                                <stop offset="0%" stopColor="#2e7d32" stopOpacity="0.95" />
                                                <stop offset="45%" stopColor="#4caf50" stopOpacity="0.35" />
                                                <stop offset="80%" stopColor="#81c784" stopOpacity="0.9" />
                                                <stop offset="100%" stopColor="#2e7d32" stopOpacity="0.2" />
                                            </linearGradient>
                                        </defs>
                                        {/* Guide track circle line */}
                                        <circle cx="50" cy="50" r="43" className="csr-orbital-track" />
                                        {/* Slowly moving dashed circular line */}
                                        <circle cx="50" cy="50" r="43" className="csr-orbital-line-dashed" />
                                        {/* Primary orbital traveling bead */}
                                        <circle cx="50" cy="7" r="3.2" className="csr-orbital-node" />
                                        {/* Secondary orbital traveling bead */}
                                        <circle cx="50" cy="93" r="2.2" className="csr-orbital-node-sub" />
                                    </svg>

                                    {/* Subtle outer counter-rotating dotted orbital ring */}
                                    <svg className="csr-orbital-svg-counter" viewBox="0 0 110 110" aria-hidden="true">
                                        <circle cx="55" cy="55" r="49" className="csr-orbital-outer-dots" />
                                    </svg>
                                </div>

                                {/* Center Green Circle Badge */}
                                <div ref={centerBadgeRef} className="csr-center-badge">
                                    <svg viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="rdw-cir-icon">
                                        <circle cx="12" cy="5" r="1.5"></circle>
                                        <line x1="12" y1="1" x2="12" y2="2.5"></line>
                                        <line x1="12" y1="7.5" x2="12" y2="8.5"></line>
                                        <line x1="8" y1="5" x2="6.5" y2="5"></line>
                                        <line x1="16" y1="5" x2="17.5" y2="5"></line>
                                        <line x1="9.5" y1="2.5" x2="8.5" y2="1.5"></line>
                                        <line x1="14.5" y1="2.5" x2="15.5" y2="1.5"></line>
                                        <path d="M1 17 Q5 11 9 15 Q12 10 15 15 Q19 11 23 17"></path>
                                        <path d="M3 17l3-3 3 3v4H3v-4z"></path>
                                        <line x1="6" y1="21" x2="6" y2="18"></line>
                                        <path d="M14 17l3-3 3 3v4h-6v-4z"></path>
                                        <rect x="16" y="18.5" width="2" height="2.5"></rect>
                                        <line x1="1" y1="21" x2="23" y2="21"></line>
                                    </svg>
                                </div>
                            </div>
                        </div>

                        {/* Right Column: Wellness & Health */}
                        <div className="csr-split-col csr-col-right">
                            <div className="csr-heading-align-spacer" />
                            <div ref={givingBackRightHeadingRef}>
                                <h3 className="csr-split-heading">
                                    Wellness &amp; Health
                                </h3>
                                <div className="csr-heading-accent-line" />
                            </div>

                            <div ref={givingBackRightListRef} className="csr-action-list">
                                {wellnessHealthList.map((item, idx) => (
                                    <div key={idx} className="csr-action-item">
                                        <span className="csr-action-num">{item.num}</span>
                                        <span className="csr-action-title">{item.title}</span>
                                        <div className="csr-action-icon-circle">
                                            {item.icon}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Bottom Colored Gradient Strip */}
                        <div ref={cardBottomBarRef} className="csr-card-bottom-bar" />
                    </div>
                </div>
            </section>

            {/* ═══════════════════════════════════════════════════════════════
               CTA SECTION (Together, We Build A Better Tomorrow!)
               ═══════════════════════════════════════════════════════════════ */}
            <section ref={ctaSectionRef} className="csr-touch-cta-section">
                {/* Seamless Feathered Right Image */}
                <div ref={ctaImgRef} className="csr-touch-cta-img-wrap" aria-hidden="true">
                    <img
                        src="/images/csr/csrback.jpg"
                        alt="Together, We Build A Better Tomorrow"
                        className="csr-touch-cta-img"
                    />
                    <div className="csr-touch-cta-img-overlay" />
                </div>

                <div className="csr-container">
                    <div className="csr-touch-cta-content">
                        <div ref={ctaBadgeRef} className="csr-pill-badge">
                            <span className="csr-pill-dot" />
                            Get In Touch
                        </div>
                        <h2 ref={ctaHeadingRef} className="csr-touch-cta-heading">
                            Together, We Build A Better Tomorrow!
                        </h2>
                        <p ref={ctaDescRef} className="csr-touch-cta-desc">
                            Empowering people, protecting the planet, and uplifting communities through focused CSR initiatives.
                        </p>
                        <div ref={ctaBtnRef} className="csr-touch-cta-btn-wrap">
                            <ButtonOne
                                text="Be Part of the Change"
                                icon={<FaArrowRight />}
                                iconPosition="right"
                                onClick={() => setIsPartnerModalOpen(true)}
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Modal Form */}
            <PartnerModal
                isOpen={isPartnerModalOpen}
                onClose={() => setIsPartnerModalOpen(false)}
                title="Be Part of the Change"
                subtitle="Join hands with us to create a meaningful, sustainable impact for communities and future generations. Response guaranteed within 24 hours."
            />
        </div>
    );
};

export default CSR;
