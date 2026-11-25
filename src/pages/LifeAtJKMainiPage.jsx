import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import PageHeader from '../components/AboutHeader/PageHeader';
import LifeEventsSection from '../components/LifeEventsSection/LifeEventsSection';
import LifeTestimonialsSection from '../components/LifeTestimonialsSection/LifeTestimonialsSection';
import LifeCtaSection from '../components/LifeCtaSection/LifeCtaSection';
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
    const location = useLocation();

    useEffect(() => {
        document.title = "Life At JK Maini | People & Culture";

        if (location.hash) {
            const targetId = location.hash.replace('#', '');
            const scrollToTarget = () => {
                const targetEl = document.getElementById(targetId);
                if (targetEl) {
                    targetEl.scrollIntoView({ behavior: 'smooth' });
                }
            };

            // Immediate attempt + deferred attempts after hero carousel render
            scrollToTarget();
            const t1 = setTimeout(scrollToTarget, 150);
            const t2 = setTimeout(scrollToTarget, 400);

            return () => {
                clearTimeout(t1);
                clearTimeout(t2);
            };
        } else {
            window.scrollTo(0, 0);
        }
    }, [location]);

    return (
        <div className="life-at-jk-page">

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
        </div>
    );
};

export default LifeAtJKMainiPage;
