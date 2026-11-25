import React, { useState, useEffect, useRef } from 'react';
import PageHeader from '../components/AboutHeader/PageHeader';
import { 
    FaArrowRight, 
    FaCalendarAlt, 
    FaMapMarkerAlt, 
    FaCaretUp, 
    FaCaretDown 
} from 'react-icons/fa';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './NewsEvents.css';

gsap.registerPlugin(ScrollTrigger);

// ── UPCOMING EVENTS DATA (Matches Mockup & /images/Events Assets) ─────────────
const upcomingEventsData = [
    {
        id: 2,
        dayRange: "27 - 28",
        month: "NOV",
        year: "2025",
        category: "CONCLAVE",
        title: "Global Manufacturing Conclave, New Delhi",
        shortLocation: "New Delhi, India",
        fullDates: "27 – 28 November 2025",
        fullLocation: "New Delhi, India",
        bannerImg: "/images/Events/event-3.png",
        btnLink: "https://manufacturing.economictimes.indiatimes.com/global-manufacturing-conclave?ag=events_listing&utm_source=events_listing&utm_medium=eventListing"
    },
    {
        id: 3,
        dayRange: "06",
        month: "DEC",
        year: "2025",
        category: "INITIATIVE",
        title: "Integrated manufacturing excellence initiative",
        shortLocation: "Mumbai, India",
        fullDates: "06 December 2025",
        fullLocation: "Sahara Star, Mumbai, India",
        bannerImg: "/images/Events/Integrated manufacturing excellence initiative.png",
        btnLink: "https://www.siae.fr/en/"
    }
];

// ── OUR PAST EVENTS DATA ──────────────────────────────────────────────────
const pastEventsData = {
    corporate: [
        {
            id: 'pe-corp-1',
            day: '25',
            month: 'Jan',
            year: '2025',
            title: 'RPAL Plant Visit, Nashik',
            desc: 'An exclusive tour of our state-of-the-art manufacturing facility at Nashik.',
            type: 'factory',
            mainImage: '/images/Events/RPAL event/DSC_0510.jpg',
            gallery: [
                '/images/Events/RPAL event/DSC_0510.jpg',
                '/images/Events/RPAL event/DSC_0262.jpg',
                '/images/Events/RPAL event/DSC_0264.jpg',
                '/images/Events/RPAL event/DSC_0276.jpg',
                '/images/Events/RPAL event/DSC_0350.jpg',
                '/images/Events/RPAL event/DSC_0287.jpg',
                '/images/Events/RPAL event/DSC_0370.jpg',
                '/images/Events/RPAL event/DSC_0440.jpg',
                '/images/Events/RPAL event/DSC_0536.jpg'
            ]
        },
        {
            id: 'pe-corp-2',
            day: '16',
            month: 'Feb',
            year: '2025',
            title: 'Punjab Dealer Meet, T&H Business',
            desc: 'An engaging meet with our esteemed dealers and partners.',
            type: 'users',
            mainImage: '/images/Events/pdm/punjab-dealer-meet (1).jpeg',
            gallery: [
                '/images/Events/pdm/punjab-dealer-meet (1).jpeg',
                '/images/Events/pdm/punjab-dealer-meet (2).jpeg',
                '/images/Events/pdm/punjab-dealer-meet (3).jpeg',
                '/images/Events/pdm/punjab-dealer-meet (4).jpeg',
                '/images/Events/pdm/punjab-dealer-meet (5).jpeg',
                '/images/Events/pdm/punjab-dealer-meet (6).jpeg',
                '/images/Events/pdm/punjab-dealer-meet (7).jpeg'
            ]
        }
    ],
    marketing: [
        {
            id: 'pe-mkt-1',
            day: '18',
            month: 'Mar',
            year: '2024',
            title: 'Canton Fair 2025',
            desc: "Innovation in Action — showcasing our product range at the world's largest trade fair.",
            type: 'globe',
            mainImage: '/images/Events/caton-fare/caton-fare (1).jpeg',
            gallery: [
                '/images/Events/caton-fare/caton-fare (1).jpeg',
                '/images/Events/caton-fare/caton-fare (2).jpeg',
                '/images/Events/caton-fare/caton-fare (3).jpeg',
                '/images/Events/caton-fare/caton-fare (4).jpeg',
                '/images/Events/caton-fare/caton-fare (5).jpeg',
                '/images/Events/caton-fare/caton-fare (6).jpeg',
                '/images/Events/caton-fare/caton-fare (7).jpeg'
            ]
        },
        {
            id: 'pe-mkt-2',
            day: '17',
            month: 'Jan',
            year: '2025',
            title: 'Bharat Mobility Global Expo 2025',
            desc: 'Yashobhoomi (India International Convention and Expo Center) in Dwarka.',
            type: 'mobility',
            mainImage: '/images/Events/Bharat-mobility/bm (1).jpeg',
            gallery: [
                '/images/Events/Bharat-mobility/bm (1).jpeg',
                '/images/Events/Bharat-mobility/bm (2).jpeg',
                '/images/Events/Bharat-mobility/bm (3).jpeg',
                '/images/Events/Bharat-mobility/bm (4).jpeg',
                '/images/Events/Bharat-mobility/bm (5).jpeg',
                '/images/Events/Bharat-mobility/bm (6).jpeg',
                '/images/Events/Bharat-mobility/bm (7).jpeg'
            ]
        }
    ]
};

