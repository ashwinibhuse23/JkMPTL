import React from 'react';
import './Footer.css';
import ButtonOne from '../ButtonOne/ButtonOne';
import { FaArrowCircleRight, FaLinkedinIn, FaFacebookF } from "react-icons/fa";
import { AiFillInstagram } from "react-icons/ai";
import { IoMdMail } from "react-icons/io";

const Footer = () => {
    return (
        <footer className="main-footer dark-section">
            <div className="footer-wrapper">
                
                {/* Header Title Centered */}
                <div className="footer-header">
                    <h2 className="footer-header-title">PRECISION THAT POWERS PROGRESS.</h2>
                </div>

                {/* 4-Column Main Layout */}
                <div className="footer-main-grid">

                    {/* Column 1: Brand Logo, Address & Get In Touch */}
                    <div className="footer-col brand-col">
                        <div className="footer-logo">
                            <img src="/images/JK-Maini.svg" alt="JK MAINI" />
                        </div>
                        <p className="footer-address">
                            C/O Raymond Ltd, Jekegram Pokharan Road No. 1, Jekegram, Thane, Maharashtra, India, 400606
                        </p>
                        <div className="footer-btn-wrapper">
                            <a href="/contact" className="footer-touch-btn">
                                <ButtonOne text="Get In Touch" icon={<FaArrowCircleRight />} />
                            </a>
                        </div>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div className="footer-col links-col">
                        <h3 className="footer-col-title">Quick Links</h3>
                        <ul className="footer-links-list">
                            <li><a href="/about">About Us</a></li>
                            <li><a href="/careers">Careers</a></li>
                            <li><a href="/about">JK Maini Group</a></li>
                            <li><a href="/about">JK Maini Precision Technology Ltd. (JKMPTL)</a></li>
                            <li><a href="/about">JK Files And Engineering Ltd. (JK Superdrive)</a></li>
                            <li><a href="/about">JK Maini Global Aerospace Ltd. (JKMGAL)</a></li>
                        </ul>
                    </div>

                    {/* Column 3: Company */}
                    <div className="footer-col company-col">
                        <h3 className="footer-col-title">Company</h3>
                        <ul className="footer-links-list">
                            <li><a href="/privacy-policy">Privacy Policy</a></li>
                            <li><a href="/terms-of-use">Terms Of Use</a></li>
                        </ul>
                    </div>

                    {/* Column 4: Contact Information */}
                    <div className="footer-col contact-col">
                        <h3 className="footer-col-title">Contact Information</h3>
                        <div className="footer-contact-details">
                            <p className="contact-item">
                                <span className="contact-label">Phone:</span>
                                <a href="tel:+912261527000" className="contact-value">+91 22 6152 7000</a>
                            </p>
                            <p className="contact-item">
                                <span className="contact-label">Email:</span>
                                <a href="mailto:info.jkmaini@raymond.in" className="contact-value">info.jkmaini@raymond.in</a>
                            </p>
                            <p className="contact-item">
                                <span className="contact-label">CIN:</span>
                                <span className="contact-value">U25933MH2024PLC417852</span>
                            </p>
                        </div>
                    </div>

                </div>

                {/* Bottom Bar */}
                <div className="footer-bottom-bar">
                    <p className="copyright-text">Copyright © 2026 All Rights Reserved.</p>
                    <div className="social-links-list">
                        <a href="#" aria-label="LinkedIn"><FaLinkedinIn /></a>
                        <a href="#" aria-label="Instagram"><AiFillInstagram /></a>
                        <a href="#" aria-label="Facebook"><FaFacebookF /></a>
                        <a href="#" aria-label="Mail"><IoMdMail /></a>
                    </div>
                </div>

            </div>
        </footer>
    );
};

export default Footer;