import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Portfolio from '../components/Portfolio';

gsap.registerPlugin(ScrollTrigger);

const PortfolioPage = () => {
    const pageRef = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            gsap.from(".header-reveal", { y: 80, opacity: 0, duration: 1.5, stagger: 0.2, ease: "power3.out" });
            gsap.from(".gallery-item", {
                y: 100, opacity: 0, duration: 1.2, stagger: 0.1, ease: "power2.out",
                scrollTrigger: { trigger: ".gallery-grid", start: "top 75%" }
            });
        }, pageRef);
        return () => ctx.revert();
    }, []);

    const editorialImages = [
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1600607687644-aac4c15cecb1?auto=format&fit=crop&q=80",
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80"
    ];

    return (
        <main ref={pageRef} data-theme="dark" className="relative min-h-screen bg-[#0A0A0A] text-white pt-40 pb-20 overflow-hidden">

            {/* Immersive Dark Video Background */}
            <div className="absolute top-0 left-0 w-full h-[85vh] z-0 pointer-events-none">
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover opacity-40 mix-blend-luminosity"
                >
                    <source src="/intro.mp4" type="video/mp4" />
                </video>
                {/* Gradient fades perfectly into the #0A0A0A solid background color below */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/60 to-transparent z-10"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-transparent to-transparent z-10"></div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-8 mb-24 min-h-[45vh] flex flex-col justify-center mt-12">
                <h3 className="header-reveal text-accent font-sans uppercase tracking-[0.3em] font-semibold mb-6 flex items-center gap-4">
                    <span className="w-12 h-[1px] bg-accent"></span> Architectural Archives
                </h3>
                <h1 className="header-reveal text-6xl md:text-8xl font-serif leading-[1.1] mb-8 tracking-tight drop-shadow-2xl">
                    Proof of <br /><span className="italic text-white/40">Existence.</span>
                </h1>
                <p className="header-reveal text-xl text-white/70 max-w-2xl font-sans leading-relaxed drop-shadow-md">
                    Explore our curated catalog of award-winning architectural and interior triumphs. Each project represents an obsessive dedication to light, volume, and material truth.
                </p>
            </div>

            {/* Horizontal Side-Scroll Primary Gallery */}
            <Portfolio />

            {/* The Brutalist Vertical Grid layout below horizontal scroll */}
            <div className="max-w-7xl mx-auto px-8 mt-40">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-white/10 pb-8">
                    <h2 className="text-4xl md:text-5xl font-serif font-bold header-reveal">Select Studies.</h2>
                    <p className="text-white/40 font-mono text-sm tracking-widest mt-4 md:mt-0 header-reveal">FILTER: ALL RESIDENTIAL</p>
                </div>

                <div className="gallery-grid grid md:grid-cols-2 gap-8 md:gap-16">
                    {editorialImages.map((img, idx) => (
                        <div key={idx} className={`gallery-item group cursor-pointer ${idx % 2 !== 0 ? 'md:mt-32' : ''}`}>
                            <div className="overflow-hidden rounded-[2rem] bg-white/5 mb-6">
                                <img src={img} alt={`Project ${idx}`} className="w-full aspect-[4/5] object-cover group-hover:scale-105 group-hover:brightness-110 grayscale-[30%] group-hover:grayscale-0 transition-all duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)]" />
                            </div>
                            <div className="flex justify-between items-start">
                                <div>
                                    <h3 className="font-serif text-3xl font-bold mb-2 group-hover:text-accent transition-colors">Case Study No. {idx + 1}</h3>
                                    <p className="font-sans text-white/50 text-sm tracking-widest uppercase">Junagarh, India</p>
                                </div>
                                <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all duration-500">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    );
};
export default PortfolioPage;