const NewsEvents = () => {
    // Default selected event is id: 2 (Global Manufacturing Conclave) as shown in reference mockup
    const [selectedEventId, setSelectedEventId] = useState(2);
    const [activePastTab, setActivePastTab] = useState('corporate');
    const [activeThumbs, setActiveThumbs] = useState({});
    const scrollRef = useRef(null);
    const galleryRefs = useRef({});

    // GSAP Refs for Upcoming Events Section
    const ueSectionRef = useRef(null);
    const ueCardRef = useRef(null);
    const ueTitleRef = useRef(null);
    const ueDescRef = useRef(null);
    const ueAccentRef = useRef(null);
    const ueListRef = useRef(null);
    const ueBannerRef = useRef(null);
    const ueBodyRef = useRef(null);

    // GSAP Refs for Past Events Section
    const peSectionRef = useRef(null);
    const pePreTitleRef = useRef(null);
    const peMainTitleRef = useRef(null);
    const peTitleBarRef = useRef(null);
    const peTabsRef = useRef(null);
    const peGridRef = useRef(null);

    const isInitialMount = useRef(true);
    const isInitialEventMount = useRef(true);

    useEffect(() => {
        window.scrollTo(0, 0);
        document.title = 'News & Events | JK Maini Precision Technology Ltd.';

        let ctx = gsap.context(() => {
            // ── Section 1: Upcoming Events Showcase (Slow Modern Animation) ──
            if (ueSectionRef.current) {
                // Card Container Reveal
                if (ueCardRef.current) {
                    gsap.fromTo(
                        ueCardRef.current,
                        { autoAlpha: 0, y: 70, scale: 0.96 },
                        {
                            autoAlpha: 1,
                            y: 0,
                            scale: 1,
                            duration: 2.8,
                            ease: 'power2.out',
                            scrollTrigger: {
                                trigger: ueSectionRef.current,
                                start: 'top 85%',
                                once: true,
                            },
                        }
                    );
                }

                // Sidebar Title
                if (ueTitleRef.current) {
                    gsap.fromTo(
                        ueTitleRef.current,
                        { autoAlpha: 0, y: -25 },
                        {
                            autoAlpha: 1,
                            y: 0,
                            duration: 2.4,
                            ease: 'power2.out',
                            delay: 0.15,
                            scrollTrigger: {
                                trigger: ueSectionRef.current,
                                start: 'top 85%',
                                once: true,
                            },
                        }
                    );
                }

                // Sidebar Desc
                if (ueDescRef.current) {
                    gsap.fromTo(
                        ueDescRef.current,
                        { autoAlpha: 0, x: -30 },
                        {
                            autoAlpha: 1,
                            x: 0,
                            duration: 2.4,
                            ease: 'power2.out',
                            delay: 0.25,
                            scrollTrigger: {
                                trigger: ueSectionRef.current,
                                start: 'top 85%',
                                once: true,
                            },
                        }
                    );
                }

                // Accent Line
                if (ueAccentRef.current) {
                    gsap.fromTo(
                        ueAccentRef.current,
                        { scaleX: 0, transformOrigin: 'left center' },
                        {
                            scaleX: 1,
                            duration: 2.0,
                            ease: 'power2.out',
                            delay: 0.35,
                            scrollTrigger: {
                                trigger: ueSectionRef.current,
                                start: 'top 85%',
                                once: true,
                            },
                        }
                    );
                }

                // Left Event Items Stagger
                if (ueListRef.current) {
                    const eventItems = ueListRef.current.querySelectorAll('.ue-event-item');
                    if (eventItems.length > 0) {
                        gsap.fromTo(
                            eventItems,
                            { autoAlpha: 0, x: -45 },
                            {
                                autoAlpha: 1,
                                x: 0,
                                duration: 2.6,
                                stagger: 0.18,
                                ease: 'power2.out',
                                delay: 0.4,
                                scrollTrigger: {
                                    trigger: ueSectionRef.current,
                                    start: 'top 85%',
                                    once: true,
                                },
                            }
                        );

                        const dateBoxes = ueListRef.current.querySelectorAll('.ue-date-box');
                        gsap.fromTo(
                            dateBoxes,
                            { autoAlpha: 0, scale: 0.7 },
                            {
                                autoAlpha: 1,
                                scale: 1,
                                duration: 2.2,
                                stagger: 0.18,
                                ease: 'back.out(1.5)',
                                delay: 0.55,
                                scrollTrigger: {
                                    trigger: ueSectionRef.current,
                                    start: 'top 85%',
                                    once: true,
                                },
                            }
                        );
                    }
                }

                // Right Showcase Banner
                if (ueBannerRef.current) {
                    gsap.fromTo(
                        ueBannerRef.current,
                        { autoAlpha: 0, scale: 1.06 },
                        {
                            autoAlpha: 1,
                            scale: 1,
                            duration: 2.8,
                            ease: 'power2.out',
                            delay: 0.3,
                            scrollTrigger: {
                                trigger: ueSectionRef.current,
                                start: 'top 85%',
                                once: true,
                            },
                        }
                    );
                }

                // Right Showcase Body
                if (ueBodyRef.current) {
                    gsap.fromTo(
                        ueBodyRef.current,
                        { autoAlpha: 0, y: 35 },
                        {
                            autoAlpha: 1,
                            y: 0,
                            duration: 2.6,
                            ease: 'power2.out',
                            delay: 0.45,
                            scrollTrigger: {
                                trigger: ueSectionRef.current,
                                start: 'top 85%',
                                once: true,
                            },
                        }
                    );
                }
            }

            // ── Section 2: Our Past Events Interactive Section (Slow Modern Animation) ──
            if (peSectionRef.current) {
                // Pre-title
                if (pePreTitleRef.current) {
                    gsap.fromTo(
                        pePreTitleRef.current,
                        { autoAlpha: 0, y: -20 },
                        {
                            autoAlpha: 1,
                            y: 0,
                            duration: 2.4,
                            ease: 'power2.out',
                            scrollTrigger: {
                                trigger: peSectionRef.current,
                                start: 'top 85%',
                                once: true,
                            },
                        }
                    );
                }

                // Main Title
                if (peMainTitleRef.current) {
                    gsap.fromTo(
                        peMainTitleRef.current,
                        { autoAlpha: 0, x: -40 },
                        {
                            autoAlpha: 1,
                            x: 0,
                            duration: 2.8,
                            ease: 'power2.out',
                            delay: 0.15,
                            scrollTrigger: {
                                trigger: peSectionRef.current,
                                start: 'top 85%',
                                once: true,
                            },
                        }
                    );
                }

                // Red Title Bar
                if (peTitleBarRef.current) {
                    gsap.fromTo(
                        peTitleBarRef.current,
                        { scaleX: 0, transformOrigin: 'left center' },
                        {
                            scaleX: 1,
                            duration: 2.0,
                            ease: 'power2.out',
                            delay: 0.3,
                            scrollTrigger: {
                                trigger: peSectionRef.current,
                                start: 'top 85%',
                                once: true,
                            },
                        }
                    );
                }

                // Tabs Switcher
                if (peTabsRef.current) {
                    gsap.fromTo(
                        peTabsRef.current,
                        { autoAlpha: 0, x: 40 },
                        {
                            autoAlpha: 1,
                            x: 0,
                            duration: 2.6,
                            ease: 'power2.out',
                            delay: 0.2,
                            scrollTrigger: {
                                trigger: peSectionRef.current,
                                start: 'top 85%',
                                once: true,
                            },
                        }
                    );
                }

                // Cards Grid Reveal
                if (peGridRef.current) {
                    const cards = peGridRef.current.querySelectorAll('.pe-card');
                    if (cards.length > 0) {
                        gsap.fromTo(
                            cards,
                            { autoAlpha: 0, y: 65, scale: 0.94 },
                            {
                                autoAlpha: 1,
                                y: 0,
                                scale: 1,
                                duration: 2.8,
                                stagger: 0.2,
                                ease: 'power2.out',
                                delay: 0.35,
                                scrollTrigger: {
                                    trigger: peGridRef.current,
                                    start: 'top 85%',
                                    once: true,
                                },
                            }
                        );

                        // Red Floating Date Badges pop in
                        const dateBadges = peGridRef.current.querySelectorAll('.pe-date-badge');
                        gsap.fromTo(
                            dateBadges,
                            { autoAlpha: 0, scale: 0, y: -20 },
                            {
                                autoAlpha: 1,
                                scale: 1,
                                y: 0,
                                duration: 2.2,
                                stagger: 0.2,
                                ease: 'back.out(1.6)',
                                delay: 0.65,
                                scrollTrigger: {
                                    trigger: peGridRef.current,
                                    start: 'top 85%',
                                    once: true,
                                },
                            }
                        );

                        // Gallery thumbnails strip slide up
                        const galleryRows = peGridRef.current.querySelectorAll('.pe-gallery-row');
                        gsap.fromTo(
                            galleryRows,
                            { autoAlpha: 0, y: 20 },
                            {
                                autoAlpha: 1,
                                y: 0,
                                duration: 2.4,
                                stagger: 0.2,
                                ease: 'power2.out',
                                delay: 0.55,
                                scrollTrigger: {
                                    trigger: peGridRef.current,
                                    start: 'top 85%',
                                    once: true,
                                },
                            }
                        );
                    }
                }
            }
        });

        return () => ctx.revert();
    }, []);

    // ── Smooth Animation on Tab Switch ──
    useEffect(() => {
        if (isInitialMount.current) {
            isInitialMount.current = false;
            return;
        }
        if (peGridRef.current) {
            const cards = peGridRef.current.querySelectorAll('.pe-card');
            if (cards.length > 0) {
                gsap.fromTo(
                    cards,
                    { autoAlpha: 0, y: 35, scale: 0.96 },
                    {
                        autoAlpha: 1,
                        y: 0,
                        scale: 1,
                        duration: 1.2,
                        stagger: 0.14,
                        ease: 'power2.out',
                    }
                );
            }
        }
    }, [activePastTab]);

    // ── Smooth Animation on Upcoming Event Select ──
    useEffect(() => {
        if (isInitialEventMount.current) {
            isInitialEventMount.current = false;
            return;
        }
        if (ueBannerRef.current && ueBodyRef.current) {
            const img = ueBannerRef.current.querySelector('img');
            if (img) {
                gsap.fromTo(
                    img,
                    { autoAlpha: 0.25, scale: 1.04 },
                    { autoAlpha: 1, scale: 1, duration: 0.9, ease: 'power2.out' }
                );
            }
            gsap.fromTo(
                ueBodyRef.current,
                { autoAlpha: 0.3, y: 15 },
                { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power2.out' }
            );
        }
    }, [selectedEventId]);

    const activeEvent = upcomingEventsData.find(e => e.id === selectedEventId) || upcomingEventsData[0];

    const scrollUp = () => {
        if (scrollRef.current) {
            scrollRef.current.scrollBy({ top: -110, behavior: 'smooth' });
        }
    };

    const scrollDown = () => {
        if (scrollRef.current) {
            scrollRef.current.scrollBy({ top: 110, behavior: 'smooth' });
        }
    };

    const handleThumbClick = (cardId, imgUrl) => {
        setActiveThumbs(prev => ({ ...prev, [cardId]: imgUrl }));
        const galleryEl = galleryRefs.current[cardId];
        if (galleryEl) {
            const cardObj = pastEventsData[activePastTab]?.find(c => c.id === cardId);
            if (cardObj) {
                const idx = cardObj.gallery.indexOf(imgUrl);
                const thumbEls = galleryEl.querySelectorAll('.pe-thumb-box');
                if (idx >= 0 && thumbEls[idx]) {
                    thumbEls[idx].scrollIntoView({
                        behavior: 'smooth',
                        block: 'nearest',
                        inline: 'center'
                    });
                }
            }
        }
    };

    const handleSlideCardGallery = (card) => {
        const galleryEl = galleryRefs.current[card.id];
        const currentImg = activeThumbs[card.id] || card.mainImage;
        const currentIdx = card.gallery.indexOf(currentImg);
        const nextIdx = (currentIdx + 1) % card.gallery.length;
        const nextImg = card.gallery[nextIdx];

        setActiveThumbs(prev => ({ ...prev, [card.id]: nextImg }));

        if (galleryEl) {
            if (nextIdx === 0) {
                galleryEl.scrollTo({ left: 0, behavior: 'smooth' });
            } else {
                const thumbEls = galleryEl.querySelectorAll('.pe-thumb-box');
                if (thumbEls && thumbEls[nextIdx]) {
                    thumbEls[nextIdx].scrollIntoView({
                        behavior: 'smooth',
                        block: 'nearest',
                        inline: 'center'
                    });
                } else {
                    galleryEl.scrollBy({ left: 100, behavior: 'smooth' });
                }
            }
        }
    };

    const renderCardIcon = (type) => {
        switch (type) {
            case 'factory':
                return (
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M2 20h20"></path>
                        <path d="M4 20V9l5 4V9l5 4V4h6v16"></path>
                    </svg>
                );
            case 'users':
                return (
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
                        <circle cx="9" cy="7" r="4"></circle>
                        <path d="M22 21v-2a4 4 0 0 0-3-3.87"></path>
                        <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                    </svg>
                );
            case 'globe':
                return (
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <circle cx="12" cy="12" r="10"></circle>
                        <line x1="2" y1="12" x2="22" y2="12"></line>
                        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                    </svg>
                );
            case 'mobility':
            default:
                return (
                    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="1" y="3" width="15" height="13" rx="2"></rect>
                        <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
                        <circle cx="5.5" cy="18.5" r="2.5"></circle>
                        <circle cx="18.5" cy="18.5" r="2.5"></circle>
                    </svg>
                );
        }
    };

    return (
        <div className="ne-page">

            {/* ── Page Hero Header ── */}
            <PageHeader
                title={<>NEWS &amp; EVENTS</>}
                showTopSubtitle={true}
                bgImg="/images/Events/eventsback.png"
            />

            {/* ═══════════════════════════════════════════════════════════════
               UPCOMING EVENTS INTERACTIVE SHOWCASE (Exact Design from Mockup)
               ═══════════════════════════════════════════════════════════════ */}
            {/* ═══════════════════════════════════════════════════════════════
               UPCOMING EVENTS INTERACTIVE SHOWCASE (Exact Design from Mockup)
               ═══════════════════════════════════════════════════════════════ */}
            <section ref={ueSectionRef} className="ue-section">
                <div className="ue-container">
                    <div ref={ueCardRef} className="ue-card">
                        
                        {/* ── Left Sidebar (Dark) ── */}
                        <div className="ue-sidebar">
                            <h2 ref={ueTitleRef} className="ue-sidebar-title">
                                <span className="ue-title-red">Upcoming</span>
                                <span className="ue-title-white">Events</span>
                            </h2>
                            <p ref={ueDescRef} className="ue-sidebar-desc">
                                Explore and connect with industry-leading events.
                            </p>
                            <div ref={ueAccentRef} className="ue-accent-line" />

                            {/* Scrollable Events List with top/bottom arrows */}
                            <div className="ue-scroll-wrapper">
                                <button 
                                    className="ue-scroll-arrow up" 
                                    onClick={scrollUp}
                                    aria-label="Scroll events up"
                                >
                                    <FaCaretUp />
                                </button>

                                <div className="ue-events-list" ref={(el) => { scrollRef.current = el; ueListRef.current = el; }}>
                                    {upcomingEventsData.map((evt) => {
                                        const isActive = evt.id === selectedEventId;
                                        return (
                                            <div
                                                key={evt.id}
                                                className={`ue-event-item ${isActive ? 'active' : ''}`}
                                                onClick={() => setSelectedEventId(evt.id)}
                                                role="button"
                                                tabIndex={0}
                                                onKeyDown={(e) => {
                                                    if (e.key === 'Enter' || e.key === ' ') {
                                                        setSelectedEventId(evt.id);
                                                    }
                                                }}
                                            >
                                                {/* Left Date Box */}
                                                <div className="ue-date-box">
                                                    <span className="ue-date-day">{evt.dayRange}</span>
                                                    <span className="ue-date-month">{evt.month}</span>
                                                    <span className="ue-date-year">{evt.year}</span>
                                                </div>

                                                {/* Right Info Box */}
                                                <div className="ue-item-info">
                                                    <span className="ue-item-category">{evt.category}</span>
                                                    <h3 className="ue-item-title">{evt.title}</h3>
                                                    <div className="ue-item-location">
                                                        <FaMapMarkerAlt className="ue-loc-icon" />
                                                        <span>{evt.shortLocation}</span>
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>

                                <button 
                                    className="ue-scroll-arrow down" 
                                    onClick={scrollDown}
                                    aria-label="Scroll events down"
                                >
                                    <FaCaretDown />
                                </button>
                            </div>
                        </div>

                        {/* ── Right Detail Showcase Panel ── */}
                        <div className="ue-showcase-panel">
                            {/* Top Banner Image */}
                            <div ref={ueBannerRef} className="ue-banner-img-box">
                                <img
                                    src={activeEvent.bannerImg}
                                    alt={activeEvent.title}
                                    className="ue-banner-img"
                                />
                            </div>

                            {/* Bottom White Info Box */}
                            <div ref={ueBodyRef} className="ue-showcase-body">
                                <h3 className="ue-showcase-title">
                                    {activeEvent.title}
                                </h3>
                                <div className="ue-showcase-meta">
                                    <span className="ue-meta-item">
                                        <FaCalendarAlt className="ue-meta-icon" />
                                        <span>{activeEvent.fullDates}</span>
                                    </span>
                                    <span className="ue-meta-divider">|</span>
                                    <span className="ue-meta-item">
                                        <FaMapMarkerAlt className="ue-meta-icon" />
                                        <span>{activeEvent.fullLocation}</span>
                                    </span>
                                </div>
                                <div className="ue-showcase-action">
                                    <a 
                                        href={activeEvent.btnLink || "/#contact"} 
                                        className="ue-cta-btn"
                                        target={activeEvent.btnLink?.startsWith('http') ? "_blank" : undefined}
                                        rel={activeEvent.btnLink?.startsWith('http') ? "noopener noreferrer" : undefined}
                                    >
                                        More About This Event
                                        <span className="ue-cta-arrow-circle">
                                            <FaArrowRight />
                                        </span>
                                    </a>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* ═══════════════════════════════════════════════════════════════
               OUR PAST EVENTS INTERACTIVE SECTION (Corporate & Marketing)
               ═══════════════════════════════════════════════════════════════ */}
            <section ref={peSectionRef} className="pe-section">
                <div className="pe-container">
                    
                    {/* Header Row: Title & Subtitle (Left) + Tabs (Right) */}
                    <div className="pe-header-row">
                        <div className="pe-header-left">
                            <span ref={pePreTitleRef} className="pe-pre-title">PAST EVENTS</span>
                            <h2 ref={peMainTitleRef} className="pe-main-title">Our Past Events</h2>
                            <div ref={peTitleBarRef} className="pe-title-bar" />
                        </div>

                        <div ref={peTabsRef} className="pe-tabs-wrap">
                            <button
                                className={`pe-tab-btn ${activePastTab === 'corporate' ? 'active' : ''}`}
                                onClick={() => setActivePastTab('corporate')}
                            >
                                <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="pe-tab-icon">
                                    <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
                                    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
                                </svg>
                                <span>Corporate Events</span>
                            </button>

                            <button
                                className={`pe-tab-btn ${activePastTab === 'marketing' ? 'active' : ''}`}
                                onClick={() => setActivePastTab('marketing')}
                            >
                                <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="pe-tab-icon">
                                    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
                                    <polyline points="17 6 23 6 23 12"></polyline>
                                </svg>
                                <span>Marketing Events</span>
                            </button>
                        </div>
                    </div>

                    {/* Cards Grid */}
                    <div ref={peGridRef} className="pe-grid">
                        {pastEventsData[activePastTab].map((card) => {
                            const currentMainImg = activeThumbs[card.id] || card.mainImage;
                            return (
                                <div key={card.id} className="pe-card">
                                    
                                    {/* Main Image Box */}
                                    <div className="pe-main-img-wrap">
                                        <img
                                            src={currentMainImg}
                                            alt={card.title}
                                            className="pe-main-img"
                                        />

                                        {/* Red Floating Date Badge */}
                                        <div className="pe-date-badge">
                                            <FaCalendarAlt className="pe-badge-cal-icon" />
                                            <span className="pe-badge-day">{card.day}</span>
                                            <span className="pe-badge-month">{card.month}</span>
                                            <span className="pe-badge-year">{card.year}</span>
                                        </div>
                                    </div>

                                    {/* Middle Info Row */}
                                    <div className="pe-card-info-row">
                                        <div className="pe-icon-box">
                                            {renderCardIcon(card.type)}
                                        </div>

                                        <div className="pe-text-box">
                                            <h3 className="pe-card-title">{card.title}</h3>
                                            <p className="pe-card-desc">{card.desc}</p>
                                        </div>

                                        <button
                                            type="button"
                                            className="pe-circle-arrow-btn"
                                            aria-label={`Slide images for ${card.title}`}
                                            onClick={() => handleSlideCardGallery(card)}
                                        >
                                            <FaArrowRight />
                                        </button>
                                    </div>

                                    {/* Bottom Thumbnail Gallery Row */}
                                    <div
                                        className="pe-gallery-row"
                                        ref={(el) => { galleryRefs.current[card.id] = el; }}
                                    >
                                        {card.gallery.map((thumbUrl, tIdx) => {
                                            const isSelected = (currentMainImg === thumbUrl);
                                            return (
                                                <div
                                                    key={tIdx}
                                                    className={`pe-thumb-box ${isSelected ? 'active' : ''}`}
                                                    onClick={() => handleThumbClick(card.id, thumbUrl)}
                                                >
                                                    <img
                                                        src={thumbUrl}
                                                        alt={`${card.title} moment ${tIdx + 1}`}
                                                        className="pe-thumb-img"
                                                    />
                                                </div>
                                            );
                                        })}
                                    </div>

                                </div>
                            );
                        })}
                    </div>

                </div>
            </section>
        </div>
    );
};

export default NewsEvents;
