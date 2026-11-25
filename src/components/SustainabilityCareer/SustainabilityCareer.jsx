import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';
import './SustainabilityCareer.css';
import { FiArrowRight } from 'react-icons/fi';

gsap.registerPlugin(ScrollTrigger);

const SustainabilityCareer = () => {
    const sectionRef  = useRef(null);
    const leftRef     = useRef(null);
    const card1Ref    = useRef(null);
    const card2Ref    = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 80%',
                    once: true,
                }
            });

            tl.fromTo(leftRef.current,
                { autoAlpha: 0, x: -40 },
                { autoAlpha: 1, x: 0, duration: 1.4, ease: 'power3.out' }
            )
            .fromTo(card1Ref.current,
                { autoAlpha: 0, y: 50, scale: 0.96 },
                { autoAlpha: 1, y: 0, scale: 1, duration: 1.4, ease: 'power3.out' },
                '-=1.0'
            )
            .fromTo(card2Ref.current,
                { autoAlpha: 0, y: 50, scale: 0.96 },
                { autoAlpha: 1, y: 0, scale: 1, duration: 1.4, ease: 'power3.out' },
                '-=1.1'
            );

        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section className="purpose-culture-section" id="purpose-careers" ref={sectionRef}>
            <div className="pc-container">
                
                {/* Main White Showcase Container Card */}
                <div className="pc-card-box">

                    {/* ── LEFT COLUMN: News / Purpose Spotlight ── */}
                    <div className="pc-left-spotlight" ref={leftRef}>
                        




                        {/* Tag Pill matching site theme */}
                        <div className="pc-tag-pill">
                            <span className="tag-dot"></span>
                            <span className="tag-text">Explore More</span>
                        </div>

                        {/* Main 5-Line Title */}
                        <h2 className="pc-spotlight-title">
                            DISCOVER HOW WE ENGINEER <br />
                            A BETTER TOMORROW THROUGH <br />
                            SUSTAINABLE PRACTICES, CAREERS, <br />
                            & STORIES THAT INSPIRE <br />
                            INNOVATION.
                        </h2>

                     

                    </div>

                    {/* ── MIDDLE CARD: Sustainable Engineering ── */}
                    <div className="pc-feature-card pc-card-sustainability" ref={card1Ref}>
                        {/* Background Image */}
                        <img
                            src="/images/sustainability.jpeg"
                            alt="Sustainable Engineering"
                            className="pc-card-bg-img"
                        />
                        <div className="pc-card-overlay"></div>





                        {/* Bottom Info & Action */}
                        <div className="pc-card-bottom">
                            <div className="pc-card-text-wrap">
                                <h3 className="pc-card-title">Sustainable Engineering</h3>
                                <p className="pc-card-subtext">Cutting-edge solutions for a cleaner, better tomorrow.</p>
                            </div>
                            <Link to="/sustainability" className="pc-arrow-btn pc-red-btn" aria-label="Explore Sustainable Engineering">
                                <FiArrowRight />
                            </Link>
                        </div>
                    </div>

                    {/* ── RIGHT CARD: People & Culture ── */}
                    <div className="pc-feature-card pc-card-culture" ref={card2Ref}>
                        {/* Background Image */}
                        <img
                            src="/images/career.jpeg"
                            alt="People and Culture"
                            className="pc-card-bg-img"
                        />
                        <div className="pc-card-overlay"></div>





                        {/* Bottom Info & Action */}
                        <div className="pc-card-bottom">
                            <div className="pc-card-text-wrap">
                                <h3 className="pc-card-title">People & Culture</h3>
                                <p className="pc-card-subtext">Our people drive innovation, growth, and impact.</p>
                            </div>
                            <a href="/careers" className="pc-arrow-btn pc-white-btn" aria-label="Explore People and Culture">
                                <FiArrowRight />
                            </a>
                        </div>
                    </div>

                </div>

            </div>
        </section>
    );
};

export default SustainabilityCareer;
