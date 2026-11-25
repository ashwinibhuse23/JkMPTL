import React, { useState, useEffect } from 'react';
import { FiX, FiArrowRight, FiChevronDown, FiCheckCircle } from 'react-icons/fi';
import './PartnerModal.css';

const INDUSTRY_OPTIONS = [
    'Select Industry',
    'Aerospace & Defense',
    'Automotive & EV',
    'Industrial & Precision Engineering',
    'Clean Energy & Sustainability',
    'Tools & Hardware',
    'Heavy Machinery',
    'Other'
];

const PartnerModal = ({
    isOpen,
    onClose,
    title = 'Partner With Us for a Sustainable Future',
    subtitle = "Tell us what you're building & we'll show you how to get there, faster and smarter. Response guaranteed within 24 hours."
}) => {
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        company: '',
        email: '',
        phone: '',
        industry: '',
        message: '',
        consent: false
    });

    const [isSubmitted, setIsSubmitted] = useState(false);
    const [errors, setErrors] = useState({});

    // Close modal on Escape key press & prevent background scroll
    useEffect(() => {
        if (!isOpen) return;

        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                onClose();
            }
        };

        const originalOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', handleKeyDown);

        return () => {
            document.body.style.overflow = originalOverflow;
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));

        if (errors[name]) {
            setErrors((prev) => ({ ...prev, [name]: null }));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Basic validation
        const newErrors = {};
        if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
        if (!formData.email.trim()) {
            newErrors.email = 'Email address is required';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email';
        }
        if (!formData.consent) {
            newErrors.consent = 'Please accept data processing consent';
        }

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        // Simulate successful submission
        setIsSubmitted(true);
    };

    const handleReset = () => {
        setIsSubmitted(false);
        setFormData({
            firstName: '',
            lastName: '',
            company: '',
            email: '',
            phone: '',
            industry: '',
            message: '',
            consent: false
        });
        setErrors({});
        onClose();
    };

    return (
        <div className="partner-modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
            <div
                className="partner-modal-container"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Close Button */}
                <button
                    type="button"
                    className="partner-modal-close"
                    onClick={onClose}
                    aria-label="Close modal"
                >
                    <FiX size={20} />
                </button>

                {isSubmitted ? (
                    <div className="partner-modal-success">
                        <div className="success-icon-wrap">
                            <FiCheckCircle size={56} className="success-icon" />
                        </div>
                        <h3 className="success-title">Thank You for Connecting!</h3>
                        <p className="success-desc">
                            We've received your request for <strong>{formData.company || 'your project'}</strong>. 
                            Our sustainability & precision engineering specialists will connect with you within 24 hours.
                        </p>
                        <button
                            type="button"
                            className="partner-modal-submit-btn"
                            onClick={handleReset}
                        >
                            <span>Close Window</span>
                            <span className="submit-icon-circle">
                                <FiArrowRight size={16} />
                            </span>
                        </button>
                    </div>
                ) : (
                    <>
                        {/* Header */}
                        <div className="partner-modal-header">
                            <h2 className="partner-modal-title">{title}</h2>
                            <p className="partner-modal-subtitle">{subtitle}</p>
                        </div>

                        {/* Form */}
                        <form className="partner-modal-form" onSubmit={handleSubmit} noValidate>
                            {/* Row 1: First Name & Last Name */}
                            <div className="partner-form-row">
                                <div className="partner-form-group">
                                    <input
                                        type="text"
                                        name="firstName"
                                        value={formData.firstName}
                                        onChange={handleChange}
                                        placeholder="First Name"
                                        className={`partner-form-input ${errors.firstName ? 'has-error' : ''}`}
                                    />
                                    {errors.firstName && <span className="partner-form-error">{errors.firstName}</span>}
                                </div>
                                <div className="partner-form-group">
                                    <input
                                        type="text"
                                        name="lastName"
                                        value={formData.lastName}
                                        onChange={handleChange}
                                        placeholder="Last Name"
                                        className="partner-form-input"
                                    />
                                </div>
                            </div>

                            {/* Row 2: Company & Email */}
                            <div className="partner-form-row">
                                <div className="partner-form-group">
                                    <input
                                        type="text"
                                        name="company"
                                        value={formData.company}
                                        onChange={handleChange}
                                        placeholder="Company"
                                        className="partner-form-input"
                                    />
                                </div>
                                <div className="partner-form-group">
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="Email Address"
                                        className={`partner-form-input ${errors.email ? 'has-error' : ''}`}
                                    />
                                    {errors.email && <span className="partner-form-error">{errors.email}</span>}
                                </div>
                            </div>

                            {/* Row 3: Phone No. & Select Industry */}
                            <div className="partner-form-row">
                                <div className="partner-form-group">
                                    <input
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="Phone No."
                                        className="partner-form-input"
                                    />
                                </div>
                                <div className="partner-form-group partner-select-wrapper">
                                    <select
                                        name="industry"
                                        value={formData.industry}
                                        onChange={handleChange}
                                        className={`partner-form-input partner-form-select ${!formData.industry ? 'placeholder-color' : ''}`}
                                    >
                                        {INDUSTRY_OPTIONS.map((opt, idx) => (
                                            <option key={idx} value={idx === 0 ? '' : opt} disabled={idx === 0}>
                                                {opt}
                                            </option>
                                        ))}
                                    </select>
                                    <FiChevronDown className="partner-select-arrow" />
                                </div>
                            </div>

                            {/* Row 4: Message / Inquiry */}
                            <div className="partner-form-group partner-form-group-full">
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="I want to know more about"
                                    rows="2"
                                    className="partner-form-input partner-form-textarea"
                                />
                            </div>

                            {/* Checkbox Consent */}
                            <div className="partner-form-consent">
                                <label className="partner-checkbox-label">
                                    <input
                                        type="checkbox"
                                        name="consent"
                                        checked={formData.consent}
                                        onChange={handleChange}
                                        className="partner-checkbox-input"
                                    />
                                    <span className="partner-checkbox-custom" />
                                    <span className="partner-consent-text">
                                        By checking this box, I consent to the processing of my personal data in accordance with Section 4 (1)(a) of the Digital Personal Data Protection Act 2023, for the purposes outlined in the Privacy Policy. I have also read and agreed to the <a href="/privacy-policy" target="_blank" rel="noopener noreferrer" className="partner-privacy-link">Privacy Policy. *</a>
                                    </span>
                                </label>
                                {errors.consent && <span className="partner-form-error consent-error">{errors.consent}</span>}
                            </div>

                            {/* Submit Button */}
                            <div className="partner-form-actions">
                                <button type="submit" className="partner-modal-submit-btn">
                                    <span className="submit-text">Submit</span>
                                    <span className="submit-icon-circle">
                                        <FiArrowRight size={17} />
                                    </span>
                                </button>
                            </div>
                        </form>
                    </>
                )}
            </div>
        </div>
    );
};

export default PartnerModal;
