import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Process = () => {
    const sectionRef = useRef(null);

    const steps = [
        {
            id: "01", title: "Talk", desc: "We start by listening to your needs, your budget, and how you want the space to work.",
            icon: (
                <svg className="w-[50px] h-[50px] text-accent animate-float-slow animate-process-draw" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
                    {/* Document */}
                    <path pathLength="100" d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"></path>
                    <polyline pathLength="100" points="13 2 13 9 20 9"></polyline>
                    <path pathLength="100" className="draw-delayed" d="M8 13h4"></path>
                    <path pathLength="100" className="draw-delayed" d="M8 17h4"></path>
                    {/* Magnifying Glass Overlay */}
                    <circle pathLength="100" cx="16" cy="16" r="3" className="stroke-white stroke-[1.2px]"></circle>
                    <line pathLength="100" x1="18.1" y1="18.1" x2="21.5" y2="21.5" className="stroke-white stroke-[1.2px]"></line>
                </svg>
            )
        },
        {
            id: "02", title: "Design", desc: "We turn the idea into drawings, layouts, and clear design choices before work begins.",
            icon: (
                <svg className="w-[50px] h-[50px] text-accent animate-float-slow animate-process-draw" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" style={{ animationDelay: '0.5s' }}>
                    {/* Architectural Plan Grid */}
                    <rect pathLength="100" x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                    <line pathLength="100" x1="9" y1="3" x2="9" y2="21" className="draw-delayed stroke-white/30"></line>
                    <line pathLength="100" x1="15" y1="3" x2="15" y2="21" className="draw-delayed stroke-white/30"></line>
                    <line pathLength="100" x1="3" y1="9" x2="21" y2="9" className="draw-delayed stroke-white/30"></line>
                    <line pathLength="100" x1="3" y1="15" x2="21" y2="15" className="draw-delayed stroke-white/30"></line>
                    {/* Pencil */}
                    <path pathLength="100" d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" className="stroke-white stroke-[1.2px] fill-[#111]"></path>
                    <path pathLength="100" d="m15 5 4 4" className="stroke-white stroke-[1.2px]"></path>
                </svg>
            )
        },
        {
            id: "03", title: "Build", desc: "We guide the work on site and make sure the design is built the right way.",
            icon: (
                <svg className="w-[50px] h-[50px] text-accent animate-float-slow animate-process-draw" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" style={{ animationDelay: '1s' }}>
                    {/* Building Base */}
                    <path pathLength="100" d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18"></path>
                    <path pathLength="100" d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"></path>
                    <path pathLength="100" d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"></path>
                    {/* Windows */}
                    <rect pathLength="100" x="10" y="6" width="4" height="4" className="draw-delayed"></rect>
                    <rect pathLength="100" x="10" y="14" width="4" height="4" className="draw-delayed"></rect>
                    {/* Crane Geometry */}
                    <line pathLength="100" x1="14" y1="2" x2="22" y2="6" className="stroke-white stroke-[1.2px]"></line>
                    <line pathLength="100" x1="22" y1="6" x2="22" y2="10" className="stroke-white stroke-[1.2px] draw-delayed"></line>
                </svg>
            )
        },
        {
            id: "04", title: "Handover", desc: "When the work is done, we hand over a space that is ready to use and easy to enjoy.",
            icon: (
                <svg className="w-[50px] h-[50px] text-accent animate-float-slow animate-process-draw" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" style={{ animationDelay: '1.5s' }}>
                    {/* Key Body */}
                    <path pathLength="100" d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4" className="stroke-white"></path>
                    {/* Delivery Sparkles */}
                    <path pathLength="100" d="M6 6h.01M3 9h.01M9 3h.01" className="draw-delayed stroke-[2px] text-accent"></path>
                </svg>
            )
        }
    ];

    useEffect(() => {
        let ctx = gsap.context(() => {
            gsap.from(".process-header", {
                scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
                y: 50, opacity: 0, duration: 1, ease: "power3.out"
            });

            gsap.from(".process-card", {
                scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
                y: 50, opacity: 0, duration: 1, stagger: 0.15, ease: "power3.out"
            });
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} id="process" data-theme="dark" className="bg-[#111111] text-white overflow-hidden py-24 border-t border-b border-black w-full relative">
            <div className="flex flex-col justify-center w-full relative z-10 max-w-screen-2xl mx-auto">

                <div className="process-header px-8 lg:px-20 mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
                    <div>
                        <h3 className="text-accent font-sans uppercase tracking-[0.3em] font-semibold mb-6 flex items-center gap-4">
                            <span className="w-12 h-[1px] bg-accent"></span> Our Process
                        </h3>
                        <h2 className="text-5xl md:text-7xl font-serif leading-[1.1] tracking-tight">How we <br /><span className="italic text-white/40">work.</span></h2>
                    </div>
                </div>

                <div className="w-full px-6 sm:px-8 lg:px-20">
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 lg:gap-8 w-full">

                        {steps.map((step, index) => (
                            <div key={index} className="process-card w-full relative group flex flex-col min-h-[450px]">

                                {/* Authentic Indian Cusped Arch SVG */}
                                <div className="absolute inset-0 pointer-events-none z-0">
                                    <svg className="w-full h-full drop-shadow-2xl" viewBox="0 0 100 150" preserveAspectRatio="none">
                                        {/* Main Background & Border */}
                                        <path
                                            d="M100,150 L100,70 Q100,55 85,55 Q85,40 70,40 Q70,25 55,25 Q55,10 50,0 Q45,10 45,25 Q30,25 30,40 Q15,40 15,55 Q0,55 0,70 L0,150 Z"
                                            className="fill-white/[0.02] stroke-white/10 group-hover:fill-white/5 group-hover:stroke-accent/40 transition-all duration-700"
                                            vectorEffect="non-scaling-stroke"
                                            strokeWidth="2"
                                        />
                                        {/* Hover Inner Accent Frame */}
                                        <path
                                            d="M100,150 L100,70 Q100,55 85,55 Q85,40 70,40 Q70,25 55,25 Q55,10 50,0 Q45,10 45,25 Q30,25 30,40 Q15,40 15,55 Q0,55 0,70 L0,150 Z"
                                            className="fill-transparent stroke-transparent group-hover:stroke-accent/20 transition-all duration-700 origin-bottom scale-[0.93]"
                                            vectorEffect="non-scaling-stroke"
                                            strokeWidth="1"
                                        />
                                    </svg>
                                </div>

                                <div className="p-8 lg:px-10 lg:py-12 relative z-10 flex flex-col h-full items-center text-center w-full">

                                    {/* Icon & Phase Group - Fixed Height Container */}
                                    <div className="relative flex flex-col items-center justify-end h-[140px] w-full mb-6">
                                        {/* Icon (Fixed bounds) */}
                                        <div className="flex items-center justify-center w-[50px] h-[50px] mb-4 relative z-10">
                                            {step.icon}
                                        </div>

                                        {/* Phase Label */}
                                        <h4 className="font-serif italic text-accent text-lg opacity-90 relative z-10 m-0 leading-none">
                                            Step {step.id}
                                        </h4>
                                    </div>

                                    {/* Heading - Fixed minimum height for baseline alignment */}
                                    <div className="h-10 flex items-center justify-center mb-5">
                                        <h3 className="text-[28px] lg:text-[32px] font-serif font-bold text-white tracking-wide leading-none">{step.title}</h3>
                                    </div>

                                    {/* Description */}
                                    <p className="text-white/60 font-sans text-[14.5px] leading-relaxed group-hover:text-white/90 transition-colors duration-500 max-w-[280px]">
                                        {step.desc}
                                    </p>

                                    {/* Spacer to push footer to bottom equally */}
                                    <div className="flex-grow"></div>

                                    {/* Footer Dot Line (Always pushes to bottom exactly) */}
                                    <div className="mt-8 flex items-center justify-center w-full relative h-[2px]">
                                        <div className="w-2 h-2 rounded-full bg-accent/40 group-hover:bg-accent transition-all duration-500 relative z-10 shadow-[0_0_10px_rgba(204,88,51,0.5)]"></div>
                                        <div className="absolute top-1/2 left-[10%] w-[80%] h-[1px] -translate-y-1/2 text-transparent" style={{
                                            backgroundImage: 'linear-gradient(90deg, transparent 0%, rgba(204,88,51,0.2) 50%, transparent 100%)'
                                        }}></div>
                                    </div>
                                </div>
                            </div>
                        ))}

                    </div>
                </div>
            </div>
        </section>
    );
};
export default Process;
