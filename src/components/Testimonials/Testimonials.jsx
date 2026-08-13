import React, { useState, useEffect, useCallback, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Testimonials.css';
import { FaQuoteLeft } from 'react-icons/fa';

gsap.registerPlugin(ScrollTrigger);

const TESTIMONIALS_DATA = [
    {
        id: 1,
        author: "Hrishikesh Kulkarni",
        designation: "VP of Global Operations",
        company: "Automotive OEM Solutions",
        avatar: "/images/testmonial/Hrishikesh Kulkarni.png",
        avatarBg: "linear-gradient(135deg, #e81c3d 0%, #b8102a 100%)",
        initials: "HK",
        quote: "JK Maini has consistently demonstrated a zero-defect mindset and a first-time-right approach values that perfectly align with our expectations at Valeo. Their marketing strength, backed by strong technical expertise and flexible manufacturing capabilities, enabled a seamless product launch within months. Even during critical moments, like the rapid six-week development of a new gear when a major supplier failed, JK Maini stood up to the occasion and delivered. Their state-of-the-art facility with single-piece flow and Industry 4.0 orientation further reflects their commitment to innovation and excellence. We see them as a strategic partner poised for global growth."
    },
    {
        id: 2,
        author: "Prasad Mantri",
        designation: "MD",
        company: "Aerospace & Industrial Systems",
        avatar: "/images/testmonial/Prasad mantri.png",
        avatarBg: "linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)",
        initials: "PM",
        quote: "Our relationship with JK Maini spans over 25 years, beginning with small orders and evolving into a strategic partnership that now supports a significant portion of our flywheel business. Their consistent quality, reliability, and timely delivery have been instrumental in our growth from just-in-time to well-in-time operations. Ring Plus Aqua's starter gears have been a key enabler in expanding both our domestic and export offerings. Their service has set a benchmark in our industry, and we look forward to continuing this trusted collaboration as they enter an exciting new chapter of growth."
    },
    {
        id: 3,
        author: "Girish DM",
        designation: "VP",
        company: "Heavy Equipment Manufacturing",
        avatar: "/images/testmonial/Girish DM.png",
        avatarBg: "linear-gradient(135deg, #059669 0%, #047857 100%)",
        initials: "GD",
        quote: "Our journey with JK Maini spans over two and a half decades, and it has been nothing short of outstanding. From supplying critical components to Volvo's global engine plants across Europe, the U.S., Brazil, and India, to consistently delivering excellence in new product development and quality, JK Maini has proven to be a trusted and forward-thinking partner. What sets them apart is their deep alignment with Volvo's core values, especially safety and quality. Their commitment to sustainability, adoption of Industry 4.0 practices, and world-class manufacturing infrastructure gives us immense confidence in scaling this partnership further."
    },
    {
        id: 4,
        author: "Angelo Bona",
        designation: "GM and Board Member",
        company: "European Mobility Group",
        avatar: "/images/testmonial/Angelo Bona.png",
        avatarBg: "linear-gradient(135deg, #7c3aed 0%, #6d28d9 100%)",
        initials: "AB",
        quote: "Despite being a relatively new partner, we've always felt like a priority with JK Maini. The level of attention, collaboration, and commitment shown by their team, from traveling across Europe to understand our needs, to aligning with our vision in India reflects the spirit of true partnership. The recent expansion, executed in just seven months, and their readiness to seize emerging market opportunities further highlights their agility and growth mindset. We deeply value this relationship and look forward to growing together on a global scale."
    },
    {
        id: 5,
        author: "Carlos Debbe",
        designation: "Business Partner",
        company: "Central America",
        avatar: "/images/testmonial/Carlos Debbe.jpg",
        avatarBg: "linear-gradient(135deg, #d97706 0%, #b45309 100%)",
        initials: "CD",
        quote: "After using JK Files for several years now, I've found their professional and positive approach to any requirements outstanding, with the product always meeting specifications and dimensions. I would recommend JK Files & Engineering Ltd. as a first-class Hand Tools supplier to anyone."
    },
    {
        id: 6,
        author: "Rakesh Gupta",
        designation: "Business Partner",
        company: "India",
        avatar: "/images/testmonial/Rakesh gupta.jpg",
        avatarBg: "linear-gradient(135deg, #dc2626 0%, #991b1b 100%)",
        initials: "RG",
        quote: "Despite the challenging environment due to COVID-19, the JK team was always ready to help us by visiting our premises whenever we needed them. We sincerely thank you for your kind support. I look forward to many more years of successful cooperation between us."
    },
    {
        id: 7,
        author: "Robert Maroday",
        designation: "Business Partner",
        company: "Central America",
        avatar: "/images/testmonial/Robert Maroday.jpg",
        avatarBg: "linear-gradient(135deg, #0284c7 0%, #0369a1 100%)",
        initials: "RM",
        quote: "We developed a great partnership with J.K. Files over the past 40 years. JK Files quality products & services has helped us in growing our business in Latin Americas. I truly admire our long-standing business partnership."
    },
    {
        id: 8,
        author: "Sachin Kulkarni",
        designation: "Executive Director Corporate Procurement",
        company: "Skoda Auto Volkswagen India",
        avatar: "/images/testmonial/Sachin Kulkarni.png",
        avatarBg: "linear-gradient(135deg, #4f46e5 0%, #3730a3 100%)",
        initials: "SK",
        quote: "JK Maini Precision Technology limited (JKMPTL) rose to the occasion when we faced a critical global supply disruption. In just six weeks, they developed and delivered over 100,000 high-quality parts, helping avert a potential loss of 500,000 cars across Volkswagen Group brands. Their agility, precision, and global readiness truly reflect the strength of India's supplier ecosystem."
    },
    {
        id: 9,
        author: "Shrirang Tambe",
        designation: "Head Strategic Purchasing",
        company: "MTU India",
        avatar: "/images/testmonial/Shrirang tambe.png",
        avatarBg: "linear-gradient(135deg, #0891b2 0%, #0e7490 100%)",
        initials: "ST",
        quote: "JKMPTL has been a trusted partner for over 25 years. Their consistent quality, reliability, and timely delivery have played a key role in scaling our flywheel business and setting industry benchmarks. We value this partnership and look forward to future growth together."
    },
    {
        id: 10,
        author: "Kalpesh Shah",
        designation: "Business Partner",
        company: "Africa",
        avatar: "/images/testmonial/kalpesh shah.jpg",
        avatarBg: "linear-gradient(135deg, #ca8a04 0%, #854d0e 100%)",
        initials: "KS",
        quote: "I wanted to take this opportunity to thank the team at JK Files for their fantastic work. JK team has always demonstrated great professionalism while performing the job. I would especially like to emphasize on the quality, timeliness, accuracy, marketing efforts, and enthusiasm of the team. Our success has been based on our cherished partnership from the very beginning. This association with JK Files is precious for us and we look forward to work together in the coming years ahead."
    },
    {
        id: 11,
        author: "Milan Patel",
        designation: "Business Partner",
        company: "",
        avatar: "/images/testmonial/milan-patel.png",
        avatarBg: "linear-gradient(135deg, #16a34a 0%, #15803d 100%)",
        initials: "MP",
        quote: "We have been associated with JK Files for almost 35 years now. All JK products be it Files or Drills, Cutting Wheels or Power Tool Machines, they are the best in their category and offer real value for money. Also the team attached to us is very helpful and responsive. It is rare that we had to speak to anyone else but the JK team for any kind of resolution or help. I feel proud of being associated with them for such a long time and wish them all the best for a great future ahead."
    },
    {
        id: 12,
        author: "Nitin Shah",
        designation: "Business Partner",
        company: "India",
        avatar: "/images/testmonial/nitin-shah.png",
        avatarBg: "linear-gradient(135deg, #9333ea 0%, #7e22ce 100%)",
        initials: "NS",
        quote: "We have been associated with JK Files for many years now. Have worked on several projects together, the JK Files team has time and again proven themselves to be innovative, professional, and extremely thorough with their knowledge of Files and Tools. And all combined with their agility, the JK team is always a pleasure to deal with."
    },
    {
        id: 13,
        author: "Sudhir Bhasin",
        designation: "Director",
        company: "Rockfort Trading Co. L.L.C, Middle East",
        avatar: "/images/testmonial/sudhir-bhasin.png",
        avatarBg: "linear-gradient(135deg, #e11d48 0%, #be123c 100%)",
        initials: "SB",
        quote: "For over 40 years, we've proudly partnered with JK Maini in the Middle East. Their reliable service, excellent products, and supportive team have consistently made them a trusted collaborator. We look forward to continuing this successful relationship for many years to come."
    }
];

const SLOTS = 4;

const Testimonials = () => {
    const [activeIndex, setActiveIndex] = useState(0);

    // GSAP refs
    const sectionRef    = useRef(null);
    const tagRef        = useRef(null);
    const titleRef      = useRef(null);
    const underlineRef  = useRef(null);
    const arcRef        = useRef(null);
    const quoteRef      = useRef(null);

    const total = TESTIMONIALS_DATA.length;

    const handleNext = useCallback(() => {
        setActiveIndex((prev) => (prev + 1) % total);
    }, [total]);

    const handlePrev = useCallback(() => {
        setActiveIndex((prev) => (prev - 1 + total) % total);
    }, [total]);

    // Auto-rotate
    useEffect(() => {
        const timer = setInterval(handleNext, 4500);
        return () => clearInterval(timer);
    }, [handleNext]);

    // ── GSAP ScrollTrigger entrance (very slow, cinematic) ──
    useEffect(() => {
        const ctx = gsap.context(() => {

            // 1. Tag pill — fades up + subtle scale
            gsap.fromTo(tagRef.current,
                { autoAlpha: 0, y: 40, scale: 0.82 },
                {
                    autoAlpha: 1, y: 0, scale: 1,
                    duration: 1.6,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 82%',
                        once: true,
                    },
                }
            );

            // 2. Main heading — slow glide up
            gsap.fromTo(titleRef.current,
                { autoAlpha: 0, y: 60 },
                {
                    autoAlpha: 1, y: 0,
                    duration: 1.8,
                    ease: 'power3.out',
                    delay: 0.28,
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 82%',
                        once: true,
                    },
                }
            );

            // 3. Red underline — grows width from 0
            gsap.fromTo(underlineRef.current,
                { autoAlpha: 0, scaleX: 0, transformOrigin: 'center center' },
                {
                    autoAlpha: 1, scaleX: 1,
                    duration: 1.4,
                    ease: 'power4.out',
                    delay: 0.55,
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 82%',
                        once: true,
                    },
                }
            );

            // 4. Left arc panel — slides in from left
            gsap.fromTo(arcRef.current,
                { autoAlpha: 0, x: -80 },
                {
                    autoAlpha: 1, x: 0,
                    duration: 2.0,
                    ease: 'power3.out',
                    delay: 0.55,
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 82%',
                        once: true,
                    },
                }
            );

            // 5. Right quote panel — slides in from right
            gsap.fromTo(quoteRef.current,
                { autoAlpha: 0, x: 80 },
                {
                    autoAlpha: 1, x: 0,
                    duration: 2.0,
                    ease: 'power3.out',
                    delay: 0.8,
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: 'top 82%',
                        once: true,
                    },
                }
            );

        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const activeItem = TESTIMONIALS_DATA[activeIndex];

    // Build 4 visible slots
    const slotIndexForActive = activeIndex % SLOTS;
    const windowStart = (activeIndex - slotIndexForActive + total) % total;

    const visibleSlots = [0, 1, 2, 3].map((slotOffset) => {
        const itemIndex = (windowStart + slotOffset) % total;
        const item = TESTIMONIALS_DATA[itemIndex];
        const t = 0.05 + (slotOffset / 3) * 0.90;
        const invT = 1 - t;
        const b0 = invT * invT;
        const b1 = 2 * invT * t;
        const b2 = t * t;
        const cX = b0 * 210 + b1 * 130 + b2 * 210;
        const cY = b0 * 45  + b1 * 255 + b2 * 465;
        return {
            slotOffset, itemIndex, item,
            isActive: itemIndex === activeIndex,
            topPercent: (cY / 500) * 100,
            cX,
        };
    });

    return (
        <section className="testimonials-section" id="testimonials" ref={sectionRef}>

            {/* Background decorative SVG */}
            <svg className="testimonials-bg-svg" viewBox="0 0 1440 600" preserveAspectRatio="none" aria-hidden="true">
                <defs>
                    <pattern id="testimonials-full-dot-grid" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                        <circle cx="2" cy="2" r="0.9" fill="#cbd5e1" opacity="0.55" />
                    </pattern>
                    <radialGradient id="testi-left-glow" cx="0%" cy="50%" r="50%">
                        <stop offset="0%" stopColor="#e81c3d" stopOpacity="0.04" />
                        <stop offset="100%" stopColor="#e81c3d" stopOpacity="0" />
                    </radialGradient>
                    <radialGradient id="testi-right-glow" cx="100%" cy="40%" r="50%">
                        <stop offset="0%" stopColor="#e81c3d" stopOpacity="0.04" />
                        <stop offset="100%" stopColor="#e81c3d" stopOpacity="0" />
                    </radialGradient>
                </defs>
                <rect width="100%" height="100%" fill="url(#testimonials-full-dot-grid)" opacity="0.75" />
                <rect width="450" height="600" x="-100" y="0" fill="url(#testi-left-glow)" />
                <rect width="450" height="600" x="1090" y="0" fill="url(#testi-right-glow)" />
            </svg>

            <div className="testimonials-container">

                {/* Header */}
                <div className="testimonials-header">
                    <div className="testimonials-tag" ref={tagRef}>
                        <span className="tag-dot"></span>
                        <span className="tag-text">Our Clients Testimonials</span>
                    </div>
                    <h2 className="testimonials-main-title" ref={titleRef}>
                        What Customers say about our services
                    </h2>
                    <div className="title-underline" ref={underlineRef}></div>
                </div>

                {/* Main layout */}
                <div className="testimonials-content-layout">

                    {/* ── LEFT: Vertical arc navigator ── */}
                    <div className="testimonials-arc-container" ref={arcRef}>
                        <svg className="arc-line-svg" viewBox="0 0 420 500" preserveAspectRatio="none">
                            <path
                                d="M 210,20 Q 130,255 210,480"
                                fill="none"
                                stroke="#cbd5e1"
                                strokeWidth="2"
                                strokeDasharray="6 5"
                            />
                        </svg>

                        <div className="reviewers-list">
                            {visibleSlots.map(({ slotOffset, itemIndex, item, isActive, topPercent, cX }) => (
                                <div
                                    key={`${item.id}-${slotOffset}`}
                                    className={`reviewer-item${isActive ? ' active-reviewer' : ''}`}
                                    style={{ top: `${topPercent}%`, left: `${cX}px` }}
                                    onClick={() => setActiveIndex(itemIndex)}
                                    role="button"
                                    tabIndex={0}
                                    aria-label={`Select testimonial by ${item.author}`}
                                    onKeyDown={(e) => e.key === 'Enter' && setActiveIndex(itemIndex)}
                                >
                                    <div className="reviewer-avatar-wrapper">
                                        {item.avatar ? (
                                            <img
                                                src={item.avatar}
                                                alt={item.author}
                                                className="reviewer-avatar-img"
                                                onError={(e) => {
                                                    e.target.style.display = 'none';
                                                    if (e.target.nextSibling) e.target.nextSibling.style.display = 'flex';
                                                }}
                                            />
                                        ) : null}
                                        <div
                                            className="reviewer-avatar-fallback"
                                            style={{ background: item.avatarBg, display: item.avatar ? 'none' : 'flex' }}
                                        >
                                            {item.initials}
                                        </div>
                                    </div>
                                    <div className="reviewer-meta">
                                        <h4 className="reviewer-name">{item.author}</h4>
                                        <p className="reviewer-short-role">{item.company}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* ── RIGHT: Quote display ── */}
                    <div className="testimonials-quote-container" ref={quoteRef}>
                        <div className="quote-icon-badge">
                            <FaQuoteLeft />
                        </div>
                        <div className="quote-body-wrapper" key={activeItem.id}>
                            <p className="quote-text">
                                {activeItem.quote}
                            </p>
                            <div className="quote-client-info">
                                <h4 className="client-author-name">{activeItem.author}</h4>
                                <p className="client-author-role">
                                    <span className="role-title">{activeItem.designation}</span>
                                    {activeItem.company && (
                                        <span className="role-company"> | {activeItem.company}</span>
                                    )}
                                </p>
                            </div>
                        </div>
                    </div>

                </div>

            </div>
        </section>
    );
};

export default Testimonials;
