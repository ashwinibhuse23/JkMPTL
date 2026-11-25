import React, { useState, useEffect, useRef } from 'react';
import { 
    FiGrid, 
    FiStar, 
    FiGift, 
    FiSun, 
    FiSmile, 
    FiHeart, 
    FiAward, 
    FiMusic, 
    FiFlag, 
    FiX, 
    FiChevronLeft, 
    FiChevronRight, 
    FiMaximize2 
} from 'react-icons/fi';
import { FaTrophy } from 'react-icons/fa';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './LifeEventsSection.css';

gsap.registerPlugin(ScrollTrigger);

const eventsData = [
    {
        id: 'maini-divas',
        title: 'Maini Divas',
        badge: 'Annual Celebration',
        icon: <FiStar />,
        images: [
            '/images/lifejkmaini/maini-day/maini-day (1).jpg',
            '/images/lifejkmaini/maini-day/maini-day (2).jpg',
            '/images/lifejkmaini/maini-day/maini-day (3).jpg',
            '/images/lifejkmaini/maini-day/maini-day (4).jpg',
            '/images/lifejkmaini/maini-day/maini-day (5).jpg',
            '/images/lifejkmaini/maini-day/maini-day (6).jpg'
        ]
    },
    {
        id: 'christmas',
        title: 'Christmas',
        badge: 'Holiday Festivities',
        icon: <FiGift />,
        images: [
            '/images/lifejkmaini/christmans/20241224_144856.jpg',
            '/images/lifejkmaini/christmans/20241224_153058.jpg',
            '/images/lifejkmaini/christmans/20241224_161450.jpg',
            '/images/lifejkmaini/christmans/20241224_173425.jpg',
            '/images/lifejkmaini/christmans/20241224_173446.jpg',
            '/images/lifejkmaini/christmans/20241224_173502.jpg'
        ]
    },
    {
        id: 'diwali',
        title: 'Diwali',
        badge: 'Festival of Lights',
        icon: <FiSun />,
        images: [
            '/images/lifejkmaini/diwali/20241029_164216.jpg',
            '/images/lifejkmaini/diwali/20241029_171929.jpg',
            '/images/lifejkmaini/diwali/IMG-20241029-WA0009.jpg',
            '/images/lifejkmaini/diwali/IMG-20241029-WA0012.jpg',
            '/images/lifejkmaini/diwali/IMG-20241029-WA0013.jpg',
            '/images/lifejkmaini/diwali/IMG-20241029-WA0014.jpg'
        ]
    },
    {
        id: 'ganesh-chaturthi',
        title: 'Ganesh Chaturthi',
        badge: 'Cultural Celebration',
        icon: <FiSmile />,
        images: [
            '/images/lifejkmaini/ganesh-chaturthi/IMG_1500.PNG',
            '/images/lifejkmaini/ganesh-chaturthi/IMG_1502.PNG',
            '/images/lifejkmaini/ganesh-chaturthi/IMG_1503.PNG',
            '/images/lifejkmaini/ganesh-chaturthi/IMG_1504.PNG',
            '/images/lifejkmaini/ganesh-chaturthi/IMG_1505.PNG',
            '/images/lifejkmaini/ganesh-chaturthi/IMG_1506.PNG'
        ]
    },
    {
        id: 'womens-day',
        title: "Women's Day",
        badge: 'Empowerment & Unity',
        icon: <FiHeart />,
        images: [
            '/images/lifejkmaini/womens day/IMG-20250308-WA0060.jpg',
            '/images/lifejkmaini/womens day/IMG-20250308-WA0105.jpg',
            '/images/lifejkmaini/womens day/IMG20250308132208.png',
            '/images/lifejkmaini/womens day/IMG20250308134842.png',
            '/images/lifejkmaini/womens day/IMG20250308134900.png',
            '/images/lifejkmaini/womens day/IMG20250308135634.png'
        ]
    },
    {
        id: 'sports',
        title: 'Sports & Wellness',
        badge: 'Fitness & Teamwork',
        icon: <FaTrophy />,
        images: [
            '/images/lifejkmaini/sports/20250117_172210.jpg',
            '/images/lifejkmaini/sports/IMG-20250117-WA0011.jpg',
            '/images/lifejkmaini/sports/IMG-20250117-WA0013.jpg',
            '/images/lifejkmaini/sports/IMG-20250207-WA0011.jpg',
            '/images/lifejkmaini/sports/IMG-20250214-WA0004.jpg',
            '/images/lifejkmaini/sports/IMG-20250217-WA0003.jpg'
        ]
    },
    {
        id: 'navratri',
        title: 'Navratri Celebrations',
        badge: 'Cultural Traditions',
        icon: <FiMusic />,
        images: [
            '/images/lifejkmaini/navratri/20241004_162159.jpg',
            '/images/lifejkmaini/navratri/20241004_163357.jpg',
            '/images/lifejkmaini/navratri/20241004_164950.jpg',
            '/images/lifejkmaini/navratri/20241004_165214.jpg',
            '/images/lifejkmaini/navratri/Dhanashree Shetye.jpeg',
            '/images/lifejkmaini/navratri/RPAL- Blue.jpeg'
        ]
    },
    {
        id: 'independence-day',
        title: 'Independence Day',
        badge: 'Patriotic Pride',
        icon: <FiFlag />,
        images: [
            '/images/lifejkmaini/independance-day/20240814_161924.jpg',
            '/images/lifejkmaini/independance-day/20240814_172800.jpg',
            '/images/lifejkmaini/independance-day/20240814_173536.jpg',
            '/images/lifejkmaini/independance-day/IMG_5585.jpg',
            '/images/lifejkmaini/independance-day/IMG_5600.jpg',
            '/images/lifejkmaini/independance-day/IMG_5610.jpg'
        ]
    }
];

