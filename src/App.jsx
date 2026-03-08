import React from 'react';
import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import WhatsAppOverlay from './components/WhatsAppOverlay';
import GeetBot from './components/GeetBot';
import BackToTop from './components/BackToTop';
import Home from './pages/Home';
import PortfolioPage from './pages/PortfolioPage';
import ServicesPage from './pages/ServicesPage';
import FounderPage from './pages/FounderPage';
import AboutPage from './pages/AboutPage';
import CareersPage from './pages/CareersPage';

function App() {
    return (
        <>
            <ScrollToTop />
            <svg className="noise-overlay" viewBox="0 0 100 100" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
                <filter id="noiseFilter">
                    <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
                </filter>
                <rect width="100%" height="100%" filter="url(#noiseFilter)" />
            </svg>

            <Navbar />
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/portfolio" element={<PortfolioPage />} />
                <Route path="/services" element={<ServicesPage />} />
                <Route path="/founder" element={<FounderPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/career" element={<CareersPage />} />
            </Routes>
            <WhatsAppOverlay />
            <GeetBot />
            <BackToTop />
            <Footer />
        </>
    )
}
export default App;
