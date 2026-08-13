import React from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';
import { HiSparkles } from 'react-icons/hi';
import './LifeCtaSection.css';

const LifeCtaSection = () => {
    return (
        <section className="life-cta-section">
            <div className="container lcs-container">
                <div className="lcs-card">
                    {/* Background Decorative Glow */}
                    <div className="lcs-bg-glow" />

                    {/* Subtitle Badge Tag */}
                    <div className="lcs-badge">
                        <HiSparkles className="lcs-badge-icon" />
                        <span>Be the Next Voice.</span>
                    </div>

                    {/* Main Headline */}
                    <h2 className="lcs-headline">
                        Inspired by their stories? <span className="lcs-highlight">Now it's your turn.</span>
                    </h2>

                    <p className="lcs-description">
                        Join our passionate team at JK Maini and shape the future of precision engineering and innovation.
                    </p>

                    {/* CTA Button */}
                    <div className="lcs-btn-wrap">
                        <Link to="/career" className="lcs-apply-btn">
                            <span>Apply Now</span>
                            <FiArrowRight className="lcs-btn-arrow" />
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default LifeCtaSection;
