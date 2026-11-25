import React from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import './index.css';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import HomePage from './pages/HomePage';
import AutomotivePage from './pages/AutomotivePage';
import ToolsAndHardwarePage from './pages/ToolsAndHardwarePage';
import AerospacePage from './pages/AerospacePage';
import LifeAtJKMainiPage from './pages/LifeAtJKMainiPage';
import CareersPage from './pages/CareersPage';
import JobDetailsPage from './pages/JobDetailsPage';
import SustainabilityPage from './pages/SustainabilityPage';
import Awards from './pages/Awards';
import CSR from './pages/CSR';
import NewsEvents from './pages/NewsEvents';
import ContactUs from './pages/ContactUs';

function App() {
  const location = useLocation();
  const isJobDetailsPage = /^\/careers?\/[^/]+\/?$/.test(location.pathname);

  return (
    <>
      {!isJobDetailsPage && <Navbar />}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/automotive" element={<AutomotivePage />} />
        <Route path="/tools-and-hardware" element={<ToolsAndHardwarePage />} />
        <Route path="/aerospace" element={<AerospacePage />} />
        <Route path="/life-at-jk-maini" element={<LifeAtJKMainiPage />} />
        <Route path="/employee-testimonials" element={<Navigate to="/life-at-jk-maini#employee-testimonials" replace />} />
        <Route path="/careers" element={<CareersPage />} />
        <Route path="/careers/:id" element={<JobDetailsPage />} />
        <Route path="/career" element={<CareersPage />} />
        <Route path="/career/:id" element={<JobDetailsPage />} />
        <Route path="/sustainability" element={<SustainabilityPage />} />
        <Route path="/awards" element={<Awards />} />
        <Route path="/csr" element={<CSR />} />
        <Route path="/news-events" element={<NewsEvents />} />
        <Route path="/contact-us" element={<ContactUs />} />
        <Route path="/contact" element={<ContactUs />} />
      </Routes>
      {!isJobDetailsPage && <Footer />}
    </>
  );
}

export default App;
