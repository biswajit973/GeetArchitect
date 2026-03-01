import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link, useLocation } from 'react-router-dom';
import ContactModal from './ContactModal';

gsap.registerPlugin(ScrollTrigger);

const Navbar = () => {
    const navRef = useRef(null);
    const location = useLocation();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [onDark, setOnDark] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    // Lock body scroll when mobile menu is open
    useEffect(() => {
        if (mobileMenuOpen) document.body.style.overflow = 'hidden';
        else document.body.style.overflow = 'auto';
        return () => document.body.style.overflow = 'auto';
    }, [mobileMenuOpen]);

    // Single consolidated scroll handler for both scrolled state and dark-section detection
    useEffect(() => {
        const darkSections = document.querySelectorAll('[data-theme="dark"]');

        const onScroll = () => {
            setScrolled(window.scrollY > 50);

            if (darkSections.length) {
                let isDark = false;
                darkSections.forEach(el => {
                    const rect = el.getBoundingClientRect();
                    if (rect.top < 80 && rect.bottom > 0) isDark = true;
                });
                setOnDark(isDark);
            }
        };

        window.addEventListener('scroll', onScroll, { passive: true });
        // Run once on mount to set initial state
        onScroll();
        return () => window.removeEventListener('scroll', onScroll);
    }, [location.pathname]);

    // Entrance animation — runs only once
    useEffect(() => {
        const ctx = gsap.context(() => {
            const hasPreloader = document.querySelector('.intro-part');
            const delayTime = hasPreloader ? 3.6 : 0;
            const tl = gsap.timeline({ delay: delayTime });
            tl.from(".nav-logo", { y: -30, opacity: 0, duration: 1, ease: "power3.out" })
                .from(".nav-item", { y: -20, opacity: 0, duration: 0.6, stagger: 0.1, ease: "power2.out" }, "-=0.6");
        }, navRef);
        return () => ctx.revert();
    }, []);

    // Dynamic classes
    const textColor = onDark && !scrolled ? 'text-white' : 'text-primary';
    const subColor = onDark && !scrolled ? 'text-white/70' : 'text-[#1A1A1A]';
    const bgClass = scrolled ? 'shadow-2xl bg-white/95' : '';
    const btnBg = onDark && !scrolled ? 'bg-white text-primary hover:bg-accent hover:text-white' : 'bg-primary text-white hover:bg-black';

    return (
        <>
            <nav ref={navRef} className={`fixed top-0 w-full z-[500] flex items-center justify-between px-8 py-5 transition-all duration-500 backdrop-blur-xl border-b border-transparent ${bgClass}`}>
                <Link to="/" className={`nav-logo text-2xl font-serif font-bold cursor-pointer hover:text-accent transition-colors duration-300 ${textColor}`}>
                    Geet Agarwal <br /><span className={`text-sm font-sans font-normal uppercase tracking-widest transition-colors duration-300 ${subColor}`}>Architects</span>
                </Link>

                <ul className={`hidden xl:flex items-center gap-8 font-sans font-medium text-[13px] uppercase tracking-wider transition-colors duration-300 ${textColor}`}>
                    <li className="nav-item"><Link to="/" className="hover:text-accent transition-colors relative group py-1">Home<span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-accent transition-all duration-300 group-hover:w-full"></span></Link></li>
                    <li className="nav-item"><Link to="/portfolio" className="hover:text-accent transition-colors relative group py-1">Portfolio<span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-accent transition-all duration-300 group-hover:w-full"></span></Link></li>
                    <li className="nav-item"><Link to="/services" className="hover:text-accent transition-colors relative group py-1">Services<span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-accent transition-all duration-300 group-hover:w-full"></span></Link></li>
                    <li className="nav-item"><Link to="/founder" className="hover:text-accent transition-colors relative group py-1">Founder Bio<span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-accent transition-all duration-300 group-hover:w-full"></span></Link></li>
                    <li className="nav-item"><Link to="/about" className="hover:text-accent transition-colors relative group py-1">About Us<span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-accent transition-all duration-300 group-hover:w-full"></span></Link></li>
                    <li className="nav-item"><Link to="/career" className="hover:text-accent transition-colors relative group py-1">Careers<span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-accent transition-all duration-300 group-hover:w-full"></span></Link></li>
                    <li className="nav-item"><button onClick={() => setIsModalOpen(true)} id="connect-btn" className={`magnetic-btn px-6 py-2.5 rounded-full transition-colors duration-300 shadow-lg border border-transparent ${btnBg}`}>Connect</button></li>
                </ul>

                <div className="xl:hidden nav-logo flex items-center">
                    <button onClick={() => setMobileMenuOpen(true)} className={`hover:text-accent transition-colors duration-300 p-2 z-[600] ${textColor}`}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="4" x2="20" y1="12" y2="12" /><line x1="4" x2="20" y1="6" y2="6" /><line x1="4" x2="20" y1="18" y2="18" /></svg>
                    </button>
                </div>
            </nav>

            {/* FULL SCREEN MOBILE OVERLAY */}
            <div className={`fixed inset-0 z-[1000] bg-[#FAFAFA] transition-transform duration-700 ease-[cubic-bezier(0.85,0,0.15,1)] flex flex-col justify-center px-10 ${mobileMenuOpen ? 'translate-y-0' : '-translate-y-full'}`}>
                <div className="absolute top-6 right-8">
                    <button onClick={() => setMobileMenuOpen(false)} className="text-primary hover:text-accent p-2">
                        <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                    </button>
                </div>

                <div className="flex flex-col gap-6 text-4xl font-serif text-primary">
                    <Link to="/" onClick={() => setMobileMenuOpen(false)} className="hover:text-accent transition-colors border-b border-black/5 pb-4">Home</Link>
                    <Link to="/portfolio" onClick={() => setMobileMenuOpen(false)} className="hover:text-accent transition-colors border-b border-black/5 pb-4">Portfolio</Link>
                    <Link to="/services" onClick={() => setMobileMenuOpen(false)} className="hover:text-accent transition-colors border-b border-black/5 pb-4">Services</Link>
                    <Link to="/founder" onClick={() => setMobileMenuOpen(false)} className="hover:text-accent transition-colors border-b border-black/5 pb-4">Founder</Link>
                    <Link to="/about" onClick={() => setMobileMenuOpen(false)} className="hover:text-accent transition-colors border-b border-black/5 pb-4">About Us</Link>
                    <Link to="/career" onClick={() => setMobileMenuOpen(false)} className="hover:text-accent transition-colors border-b border-black/5 pb-4">Careers</Link>

                    <button onClick={() => { setIsModalOpen(true); setMobileMenuOpen(false); }} className="mt-8 text-2xl font-sans tracking-[0.3em] uppercase bg-primary text-white py-5 rounded-full hover:bg-black transition-colors">
                        Connect
                    </button>
                </div>
            </div>

            <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </>
    );
};
export default Navbar;
