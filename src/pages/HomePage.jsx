import React from 'react';
import Navbar from '../components/Navbar/Navbar';
import PageHeader from '../components/AboutHeader/PageHeader';
import BusinessVerticals from '../components/BusinessVerticals/BusinessVerticals';
import CentresOfExcellence from '../components/CentresOfExcellence/CentresOfExcellence';
import OurClients from '../components/OurClients/OurClients';
import Testimonials from '../components/Testimonials/Testimonials';
import OurPlantsShowcase from '../components/OurPlantsShowcase/OurPlantsShowcase';
import SustainabilityCareer from '../components/SustainabilityCareer/SustainabilityCareer';
import MapDemo from '../components/WorldMap/MapDemo';
import { FiArrowRight } from 'react-icons/fi';
import Footer from '../components/Footer/Footer';

const homeSlides = [
    {
        id: 1,
        tabLabel: "POWERING INNOVATIONS",
        title: <>POWERING INNOVATIONS THAT<br />MOVE THE WORLD</>,
        desc: "Delivering the strength behind innovation and mobility.",
        bgVideo: "/images/17.webm",
        btnText: "Explore More",
        btnLink: "/about",
        btnIcon: <FiArrowRight />
    },
    {
        id: 2,
        tabLabel: "PRECISION IN MOTION",
        title: <>PRECISION IN MOTION</>,
        desc: "Because every intricate detail drives performance forward.",
        bgVideo: "/images/18.webm",
    },
    {
        id: 3,
        tabLabel: "ENGINEERING TOMORROW",
        title: <>ENGINEERING TOMORROW,<br />ONE COMPONENT AT A TIME</>,
        desc: "Purposefully crafting the future with precision and intent.",
        bgVideo: "/images/19.webm",
    },
    {
        id: 4,
        tabLabel: "HUMAN & MACHINE",
        title: <>IMAGINED BY MINDS,<br />PERFECTED BY MACHINES</>,
        desc: "When human expertise and advanced technology unite to achieve excellence.",
        bgVideo: "/images/20.webm",
        btnText: "Learn More",
        btnLink: "/about",
        btnIcon: <FiArrowRight />
    }
];

const HomePage = () => {
    return (
        <>
            <Navbar />
            <PageHeader slides={homeSlides} />

            {/* Business Verticals Section */}
            <BusinessVerticals />

            {/* Centres of Excellence Section */}
            <CentresOfExcellence />



         {/* Our Clients Logo Slider Section */}
            <OurClients />
             
              <MapDemo />

           

            {/* Our Clients Testimonials Section */}
            <Testimonials />

            {/* Our Manufacturing Plants Showcase Slider */}
            <OurPlantsShowcase />

            {/* Sustainability & Career Section */}
            <SustainabilityCareer />

            <Footer />
        </>
    );
};

export default HomePage;
