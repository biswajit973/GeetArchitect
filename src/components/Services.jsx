import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// Architecture Blueprint Visualizer — uses pure CSS animation instead of GSAP ticker
const ArchVisual = () => (
    <svg className="absolute inset-x-0 bottom-0 w-full h-[60%] opacity-[0.06] pointer-events-none stroke-primary" preserveAspectRatio="none" viewBox="0 0 100 100" fill="none">
        <style>{`
            @keyframes drawLine { 0%, 100% { stroke-dashoffset: 200; } 50% { stroke-dashoffset: 0; } }
            @keyframes drawLine2 { 0%, 100% { stroke-dashoffset: 100; } 50% { stroke-dashoffset: 0; } }
            @keyframes drawLine3 { 0%, 100% { stroke-dashoffset: 85; } 50% { stroke-dashoffset: 0; } }
            .arch-css-1 { animation: drawLine 12s ease-in-out infinite; }
            .arch-css-2 { animation: drawLine2 12s ease-in-out 0.5s infinite; }
            .arch-css-3 { animation: drawLine3 12s ease-in-out 1s infinite; }
            .arch-css-4 { animation: drawLine3 12s ease-in-out 1.5s infinite; }
        `}</style>
        <path d="M10,100 L10,40 L50,15 L90,40 L90,100" strokeWidth="0.5" className="arch-css-1" strokeDasharray="200" strokeDashoffset="200" />
        <path d="M30,100 L30,60 L70,60 L70,100" strokeWidth="0.5" className="arch-css-2" strokeDasharray="100" strokeDashoffset="100" />
        <path d="M10,70 L90,70" strokeWidth="0.5" className="arch-css-3" strokeDasharray="80" strokeDashoffset="80" />
        <path d="M50,15 L50,100" strokeWidth="0.5" className="arch-css-4" strokeDasharray="85" strokeDashoffset="85" />
    </svg>
);

// Interior Ambient Light Visualizer — CSS animations instead of GSAP
const InteriorVisual = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <style>{`
            @keyframes orbFloat1 { 0%, 100% { transform: translate(0, 0) scale(1); } 50% { transform: translate(80px, 60px) scale(1.2); } }
            @keyframes orbFloat2 { 0%, 100% { transform: translate(0, 0) scale(1); } 50% { transform: translate(-70px, -50px) scale(0.8); } }
        `}</style>
        <div className="w-72 h-72 bg-accent/15 rounded-full blur-[4rem] absolute -top-20 -left-20 mix-blend-multiply" style={{ animation: 'orbFloat1 8s ease-in-out infinite' }}></div>
        <div className="w-64 h-64 bg-primary/10 rounded-full blur-[4rem] absolute -bottom-10 -right-10 mix-blend-multiply" style={{ animation: 'orbFloat2 6s ease-in-out 1s infinite' }}></div>
    </div>
);

// Vaastu Mandala Visualizer — CSS rotation instead of GSAP
const VastuVisual = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none flex items-center justify-center opacity-[0.04] z-0">
        <style>{`
            @keyframes mandalaRotate { from { transform: translate(-50%, -50%) rotate(0deg); } to { transform: translate(-50%, -50%) rotate(360deg); } }
        `}</style>
        <div className="w-[150%] aspect-square absolute top-1/2 left-1/2 border-[1px] border-primary flex items-center justify-center" style={{ animation: 'mandalaRotate 60s linear infinite', transform: 'translate(-50%, -50%)' }}>
            <div className="w-[85%] h-[85%] border-[1px] border-primary rounded-full absolute"></div>
            <div className="w-[70%] h-[70%] border-[1px] border-primary rotate-45 absolute"></div>
            <div className="w-[50%] h-[50%] border-[1px] border-primary rounded-full absolute"></div>
            <div className="w-[85%] h-[85%] border-[1px] border-primary rotate-12 absolute"></div>
        </div>
    </div>
);

const Services = () => {
    const ref = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            // Only the scroll-triggered entrance animation remains (runs once)
            gsap.fromTo(".service-card",
                { y: 150, opacity: 0, scale: 0.95 },
                {
                    scrollTrigger: { trigger: ref.current, start: "top 80%" },
                    y: 0, opacity: 1, scale: 1, duration: 2, stagger: 0.3, ease: "expo.out"
                }
            );
        }, ref);
        return () => ctx.revert();
    }, []);

    const services = [
        { visual: ArchVisual, num: "01", title: "Architectural \nDesign", desc: "Award-winning structural designs blending minimalist sensibilities with monumental physical aesthetics. We sculpt landmarks through raw form and pure function." },
        { visual: InteriorVisual, num: "02", title: "Atmospheric \nInteriors", desc: "Crafting atmospheric, ultra-premium interiors that maximize space, capture exquisite natural lighting, and bring your daily living experience to absolute peak luxury." },
        { visual: VastuVisual, num: "03", title: "Harmonious \nVaastu", desc: "Expert geometric alignment and Vaastu science woven seamlessly and invisibly into modern designs, assuring lasting peace, energetic flow, and prosperity." }
    ];

    return (
        <section ref={ref} id="services" className="py-40 px-8 bg-white relative z-10 transition-colors duration-1000 overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col items-center justify-center mb-24">
                    <h3 className="text-accent font-sans uppercase tracking-[0.3em] font-semibold mb-6 flex items-center gap-4">
                        <span className="w-12 h-[1px] bg-accent/30"></span> Our Expertise <span className="w-12 h-[1px] bg-accent/30"></span>
                    </h3>
                    <h2 className="text-5xl md:text-7xl font-serif text-primary text-center tracking-tight leading-[1.1]">Mastering Dimension<br /><span className="text-primary/40 italic text-4xl">&amp; Ambient Space</span></h2>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {services.map((item, i) => (
                        <div key={i} className="service-card group bg-background p-12 lg:p-14 rounded-[2.5rem] transition-all duration-[800ms] hover:bg-white hover:shadow-[0_40px_80px_rgba(0,0,0,0.06)] border border-black/[0.03] hover:border-black/5 relative overflow-hidden flex flex-col h-[550px] cursor-pointer">

                            {/* Ambient Abstract Visualizer */}
                            <item.visual />

                            <div className="relative z-10 flex flex-col h-full">
                                <div className="text-primary/10 group-hover:text-accent/20 transition-colors duration-1000 mb-auto">
                                    <span className="font-serif italic text-7xl font-light tracking-tighter">{item.num}</span>
                                </div>

                                <div className="mt-auto transform translate-y-6 group-hover:translate-y-0 transition-transform duration-[800ms] ease-[cubic-bezier(0.25,1,0.5,1)]">
                                    <h3 className="text-3xl lg:text-4xl font-serif font-bold text-primary mb-6 leading-tight whitespace-pre-line">{item.title}</h3>
                                    <p className="text-primary/60 leading-relaxed font-sans text-[17px]">{item.desc}</p>
                                </div>
                            </div>

                            {/* Premium Interaction Underline */}
                            <div className="absolute bottom-12 left-12 lg:left-14 w-0 h-[2px] bg-accent group-hover:w-[50px] transition-all duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)] opacity-0 group-hover:opacity-100"></div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
export default Services;
