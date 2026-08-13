import React, { useEffect, useRef } from 'react';
import './AerospaceAbout.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const AeroAbout = () => {
    const sectionRef = useRef(null);
    const badgeRef = useRef(null);
    const titleRef = useRef(null);
    const para1Ref = useRef(null);
    const para2Ref = useRef(null);
    const imageRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // 1. Badge reveal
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

            // 2. Heading reveal with blur dissolve
            gsap.fromTo(titleRef.current,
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

            // 3. Paragraph 1 reveal
            gsap.fromTo(para1Ref.current,
                { autoAlpha: 0, y: 45, filter: 'blur(10px)' },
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

            // 4. Paragraph 2 reveal
            gsap.fromTo(para2Ref.current,
                { autoAlpha: 0, y: 45, filter: 'blur(10px)' },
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

            // 5. Right Image reveal
            gsap.fromTo(imageRef.current,
                { autoAlpha: 0, scale: 0.92, filter: 'blur(10px)' },
                {
                    autoAlpha: 1, scale: 1, filter: 'blur(0px)',
                    duration: 2.2,
                    ease: 'power3.out',
                    delay: 0.6,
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
        <section ref={sectionRef} className="aero-about-section">
            <div className="container">
                <div className="row align-items-center">
                    <div className="col-lg-6">
                        <div className="aero-about-content">
                            <div className="section-title">
                                {/* Pill Badge Tag */}
                                <div ref={badgeRef} className="aero-about-badge">
                                    <span className="aero-about-badge-dot" />
                                    JK Maini Global Aerospace
                                </div>

                                <h2 ref={titleRef} className="text-anime-style-3" data-cursor="-opaque">
                                    Our Aerospace Capabilities
                                </h2>
                                <p ref={para1Ref} className="about-raymond mt-3">
                                    With over two decades of aerospace expertise, JK Maini is a trusted name in precision-engineered components for global aerospace leaders. Backed by the legacy of Raymond Group and the innovation-led heritage of Maini, we deliver high-complexity, flight-critical parts with world-class quality, speed, and scale.
                                </p>
                                <p ref={para2Ref} className="about-raymond mt-3">
                                    From stator vanes and engine housings to flap tracks and fuel system assemblies, we engineer over 1200+ SKUs across complex engine, structural, and system components. Our 10,500 sq. m. aerospace facility in Bengaluru is built to meet the rigorous standards of global OEMs and Tier-1 suppliers.
                                </p>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div ref={imageRef} className="aero-about-image-wrap">
                            <img 
                                src="/images/aerospace-right.png" 
                                alt="Aerospace Capabilities" 
                                className="img-fluid rounded aero-img" 
                                style={{ width: '100%', objectFit: 'cover' }}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AeroAbout;