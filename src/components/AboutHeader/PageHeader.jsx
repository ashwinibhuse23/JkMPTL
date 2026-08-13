import React, { useState, useEffect, useRef } from 'react';
import './PageHeader.css';
import ButtonOne from '../ButtonOne/ButtonOne';
import { FaRegArrowAltCircleRight } from 'react-icons/fa';
import { FiChevronLeft, FiChevronRight, FiPause, FiPlay } from 'react-icons/fi';

const defaultSlides = [
    {
        id: 1,
        tabLabel: "POWERING INNOVATIONS",
        title: <>POWERING INNOVATIONS THAT<br />MOVE THE WORLD</>,
        desc: "Delivering the strength behind innovation and mobility.",
        bgVideo: "/images/17.webm",
        btnText: "Explore More",
        btnLink: "/about"
    },
    {
        id: 2,
        tabLabel: "PRECISION IN MOTION",
        title: <>PRECISION IN MOTION</>,
        desc: "Because every intricate detail drives performance forward.",
        bgVideo: "/images/18.webm",
        btnText: "Discover Verticals",
        btnLink: "/automotive"
    },
    {
        id: 3,
        tabLabel: "ENGINEERING TOMORROW",
        title: <>ENGINEERING TOMORROW,<br />ONE COMPONENT AT A TIME</>,
        desc: "Purposefully crafting the future with precision and intent.",
        bgVideo: "/images/19.webm",
        btnText: "View Facilities",
        btnLink: "/centres-of-excellence"
    },
    {
        id: 4,
        tabLabel: "HUMAN & MACHINE",
        title: <>IMAGINED BY MINDS,<br />PERFECTED BY MACHINES</>,
        desc: "When human expertise and advanced technology unite to achieve excellence.",
        bgVideo: "/images/20.webm",
        btnText: "Learn More",
        btnLink: "/about"
    }
];

const PageHeader = ({ 
    slides = defaultSlides,
    showTopSubtitle = false,
    subtitle,
    title,
    desc,
    bgImg,
    bgVideo,
    hideCarouselNav = false,
    children 
}) => {
    // Detect single slide mode if custom single props are supplied explicitly
    const isSingleMode = Boolean(
        title || bgImg || (bgVideo && bgVideo !== "/images/17.webm")
    );

    const activeSlides = isSingleMode ? [{
        id: 1,
        subtitle,
        title,
        desc,
        bgImg,
        bgVideo,
        children
    }] : slides;

    const [currentIndex, setCurrentIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const videoRefs = useRef([]);
    const slideCount = activeSlides.length;

    // Handle auto slide interval
    useEffect(() => {
        if (isSingleMode || isPaused || slideCount <= 1) return;

        const timer = setInterval(() => {
            setCurrentIndex((prevIndex) => (prevIndex + 1) % slideCount);
        }, 7000);

        return () => clearInterval(timer);
    }, [currentIndex, isPaused, slideCount, isSingleMode]);

    // Ensure current active video plays
    useEffect(() => {
        if (videoRefs.current[currentIndex]) {
            const activeVid = videoRefs.current[currentIndex];
            activeVid.currentTime = 0;
            activeVid.play().catch(() => { });
        }
    }, [currentIndex]);

    const handlePrev = () => {
        setCurrentIndex((prev) => (prev === 0 ? slideCount - 1 : prev - 1));
    };

    const handleNext = () => {
        setCurrentIndex((prev) => (prev + 1) % slideCount);
    };

    const handleDotClick = (index) => {
        setCurrentIndex(index);
    };

    const currentSlide = activeSlides[currentIndex] || activeSlides[0];

    return (
        <section
            className="page-header parallaxie"
            style={{
                backgroundImage: currentSlide.bgVideo ? 'none' : (currentSlide.bgImg ? `url(${currentSlide.bgImg})` : 'none')
            }}
        >
            {/* Background Videos (Layered with CSS crossfade) */}
            {!isSingleMode && activeSlides.map((slide, idx) => (
                slide.bgVideo && (
                    <video
                        key={slide.id || idx}
                        ref={(el) => (videoRefs.current[idx] = el)}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className={`page-header-video ${idx === currentIndex ? 'active' : ''}`}
                    >
                        <source src={slide.bgVideo} type="video/webm" />
                        <source src={slide.bgVideo} type="video/mp4" />
                    </video>
                )
            ))}

            {/* Single mode video fallback */}
            {isSingleMode && currentSlide.bgVideo && (
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="page-header-video active"
                >
                    <source src={currentSlide.bgVideo} type="video/webm" />
                    <source src={currentSlide.bgVideo} type="video/mp4" />
                </video>
            )}

            <div className="page-header-overlay"></div>

            <div className="container page-header-container">
                <div className="row">
                    <div className="col-lg-11 col-xl-10">
                        <div key={currentIndex} className="page-header-box animated-slide-content">
                            {showTopSubtitle && currentSlide.subtitle && (
                                <div className="page-header-subtitle hero-anim-subtitle">
                                    <span className="subtitle-dot"></span>
                                    <span>{currentSlide.subtitle}</span>
                                </div>
                            )}
                            {currentSlide.title && (
                                <h1 className="page-header-title hero-anim-title">
                                    {currentSlide.title}
                                </h1>
                            )}
                            {currentSlide.desc && (
                                <p className="page-header-desc hero-anim-desc">{currentSlide.desc}</p>
                            )}

                            {/* Slide Actions / Button */}
                            {currentSlide.children ? (
                                <div className="page-header-actions hero-anim-btn">
                                    {currentSlide.children}
                                </div>
                            ) : (
                                (currentSlide.btnText || children) && (
                                    <div className="page-header-actions hero-anim-btn">
                                        {currentSlide.btnText ? (
                                            <ButtonOne
                                                text={currentSlide.btnText}
                                                icon={currentSlide.btnIcon || <FaRegArrowAltCircleRight />}
                                                iconPosition="right"
                                                link={currentSlide.btnLink || "/about"}
                                                size="small"
                                            />
                                        ) : children}
                                    </div>
                                )
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Carousel Navigation Controls */}
            {!hideCarouselNav && !isSingleMode && slideCount > 1 && (
                <div className="carousel-controls-wrapper">
                    {/* Slide Navigation Tabs */}
                    <div className="carousel-nav-tabs">
                        {activeSlides.map((slide, idx) => (
                            <button
                                key={slide.id || idx}
                                className={`carousel-tab-item ${idx === currentIndex ? 'active' : ''}`}
                                onClick={() => handleDotClick(idx)}
                                aria-label={`Go to slide ${idx + 1}`}
                            >
                                <span className="tab-number">0{idx + 1}</span>
                                <span className="tab-label">{slide.tabLabel || slide.subtitle || `Slide ${idx + 1}`}</span>
                                {idx === currentIndex && !isPaused && (
                                    <span key={currentIndex} className="tab-progress-bar"></span>
                                )}
                            </button>
                        ))}
                    </div>


                </div>
            )}
        </section>
    );
};

export default PageHeader;