import React, { useState } from 'react'
import './Navbar.css'
import ButtonOne from '../ButtonOne/ButtonOne'
import { FaRegArrowAltCircleRight } from "react-icons/fa";
import { Link } from 'react-router-dom';


const navItems = [
    {
        label: 'Home',
        href: '/',
    },
    {
        label: 'Businesses',
        href: '#',
        children: [
            { label: 'Automotive, Industrial & Beyond', href: '/automotive' },
            { label: 'Tools & Hardware', href: '/tools-and-hardware' },
            { label: 'Aerospace & Defence', href: '/aerospace' },
        ]
    },
    {
        label: 'People',
        href: '#',
        children: [
            { label: 'Life at JK Maini', href: '/life-at-jk-maini' },
            { label: 'Employee Testimonials', href: '/life-at-jk-maini#employee-testimonials' },
        ]
    },
    {
        label: 'Careers',
        href: '/careers',
    },
    {
        label: 'Beyond Business',
        href: '#',
        isMega: true,
        megaColumns: [
            [
                { header: 'Purpose & Progress' },
                { label: 'Sustainability, Certifications & Governance', href: '/sustainability' },
                { label: 'Awards', href: '/awards' },
                { label: 'CSR', href: '/csr' },
                { label: 'News & Events', href: '/news-events' },
            ],
        ],
    },
    {
        label: 'Contact Us',
        href: '/contact-us',
    },
];

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);
    const [openSubmenu, setOpenSubmenu] = useState(null);

    const toggleMenu = () => setMenuOpen(prev => !prev);
    const closeMenu = () => { setMenuOpen(false); setOpenSubmenu(null); };

    const toggleSubmenu = (index) => {
        setOpenSubmenu(prev => prev === index ? null : index);
    };

    return (
        <>
            <header className="main-header">
                <div className="header-sticky">
                    <nav className="navbar navbar-expand-lg">
                        <div className="navbar-container">
                            {/* Logo Start */}
                            <Link to="/" className="navbar-brand">
                                <img src="/images/JK-Maini.svg" alt="JK Maini Logo" />
                            </Link>
                            {/* Logo End */}

                            {/* Desktop Menu Start */}
                            <div className="collapse navbar-collapse main-menu">
                                <div className="nav-menu-wrapper">
                                    <ul className="navbar-nav mr-auto" id="menu">
                                        {navItems.map((item, i) => {
                                            const isInternal = item.href && item.href.startsWith('/') && !item.children && !item.isMega;
                                            return (
                                                <li
                                                    key={i}
                                                    className={`nav-item${item.children ? ' submenu' : ''}${item.isMega ? ' submenu mega-parent' : ''}${openSubmenu === i ? ' show-submenu' : ''}`}
                                                    onMouseLeave={() => setOpenSubmenu(null)}
                                                >
                                                    {isInternal ? (
                                                        <Link className="nav-link" to={item.href}>
                                                            <span>{item.label}</span>
                                                            {item.badge && <span className="nav-badge">{item.badge}</span>}
                                                        </Link>
                                                    ) : (
                                                        <a
                                                            className="nav-link"
                                                            href={item.href}
                                                            onClick={(e) => {
                                                                if (item.href === '#') {
                                                                    e.preventDefault();
                                                                    toggleSubmenu(i);
                                                                }
                                                            }}
                                                        >
                                                            <span>{item.label}</span>
                                                            {item.badge && <span className="nav-badge">{item.badge}</span>}
                                                        </a>
                                                    )}
                                                    {item.children && (
                                                        <ul>
                                                            {item.children.map((child, j) => (
                                                                <li key={j} className="nav-item">
                                                                    <Link 
                                                                        className="nav-link" 
                                                                        to={child.href}
                                                                        onClick={() => {
                                                                            setOpenSubmenu(null);
                                                                            if (child.href && child.href.includes('#')) {
                                                                                const [path, hash] = child.href.split('#');
                                                                                if (window.location.pathname === path) {
                                                                                    const el = document.getElementById(hash);
                                                                                    if (el) {
                                                                                        el.scrollIntoView({ behavior: 'smooth' });
                                                                                    }
                                                                                }
                                                                            }
                                                                        }}
                                                                    >
                                                                        {child.label}
                                                                    </Link>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    )}
                                                {item.isMega && (
                                                    <div className="mega-menu">
                                                        {item.megaColumns.map((col, ci) => (
                                                            <div key={ci} className="mega-col">
                                                                {col.map((link, li) => (
                                                                    <React.Fragment key={li}>
                                                                        {link.header && (
                                                                            <div className="mega-col-header">{link.header}</div>
                                                                        )}
                                                                        {link.label && (
                                                                            link.href && link.href.startsWith('/') ? (
                                                                                <Link to={link.href} className="mega-link" onClick={() => setOpenSubmenu(null)}>
                                                                                    {link.label}
                                                                                </Link>
                                                                            ) : (
                                                                                <a href={link.href} className="mega-link">{link.label}</a>
                                                                            )
                                                                        )}
                                                                    </React.Fragment>
                                                                ))}
                                                            </div>
                                                        ))}
                                                    </div>
                                                )}
                                            </li>
                                        );
                                    })}
                                    </ul>
                                </div>
                                {/* Header Btn Start */}
                                <div className="header-btn">
                                    <ButtonOne text="Get Started" icon={<FaRegArrowAltCircleRight />} link="/contact-us" />
                                </div>
                                {/* Header Btn End */}
                            </div>
                            {/* Desktop Menu End */}

                            {/* Hamburger Toggle */}
                            <button
                                className={`navbar-toggle-btn${menuOpen ? ' open' : ''}`}
                                onClick={toggleMenu}
                                aria-label="Toggle navigation menu"
                                id="navbar-hamburger"
                            >
                                <span className="bar"></span>
                                <span className="bar"></span>
                                <span className="bar"></span>
                            </button>
                        </div>
                    </nav>

                    {/* Overlay — rendered outside drawer so it covers the whole screen */}
                    {menuOpen && <div className="menu-overlay" onClick={closeMenu} />}
                </div>
            </header>

            {/* ── Mobile Menu Drawer (full-screen side panel, outside header) ── */}
            <div className={`mobile-menu-drawer${menuOpen ? ' drawer-open' : ''}`}>
                {/* Inner scrollable wrapper */}
                <div className="mobile-drawer-inner">

                    {/* Drawer Header */}
                    <div className="mobile-drawer-header">
                        <Link to="/" className="navbar-brand mobile-drawer-logo" onClick={closeMenu}>
                            <img src="/JK-Maini.svg" alt="JK Maini Logo" />
                        </Link>
                        <button
                            className="mobile-drawer-close"
                            onClick={closeMenu}
                            aria-label="Close navigation menu"
                        >
                            &#10005;
                        </button>
                    </div>

                    {/* Nav Items */}
                    <ul className="mobile-nav-list">
                        {navItems.map((item, i) => {
                            const hasDropdown = item.children || item.isMega;
                            const isOpen = openSubmenu === i;
                            const isExternalOrHtml = item.href && (item.href.startsWith('http') || item.href.endsWith('.html'));

                            return (
                                <li key={i} className={`mobile-nav-item${hasDropdown ? ' has-submenu' : ''}`}>
                                    <div className="mobile-nav-row">
                                        {hasDropdown ? (
                                            /* Items with dropdown: toggle button */
                                            <button
                                                className="mobile-nav-toggle"
                                                onClick={() => toggleSubmenu(i)}
                                                aria-expanded={isOpen}
                                            >
                                                <span>{item.label}</span>
                                                {item.badge && <span className="nav-badge mobile-nav-badge">{item.badge}</span>}
                                            </button>
                                        ) : isExternalOrHtml ? (
                                            /* External / .html pages */
                                            <a
                                                className="mobile-nav-link"
                                                href={item.href}
                                                onClick={closeMenu}
                                            >
                                                <span>{item.label}</span>
                                                {item.badge && <span className="nav-badge mobile-nav-badge">{item.badge}</span>}
                                            </a>
                                        ) : (
                                            /* Internal React Router routes */
                                            <Link
                                                className="mobile-nav-link"
                                                to={item.href}
                                                onClick={closeMenu}
                                            >
                                                <span>{item.label}</span>
                                                {item.badge && <span className="nav-badge mobile-nav-badge">{item.badge}</span>}
                                            </Link>
                                        )}

                                        {/* Chevron arrow for items with dropdown */}
                                        {hasDropdown && (
                                            <button
                                                className={`submenu-arrow${isOpen ? ' rotated' : ''}`}
                                                onClick={() => toggleSubmenu(i)}
                                                aria-label="Toggle submenu"
                                            >
                                                &#8249;
                                            </button>
                                        )}
                                    </div>

                                    {/* Regular submenu (Businesses, Careers) */}
                                    {item.children && isOpen && (
                                        <ul className="mobile-submenu">
                                            {item.children.map((child, j) => (
                                                <li key={j} className="mobile-submenu-item">
                                                    {child.href && child.href.startsWith('/') ? (
                                                        <Link
                                                            className="mobile-submenu-link"
                                                            to={child.href}
                                                            onClick={() => {
                                                                closeMenu();
                                                                if (child.href && child.href.includes('#')) {
                                                                    const [path, hash] = child.href.split('#');
                                                                    if (window.location.pathname === path) {
                                                                        const el = document.getElementById(hash);
                                                                        if (el) {
                                                                            el.scrollIntoView({ behavior: 'smooth' });
                                                                        }
                                                                    }
                                                                }
                                                            }}
                                                        >
                                                            {child.label}
                                                        </Link>
                                                    ) : (
                                                        <a
                                                            className="mobile-submenu-link"
                                                            href={child.href}
                                                            target={child.target || '_self'}
                                                            rel={child.rel || ''}
                                                            onClick={closeMenu}
                                                        >
                                                            {child.label}
                                                            {child.target === '_blank' && (
                                                                <span className="mobile-ext-icon">↗</span>
                                                            )}
                                                        </a>
                                                    )}
                                                </li>
                                            ))}
                                        </ul>
                                    )}

                                    {/* Mega menu (Beyond Business) */}
                                    {item.isMega && isOpen && (
                                        <div className="mobile-mega-menu">
                                            {item.megaColumns.map((col, ci) => (
                                                <div key={ci} className="mobile-mega-section">
                                                    {col.map((link, li) => (
                                                        <React.Fragment key={li}>
                                                            {link.header && (
                                                                <div className="mobile-mega-header">{link.header}</div>
                                                            )}
                                                            {link.label && link.href && (
                                                                link.href.startsWith('/') ? (
                                                                    <Link
                                                                        className="mobile-submenu-link mobile-mega-link"
                                                                        to={link.href}
                                                                        onClick={closeMenu}
                                                                    >
                                                                        {link.label}
                                                                    </Link>
                                                                ) : (
                                                                    <a
                                                                        className="mobile-submenu-link mobile-mega-link"
                                                                        href={link.href}
                                                                        onClick={closeMenu}
                                                                    >
                                                                        {link.label}
                                                                    </a>
                                                                )
                                                            )}
                                                        </React.Fragment>
                                                    ))}
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </li>
                            );
                        })}
                    </ul>

                    {/* Drawer Footer — Get Started Button */}
                    <div className="mobile-menu-btn">
                        <ButtonOne text="Get Started" icon={<FaRegArrowAltCircleRight />} link="#" />
                    </div>

                </div>{/* /mobile-drawer-inner */}
            </div>
        </>
    )
}

export default Navbar
