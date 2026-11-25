import React, { useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/AboutHeader/PageHeader';
import ButtonOne from '../components/ButtonOne/ButtonOne';

import { FiArrowRight } from 'react-icons/fi';
import careersData from '../data/careersData';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './CareersPage.css';

gsap.registerPlugin(ScrollTrigger);

const CareersPage = () => {
    // GSAP Animation Refs
    const introSectionRef = useRef(null);
    const introHeadingRef = useRef(null);
    const introParaRef = useRef(null);

    const openingsSectionRef = useRef(null);
    const openingsBadgeRef = useRef(null);
    const ctaCardRef = useRef(null);
    const listingsRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // ── 1. Intro Section (Dream Big. Work Bold. Join Us) ──
            gsap.fromTo(
                introHeadingRef.current,
                { autoAlpha: 0, y: 70 },
                {
                    autoAlpha: 1,
                    y: 0,
                    duration: 2.4,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: introSectionRef.current,
                        start: 'top 88%',
                        once: true,
                    },
                }
            );

            gsap.fromTo(
                introParaRef.current,
                { autoAlpha: 0, y: 50 },
                {
                    autoAlpha: 1,
                    y: 0,
                    duration: 2.6,
                    ease: 'power2.out',
                    delay: 0.4,
                    scrollTrigger: {
                        trigger: introSectionRef.current,
                        start: 'top 88%',
                        once: true,
                    },
                }
            );

            // ── 2. Current Openings Section ──
            gsap.fromTo(
                openingsBadgeRef.current,
                { autoAlpha: 0, y: 45, scale: 0.86 },
                {
                    autoAlpha: 1,
                    y: 0,
                    scale: 1,
                    duration: 2.2,
                    ease: 'power2.out',
                    scrollTrigger: {
                        trigger: openingsSectionRef.current,
                        start: 'top 85%',
                        once: true,
                    },
                }
            );

            if (ctaCardRef.current) {
                gsap.fromTo(
                    ctaCardRef.current,
                    { autoAlpha: 0, y: 65, x: -30 },
                    {
                        autoAlpha: 1,
                        y: 0,
                        x: 0,
                        duration: 2.5,
                        ease: 'power2.out',
                        delay: 0.35,
                        scrollTrigger: {
                            trigger: openingsSectionRef.current,
                            start: 'top 82%',
                            once: true,
                        },
                    }
                );
            }

            if (listingsRef.current) {
                const jobRows = listingsRef.current.querySelectorAll('.co-job-row');
                if (jobRows.length > 0) {
                    gsap.fromTo(
                        jobRows,
                        { autoAlpha: 0, y: 55 },
                        {
                            autoAlpha: 1,
                            y: 0,
                            duration: 2.0,
                            stagger: 0.28,
                            ease: 'power2.out',
                            delay: 0.5,
                            scrollTrigger: {
                                trigger: openingsSectionRef.current,
                                start: 'top 82%',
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
        <div className="career-page-wrapper">

            <PageHeader
                title={<>BUILD THE FUTURE WITH US</>}
                desc={<>Join a legacy of innovation, precision, & purpose<br />in advanced manufacturing.</>}
                bgImg="/images/career-banner.png"
            >
                <div className="aip-hero-children">

                    <ButtonOne
                        text="About Us"
                        icon={<FiArrowRight />}
                        iconPosition="right"
                        link="#"
                        size="small"
                    />
                </div>
            </PageHeader>

            {/* ── Intro Section ── */}
            <section className="career-intro-section" ref={introSectionRef}>
                <div className="career-intro-container">
                    <h2 className="career-intro-heading" ref={introHeadingRef}>
                        Dream Big. Work Bold. Join Us
                    </h2>
                    <p className="career-intro-para" ref={introParaRef}>
                        At JK Maini, we believe in empowering our people to grow, innovate, and make a difference.
                        Explore our current openings and see what our employees have to say about working with us!
                    </p>
                </div>
            </section>

            {/* ── Current Openings Section ── */}
            <section className="co-section" id="openings" ref={openingsSectionRef}>
                <div className="co-container">

                    {/* Badge + Heading */}
                    <div className="co-header">
                        <span className="co-badge" ref={openingsBadgeRef}>
                            <span className="co-badge-dot"></span>
                            Current Openings
                        </span>

                    </div>

                    {/* Two-column layout */}
                    <div className="co-body">

                        {/* Left — CTA card */}
                        <div className="co-cta-card" ref={ctaCardRef}>
                            <img src="/images/careers-showcase.png" alt="Work with us" className="co-cta-img" />
                            <div className="co-cta-overlay">
                                <h3 className="co-cta-title">Do you want to<br />work with us?</h3>
                                <p className="co-cta-sub">Join a team driven by precision, innovation, and purpose in advanced manufacturing.</p>
                                <ButtonOne
                                    text="Contact Us"
                                    icon={<FiArrowRight />}
                                    iconPosition="right"
                                    link="mailto:careers@jkmaini.com"
                                    size="small"
                                    className="co-cta-button"
                                />
                            </div>
                        </div>

                        {/* Right — Job listings */}
                        <div className="co-listings" ref={listingsRef}>
                            {careersData.map((job) => (
                                <div className="co-job-row" key={job.id}>
                                    <div className="co-job-left">
                                        <span className="co-job-type">{job.type}</span>
                                        <Link to={`/careers/${job.id}`} className="co-job-title-link">
                                            <h4 className="co-job-title">{job.shortTitle || job.title}</h4>
                                        </Link>
                                    </div>
                                    <div className="co-job-mid">
                                        <span className="co-job-location">
                                            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z" /><circle cx="12" cy="10" r="3" /></svg>
                                            {job.location}
                                        </span>
                                        <p className="co-job-desc">{job.desc}</p>
                                    </div>
                                    <Link to={`/careers/${job.id}`} className="co-job-more">
                                        Apply Now <FiArrowRight />
                                    </Link>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default CareersPage;
