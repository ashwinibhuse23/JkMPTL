import React, { useEffect } from 'react';
import Navbar from '../components/Navbar/Navbar';
import PageHeader from '../components/AboutHeader/PageHeader';
import LifeEventsSection from '../components/LifeEventsSection/LifeEventsSection';
import LifeTestimonialsSection from '../components/LifeTestimonialsSection/LifeTestimonialsSection';
import LifeCtaSection from '../components/LifeCtaSection/LifeCtaSection';
import Footer from '../components/Footer/Footer';
import './LifeAtJKMainiPage.css';

const lifeHeroSlides = [
    {
        id: 1,
        title: "FUELED BY PASSION. DRIVEN BY PEOPLE.",
        bgImg: "/images/lifejkmaini/peopleBg.png"
    },
    {
        id: 2,
        title: "FUELED BY PASSION. DRIVEN BY PEOPLE.",
        bgImg: "/images/lifejkmaini/people-bg-2.png"
    },
    {
        id: 3,
        title: "FUELED BY PASSION. DRIVEN BY PEOPLE.",
        bgImg: "/images/lifejkmaini/maini-day-group.png"
    }
];

const LifeAtJKMainiPage = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
        document.title = "Life At JK Maini | People & Culture";
    }, []);

    return (
        <div className="life-at-jk-page">
            <Navbar />

            {/* ── Hero Header Carousel (Images) ── */}
            <PageHeader
                slides={lifeHeroSlides}
                showTopSubtitle={false}
                hideCarouselNav={true}
            />

            {/* ── Life Events & Festivals Showcase ── */}
            <LifeEventsSection />

            {/* ── Employee Voices & Testimonials Section ── */}
            <LifeTestimonialsSection />

            {/* ── Join Our Team CTA Section ── */}
            <LifeCtaSection />

            <Footer />
        </div>
    );
};

export default LifeAtJKMainiPage;
