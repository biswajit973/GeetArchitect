import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

const BackToTop = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const toggleVisibility = () => {
            if (window.pageYOffset > 600) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };
        window.addEventListener("scroll", toggleVisibility, { passive: true });
        return () => window.removeEventListener("scroll", toggleVisibility);
    }, []);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <button
            onClick={scrollToTop}
            className={`fixed bottom-6 md:bottom-10 left-1/2 -translate-x-1/2 z-40 w-14 h-14 bg-white text-primary border border-black/5 rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.12)] flex items-center justify-center hover:-translate-y-2 hover:bg-black hover:text-white hover:shadow-[0_20px_40px_rgba(0,0,0,0.2)] transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12 pointer-events-none'}`}
            aria-label="Go to top"
        >
            <ArrowUp size={24} strokeWidth={2.5} />
        </button>
    );
};
export default BackToTop;
