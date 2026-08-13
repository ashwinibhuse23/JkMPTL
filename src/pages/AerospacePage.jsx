import React, { useEffect } from 'react';
import Navbar from '../components/Navbar/Navbar';
import PageHeader from '../components/AboutHeader/PageHeader';
import ButtonOne from '../components/ButtonOne/ButtonOne';
import AerospaceAbout from '../components/AerospaceAbout/AerospaceAbout';
import AerospaceNumbers from '../components/AerospaceNumbers/AerospaceNumbers';
import AerospacePortfolio from '../components/AerospacePortfolio/AerospacePortfolio';
import Footer from '../components/Footer/Footer';
import { FiArrowRight } from 'react-icons/fi';
import './AerospacePage.css';
import AeroParts from '../components/AeroParts/AeroParts';

const AerospacePage = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="ap-page">
            <Navbar />

            {/* ── Hero Header ── */}
            <PageHeader
                title={<>Aerospace Precision Engineering<br />Redefining Possibility in the Sky</>}
                bgVideo="/images/aerospace.mp4"
            >
                <div className="ap-hero-children">
                   
                    <ButtonOne
                        text="Visit Site"
                        icon={<FiArrowRight />}
                        iconPosition="right"
                        link="#"
                        size="small"
                    />
                </div>
            </PageHeader>

            {/* ── About Section ── */}
            <AerospaceAbout />


             {/* ── Portfolio ── */}
            <AerospacePortfolio />


            {/* ── Impact & Numbers ── */}
            <AerospaceNumbers />

            <AeroParts />

           
            <Footer />
        </div>
    );
};

export default AerospacePage;
