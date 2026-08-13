import React, { useEffect } from 'react';
import Navbar from '../components/Navbar/Navbar';
import PageHeader from '../components/AboutHeader/PageHeader';
import ButtonOne from '../components/ButtonOne/ButtonOne';
import ToolsAbout from '../components/ToolsAbout/ToolsAbout';
import ToolsNumbers from '../components/ToolsNumbers/ToolsNumbers';
import SectorCards from '../components/SectorCards/SectorCards';
import Footer from '../components/Footer/Footer';
import { FiArrowRight } from 'react-icons/fi';
import './ToolsAndHardwarePage.css';
import ToolsPortfolio from '../components/ToolsPortfolio/ToolsPortfolio';
import ToolsExpertise from '../components/ToolsExpertise/ToolsExpertise';

const ToolsAndHardwarePage = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="thp-tools-page">
            <Navbar />

            {/* ── Hero Header ── */}
            <PageHeader
                title="Tools and Hardware"
                bgVideo="/images/toolsvideo.mp4"
            >
                <div className="thp-hero-children">
                    <p className="thp-hero-para">
                        JK Maini is a trusted name in the tools and hardware sector, delivering precision-engineered solutions
                        for a wide range of industrial and commercial applications. Our comprehensive portfolio includes
                        Files, Cutting Tools, Hand Tools, Power Tools &amp; Power Tool Accessories.
                    </p>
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
            <ToolsAbout />

            {/* ── Impact & Numbers Section ── */}
            <ToolsNumbers />

            <ToolsPortfolio />

            <ToolsExpertise />

            <Footer />
        </div>
    );
};

export default ToolsAndHardwarePage;
