import React, { useEffect, useRef } from 'react';
import './OurClients.css';

const CLIENT_LOGOS = [
    { name: 'Daimler', src: '/images/automobile/Daimler.png' },
    { name: 'Danfoss', src: '/images/automobile/Danfoss.png' },
    { name: 'Ford', src: '/images/automobile/ford.png' },
    { name: 'Honda', src: '/images/automobile/Honda.png' },
    { name: 'Hyundai', src: '/images/automobile/hyundai.png' },
    { name: 'JCB', src: '/images/automobile/JCB.png' },
    { name: 'KIA', src: '/images/automobile/KIA.png' },
    { name: 'Mahindra', src: '/images/automobile/mahindra.png' },
    { name: 'Audi', src: '/images/automobile/Audi.png' },
    { name: 'BMW', src: '/images/automobile/BMW.png' },
    { name: 'Bosch', src: '/images/automobile/BOSCH.png' },
    { name: 'BorgWarner', src: '/images/automobile/BorgWarner.png' },
    { name: 'Caterpillar', src: '/images/automobile/CAT.png' },
    { name: 'Maruti Suzuki', src: '/images/automobile/maruti-suzuki.png' },
    { name: 'Mercedes-Benz', src: '/images/automobile/mercedes.png' },
    { name: 'Nissan', src: '/images/automobile/Nissan.png' },
    { name: 'Porsche', src: '/images/automobile/porsche.png' },
    { name: 'Tata', src: '/images/automobile/Tata.png' },
    { name: 'Toyota', src: '/images/automobile/toyota.png' },
    { name: 'Volkswagen', src: '/images/automobile/volkswagen.png' },
    { name: 'Volvo', src: '/images/automobile/volvo.png' },
    { name: 'Cummins', src: '/images/automobile/cummins.png' },
    { name: 'Ashok Leyland', src: '/images/automobile/ashok-layland.png' },
    { name: 'BharatBenz', src: '/images/automobile/bharat-benz.png' },
    { name: 'Deutz', src: '/images/automobile/DEUTZ.png' },
    { name: 'Eicher', src: '/images/automobile/Eicher.png' },
    { name: 'Generac', src: '/images/automobile/Generac.png' },
    { name: 'Valeo', src: '/images/automobile/valeo.png' },
    { name: 'Yanmar', src: '/images/automobile/yanmar.png' }
];

const OurClients = () => {
    // Duplicate logos for seamless 60fps infinite marquee loop
    const marqueeLogos = [...CLIENT_LOGOS, ...CLIENT_LOGOS];

    const sectionRef = useRef(null);

    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    section.classList.add('oc-animate-in');
                    observer.unobserve(section);
                }
            },
            { threshold: 0.12 }
        );

        observer.observe(section);
        return () => observer.disconnect();
    }, []);

    return (
        <section className="our-clients-section" id="our-clients" ref={sectionRef}>


            <div className="our-clients-container">
                
                {/* Header Tag & Heading */}
                <div className="our-clients-header">
                    <div className="our-clients-tag">
                        <span className="tag-dot"></span>
                        <span className="tag-text">Our Clients</span>
                    </div>
                    <h2 className="our-clients-heading">
                        Meet Our Global Clients
                    </h2>
                </div>

                {/* Marquee Slider */}
                <div className="marquee-wrapper oc-marquee-reveal">
                    <div className="marquee-fade-left"></div>
                    <div className="marquee-fade-right"></div>
                    
                    <div className="marquee-track">
                        {marqueeLogos.map((client, index) => (
                            <div key={`${client.name}-${index}`} className="marquee-logo-item">
                                <div className="logo-card">
                                    <img 
                                        src={client.src} 
                                        alt={client.name} 
                                        className="client-logo-img" 
                                        loading="lazy"
                                    />
                                    <span className="logo-shimmer"></span>
                                </div>
                                <span className="logo-divider"></span>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
};

export default OurClients;
