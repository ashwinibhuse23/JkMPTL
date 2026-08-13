import React, { useState, useEffect, useCallback, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './OurPlantsShowcase.css';
import { FiChevronLeft, FiChevronRight, FiX, FiMaximize2 } from 'react-icons/fi';
import { FiSettings, FiTool, FiPackage } from 'react-icons/fi';

gsap.registerPlugin(ScrollTrigger);

const plantSlides = [
    {
        id: 'flex',
        category: 'Flex Plates & Bearings',
        tabIcon: <FiSettings />,
        heading: 'Flex Plates, Ring Gears and Bearings Manufacturing Unit',
        description: 'State-of-the-art facility equipped with solar-powered infrastructure, high-tonnage stamping presses, and automated rack storage systems.',
        images: [
            '/images/plants/Flex/IMG-20250520-WA0006.jpg',
            '/images/plants/Flex/IMG-20250520-WA0007.jpg',
            '/images/plants/Flex/IMG-20250520-WA0009.jpg',
            '/images/plants/Flex/IMG-20250520-WA0010.jpg',
            '/images/plants/Flex/IMG-20250520-WA0014.jpg',
            '/images/plants/Flex/IMG-20250520-WA0019.jpg',
            '/images/plants/Flex/IMG-20250520-WA0025.jpg',
        ]
    },
    {
        id: 'precision',
        category: 'Precision Components',
        tabIcon: <FiTool />,
        heading: 'Precision Auto Components Manufacturing Unit',
        description: 'Advanced multi-axis CNC machines, automated robotics lines, and climate-controlled Metrology Labs ensuring zero-defect manufacturing.',
        images: [
            '/images/plants/Precision/plant-img (1).jpg',
            '/images/plants/Precision/plant-img (2).jpg',
            '/images/plants/Precision/plant-img (3).jpg',
            '/images/plants/Precision/plant-img (4).jpg',
            '/images/plants/Precision/plant-img (5).jpg',
            '/images/plants/Precision/plant-img (6).jpg',
            '/images/plants/Precision/plant-img (7).jpg',
        ]
    },
    {
        id: 'tools',
        category: 'Industrial Tools & Assemblies',
        tabIcon: <FiPackage />,
        heading: 'Tools and Hardware Manufacturing Unit',
        description: 'World-class manufacturing hub for specialized tooling, heavy-duty industrial assemblies, and high-capacity logistics dispatch.',
        images: [
            '/images/plants/Tools/chiplun-plant (1).jpg',
            '/images/plants/Tools/chiplun-plant (2).JPG',
            '/images/plants/Tools/chiplun-plant (3).JPG',
            '/images/plants/Tools/chiplun-plant (4).JPG',
            '/images/plants/Tools/chiplun-plant (5).JPG',
            '/images/plants/Tools/chiplun-plant (6).JPG',
            '/images/plants/Tools/chiplun-plant (7).jpg',
        ]
    }
];

const THUMB_COUNT = 5;

const OurPlantsShowcase = () => {
    const [activeTab, setActiveTab]     = useState(0);
    const [activeImg, setActiveImg]     = useState(0);
    const [lightboxImg, setLightboxImg] = useState(null);

    // Refs for GSAP
    const sectionRef   = useRef(null);
    const tagRef       = useRef(null);
    const titleRef     = useRef(null);
    const tabsRef      = useRef(null);
    const mainWrapRef  = useRef(null);
    const thumbsRef    = useRef(null);
    const dotsRef      = useRef(null);

    const currentSlide = plantSlides[activeTab];
    const total = currentSlide.images.length;

    // Reset image index when tab changes
    useEffect(() => { setActiveImg(0); }, [activeTab]);

    // Auto-advance image every 4.5 seconds
    useEffect(() => {
        if (lightboxImg) return;
        const t = setInterval(() => {
            setActiveImg((prev) => (prev + 1) % total);
        }, 4500);
        return () => clearInterval(t);
    }, [lightboxImg, total, activeTab]);

    // GSAP ScrollTrigger Entrance Animation
    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 80%',
                    once: true,
                }
            });

            tl.fromTo(tagRef.current,
                { autoAlpha: 0, y: 35, scale: 0.85 },
                { autoAlpha: 1, y: 0, scale: 1, duration: 1.2, ease: 'power3.out' }
            )
            .fromTo(titleRef.current,
                { autoAlpha: 0, y: 45 },
                { autoAlpha: 1, y: 0, duration: 1.4, ease: 'power3.out' },
                '-=0.9'
            )
            .fromTo(tabsRef.current,
                { autoAlpha: 0, y: 35 },
                { autoAlpha: 1, y: 0, duration: 1.3, ease: 'power3.out' },
                '-=0.9'
            )
            .fromTo(mainWrapRef.current,
                { autoAlpha: 0, y: 55, scale: 0.96 },
                { autoAlpha: 1, y: 0, scale: 1, duration: 1.6, ease: 'power3.out' },
                '-=0.9'
            )
            .fromTo('.plants-thumb',
                { autoAlpha: 0, y: 35, scale: 0.92 },
                { autoAlpha: 1, y: 0, scale: 1, duration: 1.0, ease: 'power3.out', stagger: 0.08 },
                '-=1.0'
            )
            .fromTo(dotsRef.current,
                { autoAlpha: 0, y: 20 },
                { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power3.out' },
                '-=0.6'
            );

        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const handlePrev = useCallback(() => {
        setActiveImg((prev) => (prev === 0 ? total - 1 : prev - 1));
    }, [total]);

    const handleNext = useCallback(() => {
        setActiveImg((prev) => (prev + 1) % total);
    }, [total]);

    // Thumbnail window: show THUMB_COUNT centered around activeImg
    const thumbStart = Math.max(0, Math.min(activeImg - Math.floor(THUMB_COUNT / 2), total - THUMB_COUNT));
    const thumbIndices = Array.from({ length: Math.min(THUMB_COUNT, total) }, (_, i) => thumbStart + i);

    return (
        <section className="our-plants-section" id="our-plants" ref={sectionRef}>
            <div className="our-plants-container">

                {/* ── Header ── */}
                <div className="our-plants-header">
                    <div className="our-plants-tag" ref={tagRef}>
                        <span className="plants-tag-dot"></span>
                        <span className="plants-tag-text">Our Plants</span>
                    </div>
                    <h2 className="our-plants-main-title" ref={titleRef}>{currentSlide.heading}</h2>
                </div>

                {/* ── Category Tabs ── */}
                <div className="our-plants-tabs-row" ref={tabsRef}>
                    <div className="our-plants-tabs">
                        {plantSlides.map((slide, index) => (
                            <button
                                key={slide.id}
                                className={`plants-tab-btn${activeTab === index ? ' active' : ''}`}
                                onClick={() => setActiveTab(index)}
                            >
                                <span className="tab-icon">{slide.tabIcon}</span>
                                <span className="tab-title">{slide.category}</span>
                            </button>
                        ))}
                    </div>
                </div>

                {/* ── Main Showcase Box ── */}
                <div className="plants-showcase-card">

                    {/* Main Image Slider Wrapper */}
                    <div className="plants-main-img-wrap" ref={mainWrapRef} key={`${activeTab}-${activeImg}`}>
                        <img
                            src={currentSlide.images[activeImg]}
                            alt={`${currentSlide.heading} - View ${activeImg + 1}`}
                            className="plants-main-img"
                            onClick={() => setLightboxImg(currentSlide.images[activeImg])}
                        />

                        {/* Shimmer Sweep Animation Overlay */}
                        <span className="plant-shimmer-sweep"></span>

                        {/* Zoom Hint Badge */}
                        <div className="plant-zoom-badge" onClick={() => setLightboxImg(currentSlide.images[activeImg])}>
                            <FiMaximize2 className="zoom-badge-icon" />
                            <span>Expand View</span>
                        </div>

                        {/* Floating Arrow Controls on Image */}
                        <button className="slider-arrow slider-arrow-left" onClick={handlePrev} aria-label="Previous image">
                            <FiChevronLeft />
                        </button>

                        <button className="slider-arrow slider-arrow-right" onClick={handleNext} aria-label="Next image">
                            <FiChevronRight />
                        </button>
                    </div>

                    {/* ── 5 Thumbnail Strip Below Main Image ── */}
                    <div className="plants-thumbs-row" ref={thumbsRef}>
                        {thumbIndices.map((imgIdx) => (
                            <div
                                key={imgIdx}
                                className={`plants-thumb${activeImg === imgIdx ? ' active' : ''}`}
                                onClick={() => setActiveImg(imgIdx)}
                            >
                                <img src={currentSlide.images[imgIdx]} alt={`Thumbnail ${imgIdx + 1}`} />
                                <span className="thumb-shimmer"></span>
                            </div>
                        ))}
                    </div>

                    {/* ── Pagination Indicator Dots ── */}
                    <div className="plants-dots-pagination" ref={dotsRef}>
                        {plantSlides.map((_, index) => (
                            <button
                                key={index}
                                className={`plants-dot${activeTab === index ? ' active' : ''}`}
                                onClick={() => setActiveTab(index)}
                            />
                        ))}
                    </div>

                </div>

            </div>

            {/* ── Lightbox Modal ── */}
            {lightboxImg && (
                <div className="plants-lightbox-backdrop" onClick={() => setLightboxImg(null)}>
                    <div className="plants-lightbox-content" onClick={(e) => e.stopPropagation()}>
                        <button className="lightbox-close-btn" onClick={() => setLightboxImg(null)}>
                            <FiX />
                        </button>
                        <img src={lightboxImg} alt="Plant Full View" />
                    </div>
                </div>
            )}
        </section>
    );
};

export default OurPlantsShowcase;
