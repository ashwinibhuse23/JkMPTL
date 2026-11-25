import React from 'react';
import { FiArrowRight } from 'react-icons/fi';
import ButtonOne from '../ButtonOne/ButtonOne';
import './LifeCtaSection.css';

const LifeCtaSection = () => {
    return (
        <section className="life-cta-section">
            {/* Background image layer with subtle blur and contrast overlay */}
            <div className="lcs-bg-image" />
            <div className="lcs-bg-overlay" />

            <div className="lcs-container">
                <div className="lcs-content">
                    {/* Main Headline */}
                    <h2 className="lcs-headline">
                        <span className="lcs-headline-dark">Inspired by their stories?</span>{' '}
                        <span className="lcs-headline-turn">Now it’s your turn.</span>
                    </h2>

                    {/* Subtitle */}
                    <p className="lcs-description">
                        Join our passionate team at JK Maini and shape the future of precision engineering and innovation.
                    </p>

                    {/* CTA Button */}
                    <div className="lcs-btn-wrap">
                        <ButtonOne
                            text="Apply Now"
                            link="/careers"
                            icon={<FiArrowRight />}
                            iconPosition="right"
                            withIconBg={false}
                            className="lcs-cta-btn"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default LifeCtaSection;