const LifeEventsSection = () => {
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [activeLightbox, setActiveLightbox] = useState(null); // { catIndex, imgIndex }

    const sectionRef = useRef(null);
    const badgeRef = useRef(null);
    const titleRef = useRef(null);
    const tabsRef = useRef(null);
    const blocksRef = useRef([]);
    const isFirstMount = useRef(true);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // 1. Pill Badge reveal (slow and smooth)
            if (badgeRef.current) {
                gsap.fromTo(badgeRef.current,
                    { autoAlpha: 0, y: 30, scale: 0.94 },
                    {
                        autoAlpha: 1,
                        y: 0,
                        scale: 1,
                        duration: 1.4,
                        ease: 'power2.out',
                        scrollTrigger: {
                            trigger: sectionRef.current,
                            start: 'top 82%',
                            once: true,
                        }
                    }
                );
            }

            // 2. Title reveal (slow and elegant)
            if (titleRef.current) {
                gsap.fromTo(titleRef.current,
                    { autoAlpha: 0, y: 35 },
                    {
                        autoAlpha: 1,
                        y: 0,
                        duration: 1.5,
                        delay: 0.22,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: sectionRef.current,
                            start: 'top 82%',
                            once: true,
                        }
                    }
                );
            }

            // 3. Tabs Bar reveal (slow and floating)
            if (tabsRef.current) {
                gsap.fromTo(tabsRef.current,
                    { autoAlpha: 0, y: 30, scale: 0.98 },
                    {
                        autoAlpha: 1,
                        y: 0,
                        scale: 1,
                        duration: 1.5,
                        delay: 0.42,
                        ease: 'power3.out',
                        scrollTrigger: {
                            trigger: sectionRef.current,
                            start: 'top 82%',
                            once: true,
                        }
                    }
                );
            }

            // 4. Category Blocks reveal (slow, graceful entrance per card)
            const validBlocks = blocksRef.current.filter(Boolean);
            if (validBlocks.length > 0) {
                validBlocks.forEach((block, idx) => {
                    gsap.fromTo(block,
                        { autoAlpha: 0, y: 45 },
                        {
                            autoAlpha: 1,
                            y: 0,
                            duration: 1.4,
                            delay: (idx % 2) * 0.15,
                            ease: 'power2.out',
                            scrollTrigger: {
                                trigger: block,
                                start: 'top 88%',
                                once: true,
                            }
                        }
                    );
                });
            }
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    // Slow, smooth transition when switching celebration tabs
    useEffect(() => {
        if (isFirstMount.current) {
            isFirstMount.current = false;
            return;
        }

        const validBlocks = blocksRef.current.filter(Boolean);
        if (validBlocks.length > 0) {
            gsap.fromTo(validBlocks,
                { autoAlpha: 0, y: 35 },
                {
                    autoAlpha: 1,
                    y: 0,
                    duration: 1.2,
                    stagger: 0.12,
                    ease: 'power2.out',
                    overwrite: 'auto',
                    onComplete: () => {
                        ScrollTrigger.refresh();
                    }
                }
            );
        }
    }, [selectedCategory]);

    const categories = [
        { id: 'all', label: 'All Celebrations', icon: <FiGrid /> },
        { id: 'maini-divas', label: 'Maini Divas', icon: <FiStar /> },
        { id: 'christmas', label: 'Christmas', icon: <FiGift /> },
        { id: 'diwali', label: 'Diwali', icon: <FiSun /> },
        { id: 'ganesh-chaturthi', label: 'Ganesh Chaturthi', icon: <FiSmile /> },
        { id: 'womens-day', label: "Women's Day", icon: <FiHeart /> },
        { id: 'sports', label: 'Sports Fest', icon: <FaTrophy /> },
        { id: 'navratri', label: 'Navratri', icon: <FiMusic /> },
        { id: 'independence-day', label: 'Independence Day', icon: <FiFlag /> }
    ];

    const filteredEvents = selectedCategory === 'all' 
        ? eventsData 
        : eventsData.filter(event => event.id === selectedCategory);

    const handleTabClick = (catId, e) => {
        setSelectedCategory(catId);

        // Scroll tab button smoothly into view horizontally
        if (e && e.currentTarget) {
            e.currentTarget.scrollIntoView({
                behavior: 'smooth',
                block: 'nearest',
                inline: 'center'
            });
        }

        if (catId === 'all') {
            const sectionHeader = sectionRef.current?.querySelector('.les-header');
            if (sectionHeader) {
                const navHeight = 90;
                const elementPosition = sectionHeader.getBoundingClientRect().top + window.pageYOffset;
                const offsetPosition = elementPosition - navHeight;
                window.scrollTo({
                    top: Math.max(0, offsetPosition),
                    behavior: 'smooth'
                });
            }
        } else {
            setTimeout(() => {
                const targetBlock = document.getElementById(`les-cat-${catId}`);
                if (targetBlock) {
                    const navHeight = 100;
                    const elementPosition = targetBlock.getBoundingClientRect().top + window.pageYOffset;
                    const offsetPosition = elementPosition - navHeight;
                    window.scrollTo({
                        top: Math.max(0, offsetPosition),
                        behavior: 'smooth'
                    });
                }
            }, 40);
        }
    };

    const openLightbox = (catIndex, imgIndex) => {
        setActiveLightbox({ catIndex, imgIndex });
    };

    const closeLightbox = () => {
        setActiveLightbox(null);
    };

    const nextImage = () => {
        if (!activeLightbox) return;
        const currentCat = filteredEvents[activeLightbox.catIndex];
        const nextImgIdx = (activeLightbox.imgIndex + 1) % currentCat.images.length;
        setActiveLightbox({ ...activeLightbox, imgIndex: nextImgIdx });
    };

    const prevImage = () => {
        if (!activeLightbox) return;
        const currentCat = filteredEvents[activeLightbox.catIndex];
        const prevImgIdx = activeLightbox.imgIndex === 0 ? currentCat.images.length - 1 : activeLightbox.imgIndex - 1;
        setActiveLightbox({ ...activeLightbox, imgIndex: prevImgIdx });
    };

    return (
        <section ref={sectionRef} className="life-events-section">
            <div className="container les-container">
                {/* ── Section Header ── */}
                <div className="les-header">
                    <div ref={badgeRef} className="les-pill-badge">
                        <span className="les-badge-dot" />
                        Team Life
                    </div>
                    <h2 ref={titleRef} className="les-title">Life at JK Maini</h2>
                </div>

                {/* ── Category Filter Tabs ── */}
                <div ref={tabsRef} className="les-tabs-wrapper">
                    <div className="les-tabs-bar">
                        {categories.map(cat => (
                            <button
                                key={cat.id}
                                className={`les-tab-btn ${selectedCategory === cat.id ? 'active' : ''}`}
                                onClick={(e) => handleTabClick(cat.id, e)}
                            >
                                <span className="les-tab-icon">{cat.icon}</span>
                                <span className="les-tab-text">{cat.label}</span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* ── Event Categories Grid (2 Columns layout matching design screenshot) ── */}
                <div className="les-events-grid">
                    {filteredEvents.map((event, catIdx) => (
                        <div 
                            key={event.id} 
                            id={`les-cat-${event.id}`} 
                            ref={(el) => {
                                if (catIdx === 0) blocksRef.current = [];
                                if (el) blocksRef.current.push(el);
                            }}
                            className="les-category-block"
                        >
                            {/* Category Banner Title Bar */}
                            <div className="les-category-banner">
                                <div className="les-banner-title-wrap">
                                    <span className="les-accent-line" />
                                    {event.icon && <span className="les-banner-icon">{event.icon}</span>}
                                    <h3 className="les-category-title">{event.title}</h3>
                                </div>
                                <span className="les-category-badge">{event.badge}</span>
                            </div>

                            {/* Image Grid (3 Columns per category block) */}
                            <div className="les-photo-grid">
                                {event.images.map((imgSrc, imgIdx) => (
                                    <div 
                                        key={imgIdx} 
                                        className="les-photo-card"
                                        onClick={() => openLightbox(catIdx, imgIdx)}
                                    >
                                        <img 
                                            src={imgSrc} 
                                            alt={`${event.title} moment ${imgIdx + 1}`}
                                            className="les-photo-img"
                                            loading="lazy"
                                        />
                                        <div className="les-photo-overlay">
                                            <FiMaximize2 className="les-expand-icon" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* ── Lightbox Modal ── */}
            {activeLightbox && (
                <div className="les-lightbox-modal" onClick={closeLightbox}>
                    <div className="les-lightbox-content" onClick={(e) => e.stopPropagation()}>
                        <button className="les-lightbox-close" onClick={closeLightbox}>
                            <FiX />
                        </button>
                        
                        <button className="les-lightbox-nav prev" onClick={prevImage}>
                            <FiChevronLeft />
                        </button>

                        <img 
                            src={filteredEvents[activeLightbox.catIndex].images[activeLightbox.imgIndex]} 
                            alt="Full view" 
                            className="les-lightbox-img"
                        />

                        <button className="les-lightbox-nav next" onClick={nextImage}>
                            <FiChevronRight />
                        </button>

                        <div className="les-lightbox-caption">
                            <h4>{filteredEvents[activeLightbox.catIndex].title}</h4>
                            <p>Photo {activeLightbox.imgIndex + 1} of {filteredEvents[activeLightbox.catIndex].images.length}</p>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};

export default LifeEventsSection;
