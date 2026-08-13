import React from 'react';
import Navbar from '../components/Navbar/Navbar';
import PageHeader from '../components/AboutHeader/PageHeader';
import ButtonOne from '../components/ButtonOne/ButtonOne';
import AutomotiveAbout from '../components/AutomotiveAbout/AutomotiveAbout';
import Footer from '../components/Footer/Footer';
import { FiArrowRight } from 'react-icons/fi';
import './AutomotivePage.css';
import NumbersSection from '../components/NumbersSection/NumbersSection';
import SectorCards from '../components/SectorCards/SectorCards';

const AutomotivePage = () => {
    return (
        <div className="aip-automotive-page">
            <Navbar />
            <PageHeader
                title={<>AUTOMOTIVE, INDUSTRIAL &amp; BEYOND</>}
                desc="Precision That Drives Industries Forward"
                bgVideo="/images/automotivevideo.mp4"
            >
                <div className="aip-hero-children">
                    <p className="aip-hero-para">
                        At JK Maini Precision Technology Ltd., (JKMPTL) we engineer high-precision components
                        and systems for automotive, mobility, and industrial applications. From powertrain and
                        motion technologies to transmission components and critical assemblies, our solutions
                        meet the most challenging global standards. With advanced manufacturing, future-ready
                        technologies, and uncompromising quality, we deliver precision, consistency, and
                        performance at scale, powering progress across mobility, infrastructure, and industry.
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
            <AutomotiveAbout />
            <NumbersSection />
            <SectorCards/>
            <Footer />
        </div>
    );
};

export default AutomotivePage;
