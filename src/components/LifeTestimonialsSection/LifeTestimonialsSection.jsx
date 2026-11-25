import React from 'react';
import { FaQuoteLeft } from 'react-icons/fa';
import './LifeTestimonialsSection.css';

const testimonialsData = [
    {
        id: 1,
        name: 'Faiz Abdullah',
        role: 'Lead Strategy, T&H business',
        image: '/images/lifejkmaini/testmonial/faiz.png',
        quote: 'Working at JKMPTL has been an incredible journey. I feel supported, challenged, and empowered to grow both personally and professionally. The collaborative environment and emphasis on innovation make it a truly rewarding place to work. Designation: Lead Strategy, T&H business'
    },
    {
        id: 2,
        name: 'Banupriya Chelladurai',
        role: 'Lead Recruitment',
        image: '/images/lifejkmaini/testmonial/Banupriya Chelladurai.png',
        quote: 'Being a Lead Recruiter here has been an incredibly rewarding journey. Every day brings new challenges and opportunities to connect talented individuals with roles where they can truly thrive. We believe not just in hiring, but in nurturing careers and building a culture of growth, collaboration, and trust. I take immense pride in shaping teams that are driving real impact, and in turn, I’ve grown both personally and professionally.'
    },
    {
        id: 3,
        name: 'Sameedha Rasam',
        role: 'Lead Marketing',
        image: '/images/lifejkmaini/testmonial/sameedha rasam.jpeg',
        quote: 'At JK Maini Precision Technology Ltd. (JKMPTL), I’ve had the opportunity to drive marketing initiatives that are deeply aligned with innovation, precision, and engineering excellence.What truly sets this organization apart is the collaborative culture and the freedom to think beyond boundaries.Being part of a team that’s shaping future- ready solutions makes each day both challenging and fulfilling.'
    },
{
    id: 4,
        name: 'Sagar Chaugule',
            role: 'In Charge Strategy, Projects of Manufacturing Engineering',
                image: '/images/lifejkmaini/testmonial/Sagar-Chaugule.jpeg',
                    quote: 'Leading strategic projects here has been a rewarding experience. Every initiative is driven by a clear vision: to enhance precision, efficiency, and long-term value for our clients. It\'s a place where ideas take shape and impact the future of manufacturing.'
},
{
    id: 5,
        name: 'Taiba Mulani',
            role: 'Team Member - Product Engineering',
                image: '/images/lifejkmaini/testmonial/taiba-mulani.jpeg',
                    quote: 'Every day in product engineering is a hands-on lesson in precision, problem-solving, and purpose. What I enjoy most is the freedom to experiment and improve.'
},
{
    id: 6,
        name: 'Aditya Tembhekar',
            role: 'Team member - Material',
                image: '/images/lifejkmaini/testmonial/Aditya Tembhekar.jpeg',
                    quote: 'Working in the Materials team at JK Maini has been a journey of continuous learning and ownership. Every day brings a new challenge and meaningful impact.'
},
{
    id: 7,
        name: 'Jyoti Chilka',
            role: 'Team Sales Support-Domestic',
                image: '/images/lifejkmaini/testmonial/jyoti-chilka.jpeg',
                    quote: 'As a Sales Support Executive, I may not be on the frontlines but I play a key role in making every customer interaction smooth, timely, and informed. It\'s fulfilling to be part of a team that values precision not just in products, but in processes and communication. Here, every detail matters—and that\'s what makes us trusted by customers worldwide.'
}
];

const LifeTestimonialsSection = () => {
    return (
        <section className="life-testimonials-section" id="employee-testimonials">
            <div className="container lts-container">
                {/* ── Section Header ── */}
                <div className="lts-header">
                    <div className="lts-pill-badge" id="voices-behind-the-vision">
                        <span className="lts-badge-dot" />
                        VOICES BEHIND THE VISION
                    </div>
                    <h2 className="lts-title">
                        Hear what drives our people, straight from those shaping our success
                    </h2>

                </div>

                {/* ── Testimonials Grid ── */}
                <div className="lts-grid">
                    {testimonialsData.map((item) => (
                        <div key={item.id} className="lts-card">
                            {/* Quote Icon */}
                            <div className="lts-quote-badge">
                                <FaQuoteLeft className="lts-quote-icon" />
                            </div>

                            {/* Quote Text */}
                            <p className="lts-quote-text">"{item.quote}"</p>

                            {/* Profile Info */}
                            <div className="lts-profile">
                                <div className="lts-avatar-wrap">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="lts-avatar-img"
                                        loading="lazy"
                                    />
                                </div>
                                <div className="lts-profile-info">
                                    <h4 className="lts-author-name">{item.name}</h4>
                                    <p className="lts-author-role">{item.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default LifeTestimonialsSection;
