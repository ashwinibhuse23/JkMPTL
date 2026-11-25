import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import careersData from '../data/careersData';
import ButtonOne from '../components/ButtonOne/ButtonOne';
import {
    FiMapPin,
    FiClock,
    FiAward,
    FiArrowLeft,
    FiArrowRight,
    FiCheckCircle,
    FiChevronRight,
    FiCalendar
} from 'react-icons/fi';
import './JobDetailsPage.css';

const JobDetailsPage = () => {
    const { id } = useParams();
    const [job, setJob] = useState(null);
    const [fileName, setFileName] = useState('');
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        education: '',
        coverLetter: '',
        resume: null
    });

    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'smooth' });

        const currentJob = careersData.find(j => j.id === id) || careersData[0];
        setJob(currentJob);
        setIsSubmitted(false);

        if (currentJob) {
            document.title = `${currentJob.title} | Careers at JK Maini`;
        }
    }, [id]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setFileName(file.name);
            setFormData(prev => ({ ...prev, resume: file }));
        } else {
            setFileName('');
            setFormData(prev => ({ ...prev, resume: null }));
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Simulate application submission
        setTimeout(() => {
            setIsSubmitting(false);
            setIsSubmitted(true);
        }, 800);
    };

    if (!job) {
        return null;
    }

    // Filter other openings for the quick switcher
    const otherJobs = careersData.filter(j => j.id !== job.id);

    return (
        <div className="job-details-page-wrapper">
            {/* Clean Dedicated Application Header */}
            <header className="jd-top-bar">
                <div className="jd-container jd-top-bar-inner">
                    <div className="jd-top-bar-left">
                        <Link to="/careers" className="jd-header-brand" title="JK Maini">
                            <img src="/images/JK-Maini.svg" alt="JK Maini Logo" className="jd-logo-img" />
                        </Link>
                        <div className="jd-breadcrumb-divider"></div>
                        <nav className="jd-breadcrumb-nav" aria-label="Breadcrumb">
                            <Link to="/careers" className="jd-crumb-link">Careers</Link>
                            <span className="jd-crumb-sep">/</span>
                            <span className="jd-crumb-active" title={job.title}>{job.title}</span>
                        </nav>
                    </div>

                    <div className="jd-top-bar-right">
                        <Link to="/careers" className="jd-back-btn">
                            <FiArrowLeft className="jd-back-icon" />
                            <span>Back to All Openings</span>
                        </Link>
                    </div>
                </div>
            </header>

            {/* Main Content Area */}
            <section className="jd-main-section">
                <div className="jd-container">
                    <div className="jd-layout-grid">
                        
                        {/* ── Left Column: Job Details Content ── */}
                        <div className="jd-content-col">
                            {/* Job Header */}
                            <div className="jd-header-block">
                                <span className="jd-type-badge">{job.type}</span>
                                <h1 className="jd-job-title">{job.title}</h1>
                                
                                <div className="jd-meta-row">
                                    <div className="jd-meta-item">
                                        <FiMapPin className="jd-meta-icon" />
                                        <span>{job.location}</span>
                                    </div>
                                    <div className="jd-meta-item">
                                        <FiClock className="jd-meta-icon" />
                                        <span>{job.detailType || job.type}</span>
                                    </div>
                                    {job.experience && (
                                        <div className="jd-meta-item">
                                            <FiCalendar className="jd-meta-icon" />
                                            <span>{job.experience}</span>
                                        </div>
                                    )}
                                    {job.education && (
                                        <div className="jd-meta-item jd-meta-item-edu">
                                            <FiAward className="jd-meta-icon" />
                                            <span>{job.education}</span>
                                        </div>
                                    )}
                                </div>

                                {(job.function || job.subFunction) && (
                                    <div className="jd-function-block">
                                        {job.function && (
                                            <div className="jd-function-row">
                                                <span className="jd-function-name">Function :</span> {job.function}
                                            </div>
                                        )}
                                        {job.subFunction && (
                                            <div className="jd-function-row">
                                                <span className="jd-function-name">Sub-Function :</span> {job.subFunction}
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>

                            <div className="jd-divider"></div>

                            {/* About the Role */}
                            {job.about && (
                                <div className="jd-section">
                                    <h2 className="jd-section-title">About the Role</h2>
                                    {job.roleTitle && (
                                        <h3 className="jd-role-subtitle">{job.roleTitle}</h3>
                                    )}
                                    <p className="jd-paragraph">{job.about}</p>
                                </div>
                            )}

                            {/* Job Description */}
                            {job.jobDescription && job.jobDescription.length > 0 && (
                                <div className="jd-section">
                                    <h2 className="jd-section-title">Job Description</h2>
                                    {job.jobDescription.some(item => item.points || item.subPoints) ? (
                                        <div className="jd-grouped-descriptions">
                                            {job.jobDescription.map((item, index) => (
                                                <div key={index} className="jd-desc-block">
                                                    <h3 className="jd-desc-heading">{item.label}:</h3>
                                                    {item.text && <p className="jd-paragraph">{item.text}</p>}
                                                    {(item.points || item.subPoints) && (
                                                        <ul className="jd-bullet-list">
                                                            {(item.points || item.subPoints).map((sub, sIdx) => (
                                                                <li key={sIdx} className="jd-bullet-item">{sub}</li>
                                                            ))}
                                                        </ul>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    ) : (
                                        <ul className="jd-bullet-list">
                                            {job.jobDescription.map((item, index) => (
                                                <li key={index} className="jd-bullet-item">
                                                    <strong className="jd-bullet-label">{item.label}:</strong>
                                                    {item.text && <span> {item.text}</span>}
                                                    {(item.points || item.subPoints) && (
                                                        <ul className="jd-sub-bullet-list">
                                                            {(item.points || item.subPoints).map((sub, sIdx) => (
                                                                <li key={sIdx} className="jd-sub-bullet-item">{sub}</li>
                                                            ))}
                                                        </ul>
                                                    )}
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                            )}

                            {/* Technical Knowledge Required */}
                            {job.technicalKnowledge && job.technicalKnowledge.length > 0 && (
                                <div className="jd-section">
                                    <h2 className="jd-section-title">Technical Knowledge Required</h2>
                                    <ul className="jd-bullet-list">
                                        {job.technicalKnowledge.map((point, index) => (
                                            <li key={index} className="jd-bullet-item">
                                                {point}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {/* Experience Required */}
                            {job.experienceRequired && (
                                <div className="jd-section">
                                    <h2 className="jd-section-title">Experience Required</h2>
                                    {job.experienceRequired.headline && (
                                        <p className="jd-sub-headline">{job.experienceRequired.headline}</p>
                                    )}
                                    {job.experienceRequired.points && job.experienceRequired.points.length > 0 && (
                                        <ul className="jd-bullet-list">
                                            {job.experienceRequired.points.map((point, index) => (
                                                <li key={index} className="jd-bullet-item">
                                                    {point}
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                            )}

                            {/* Personal skills */}
                            {job.personalSkills && job.personalSkills.length > 0 && (
                                <div className="jd-section">
                                    <h2 className="jd-section-title">Personal skills</h2>
                                    <ul className="jd-bullet-list">
                                        {job.personalSkills.map((point, index) => (
                                            <li key={index} className="jd-bullet-item">
                                                {point}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {/* Functional skills */}
                            {job.functionalSkills && job.functionalSkills.length > 0 && (
                                <div className="jd-section">
                                    <h2 className="jd-section-title">Functional skills</h2>
                                    <ul className="jd-bullet-list">
                                        {job.functionalSkills.map((point, index) => (
                                            <li key={index} className="jd-bullet-item">
                                                {point}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {/* Key Interactions */}
                            {job.keyInteractions && (
                                <div className="jd-section">
                                    <h2 className="jd-section-title">Key Interactions</h2>

                                    {job.keyInteractions.internal && (
                                        <div className="jd-interaction-group">
                                            <h4 className="jd-interaction-subtitle">{job.keyInteractions.internal.label}</h4>
                                            <ul className="jd-bullet-list">
                                                {job.keyInteractions.internal.points.map((point, index) => (
                                                    <li key={index} className="jd-bullet-item">
                                                        {point}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}

                                    {job.keyInteractions.external && (
                                        <div className="jd-interaction-group">
                                            <h4 className="jd-interaction-subtitle">{job.keyInteractions.external.label}</h4>
                                            <ul className="jd-bullet-list">
                                                {job.keyInteractions.external.points.map((point, index) => (
                                                    <li key={index} className="jd-bullet-item">
                                                        {point}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                </div>
                            )}

                            {/* Other openings quick nav */}
                            <div className="jd-other-openings">
                                <h3 className="jd-other-title">Other Open Positions</h3>
                                <div className="jd-other-grid">
                                    {otherJobs.slice(0, 4).map(other => (
                                        <Link to={`/careers/${other.id}`} key={other.id} className="jd-other-card">
                                            <div className="jd-other-card-content">
                                                <span className="jd-other-card-loc">
                                                    <FiMapPin size={12} /> {other.location}
                                                </span>
                                                <h4 className="jd-other-card-title">{other.shortTitle || other.title}</h4>
                                            </div>
                                            <FiChevronRight className="jd-other-arrow" />
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* ── Right Column: Application Form Sticky Card ── */}
                        <div className="jd-sidebar-col">
                            <div className="jd-form-card">
                                <div className="jd-form-header">
                                    <h3 className="jd-form-title">Apply Now</h3>
                                    <p className="jd-form-subtitle">
                                        Submit your application for <strong>{job.title}</strong>
                                    </p>
                                </div>

                                {isSubmitted ? (
                                    <div className="jd-form-success">
                                        <FiCheckCircle className="jd-success-icon" />
                                        <h4 className="jd-success-title">Application Submitted!</h4>
                                        <p className="jd-success-desc">
                                            Thank you for applying for the <strong>{job.title}</strong> position. Our talent acquisition team will review your profile and contact you soon.
                                        </p>
                                        <button
                                            type="button"
                                            className="jd-success-reset-btn"
                                            onClick={() => {
                                                setIsSubmitted(false);
                                                setFormData({
                                                    fullName: '',
                                                    email: '',
                                                    phone: '',
                                                    education: '',
                                                    coverLetter: '',
                                                    resume: null
                                                });
                                                setFileName('');
                                            }}
                                        >
                                            Submit Another Application
                                        </button>
                                    </div>
                                ) : (
                                    <form className="jd-apply-form" onSubmit={handleSubmit}>
                                        {/* Full Name */}
                                        <div className="jd-form-group">
                                            <label className="jd-form-label" htmlFor="fullName">
                                                Full Name <span className="jd-required">*</span>
                                            </label>
                                            <div className="jd-input-wrapper">
                                                <input
                                                    type="text"
                                                    id="fullName"
                                                    name="fullName"
                                                    className="jd-form-input"
                                                    placeholder="Enter your full name"
                                                    value={formData.fullName}
                                                    onChange={handleInputChange}
                                                    required
                                                />
                                            </div>
                                        </div>

                                        {/* Email */}
                                        <div className="jd-form-group">
                                            <label className="jd-form-label" htmlFor="email">
                                                Email <span className="jd-required">*</span>
                                            </label>
                                            <div className="jd-input-wrapper">
                                                <input
                                                    type="email"
                                                    id="email"
                                                    name="email"
                                                    className="jd-form-input"
                                                    placeholder="Enter your email address"
                                                    value={formData.email}
                                                    onChange={handleInputChange}
                                                    required
                                                />
                                            </div>
                                        </div>

                                        {/* Phone */}
                                        <div className="jd-form-group">
                                            <label className="jd-form-label" htmlFor="phone">
                                                Phone <span className="jd-required">*</span>
                                            </label>
                                            <div className="jd-input-wrapper">
                                                <input
                                                    type="tel"
                                                    id="phone"
                                                    name="phone"
                                                    className="jd-form-input"
                                                    placeholder="Enter phone number"
                                                    value={formData.phone}
                                                    onChange={handleInputChange}
                                                    required
                                                />
                                            </div>
                                        </div>

                                        {/* Education */}
                                        <div className="jd-form-group">
                                            <label className="jd-form-label" htmlFor="education">
                                                Education <span className="jd-required">*</span>
                                            </label>
                                            <div className="jd-select-wrapper">
                                                <select
                                                    id="education"
                                                    name="education"
                                                    className="jd-form-select"
                                                    value={formData.education}
                                                    onChange={handleInputChange}
                                                    required
                                                >
                                                    <option value="">Select Education</option>
                                                    <option value="Bachelor's Degree">Bachelor's Degree</option>
                                                    <option value="Master's Degree">Master's Degree</option>
                                                    <option value="Diploma / Polytechnic">Diploma / Polytechnic</option>
                                                    <option value="Doctorate / Ph.D">Doctorate / Ph.D</option>
                                                    <option value="Other">Other</option>
                                                </select>
                                            </div>
                                        </div>

                                        {/* Resume Upload */}
                                        <div className="jd-form-group">
                                            <label className="jd-form-label">
                                                Resume <span className="jd-required">*</span>
                                            </label>
                                            <div className="jd-file-input-box">
                                                <input
                                                    type="file"
                                                    id="resumeFile"
                                                    name="resume"
                                                    accept=".pdf,.doc,.docx"
                                                    className="jd-file-hidden"
                                                    onChange={handleFileChange}
                                                    required={!formData.resume}
                                                />
                                                <label htmlFor="resumeFile" className="jd-file-custom-btn">
                                                    Choose File
                                                </label>
                                                <span className="jd-file-name" title={fileName || 'No file chosen'}>
                                                    {fileName || 'No file chosen'}
                                                </span>
                                            </div>
                                            <span className="jd-file-hint">PDF, DOC, DOCX (Max 5MB)</span>
                                        </div>

                                        {/* Cover Letter */}
                                        <div className="jd-form-group">
                                            <label className="jd-form-label" htmlFor="coverLetter">
                                                Cover Letter
                                            </label>
                                            <div className="jd-textarea-wrapper">
                                                <textarea
                                                    id="coverLetter"
                                                    name="coverLetter"
                                                    className="jd-form-textarea"
                                                    rows="4"
                                                    placeholder="Introduce yourself or share relevant experience..."
                                                    value={formData.coverLetter}
                                                    onChange={handleInputChange}
                                                ></textarea>
                                            </div>
                                        </div>

                                        {/* Submit Button */}
                                        <div className="jd-submit-btn-wrap">
                                            <ButtonOne
                                                type="submit"
                                                size="small"
                                                text={isSubmitting ? "Submitting..." : "Submit Application"}
                                                icon={<FiArrowRight />}
                                                iconPosition="right"
                                                withIconBg={false}
                                                disabled={isSubmitting}
                                                className="jd-submit-button-one"
                                            />
                                        </div>

                                        <p className="jd-privacy-note">
                                            By submitting this application, you agree to our candidate privacy terms.
                                        </p>
                                    </form>
                                )}
                            </div>
                        </div>

                    </div>
                </div>
            </section>
        </div>
    );
};

export default JobDetailsPage;
