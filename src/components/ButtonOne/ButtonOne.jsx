import React from 'react'
import { Link } from 'react-router-dom'
import './ButtonOne.css'

const ButtonOne = ({ text, icon, link, target, onClick, type = "button", className = "", iconPosition = "left", withIconBg = true, size = "normal", disabled = false }) => {
    const sizeClass = (size === "small" || size === "sm") ? "btn-small" : "";
    const iconBgClass = withIconBg ? "has-icon-bg" : "no-icon-bg";
    const buttonContent = (
        <>
            <span className="button-background"></span>
            <span className={`button-content position-${iconPosition}`}>
                {iconPosition === 'left' && icon && (
                    withIconBg ? (
                        <span className="button-icon-container">
                            <span className="button-icon">{icon}</span>
                        </span>
                    ) : (
                        <span className="button-icon no-bg">{icon}</span>
                    )
                )}
                <span className="button-text">{text}</span>
                {iconPosition === 'right' && icon && (
                    withIconBg ? (
                        <span className="button-icon-container">
                            <span className="button-icon">{icon}</span>
                        </span>
                    ) : (
                        <span className="button-icon no-bg">{icon}</span>
                    )
                )}
            </span>
        </>
    );

    if (link) {
        const isExternal = link.startsWith('http') || link.startsWith('mailto:');
        if (isExternal) {
            return (
                <a href={link} target={target} rel={target === '_blank' ? 'noopener noreferrer' : undefined} className={`custom-button icon-${iconPosition} ${iconBgClass} ${sizeClass} ${className}`} onClick={onClick} style={{textDecoration: 'none', display: 'inline-flex', width: 'fit-content', alignSelf: 'flex-start'}}>
                    {buttonContent}
                </a>
            )
        }
        return (
            <Link to={link} target={target} className={`custom-button icon-${iconPosition} ${iconBgClass} ${sizeClass} ${className}`} onClick={onClick} style={{textDecoration: 'none', display: 'inline-flex', width: 'fit-content', alignSelf: 'flex-start'}}>
                {buttonContent}
            </Link>
        )
    }

    return (
        <button type={type} className={`custom-button icon-${iconPosition} ${iconBgClass} ${sizeClass} ${className}`} onClick={onClick} disabled={disabled}>
            {buttonContent}
        </button>
    )
}

export default ButtonOne