import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Founder = () => {
    const sectionRef = useRef(null);
    const [order, setOrder] = useState([0, 1, 2]);

    const slides = [
        { id: 1, src: "/founder.png", label: "Architect Geet Agarwal" },
        { id: 2, src: "/award.jpg", label: "Receiving Award" },
        { id: 3, src: "/media.jpg", label: "Media Feature" }
    ];

    useEffect(() => {
        let interval;
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    interval = setInterval(() => {
                        setOrder(prev => [prev[2], prev[0], prev[1]]);
                    }, 5000);
                } else {
                    clearInterval(interval);
                }
            },
            { threshold: 0.1 }
        );
        if (sectionRef.current) observer.observe(sectionRef.current);
        return () => { clearInterval(interval); observer.disconnect(); };
    }, []);

    useEffect(() => {
        let ctx = gsap.context(() => {
            gsap.from(".founder-img-col", {
                scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
                x: -50, opacity: 0, duration: 1.2, ease: "power3.out"
            });
            gsap.from(".founder-text", {
                scrollTrigger: { trigger: sectionRef.current, start: "top 75%" },
                x: 50, opacity: 0, duration: 1.2, ease: "power3.out", stagger: 0.2
            });
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    const positions = [
        { top: "0%", left: "0%", width: "100%", height: "76%", zIndex: 10, isMain: true },
        { top: "80%", left: "0%", width: "47%", height: "20%", zIndex: 5, isMain: false },
        { top: "80%", left: "53%", width: "47%", height: "20%", zIndex: 5, isMain: false }
    ];

    return (
        <section ref={sectionRef} id="founder" className="py-32 px-8 bg-white overflow-hidden relative">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16 lg:gap-24 relative z-10">

                <div className="founder-img-col w-full lg:w-5/12 relative h-[500px] sm:h-[650px] lg:h-[750px] group">
                    <div className="absolute -inset-4 bg-accent/10 rounded-[3rem] -z-10 rotate-3 transform transition-transform group-hover:rotate-6 duration-500"></div>

                    {slides.map((slide, i) => {
                        const posIndex = order.indexOf(i);
                        const pos = positions[posIndex];

                        return (
                            <div
                                key={slide.id}
                                className="absolute transition-all duration-1000 ease-[cubic-bezier(0.85,0,0.15,1)]"
                                style={{ top: pos.top, left: pos.left, width: pos.width, height: pos.height, zIndex: pos.zIndex }}
                            >
                                <div className={`w-full h-full rounded-[2.5rem] overflow-hidden bg-primary shadow-2xl relative cursor-pointer ${pos.isMain ? 'hover:brightness-105' : 'hover:-translate-y-2'} transition-all duration-500`}
                                    onClick={() => {
                                        if (!pos.isMain) {
                                            if (posIndex === 1) setOrder(prev => [prev[2], prev[0], prev[1]]);
                                            if (posIndex === 2) setOrder(prev => [prev[1], prev[2], prev[0]]);
                                        }
                                    }}>

                                    <div className={`absolute inset-0 bg-primary/40 flex items-center justify-center backdrop-blur-sm z-10 transition-opacity duration-1000 ${pos.isMain ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
                                        <span className="text-white font-sans uppercase tracking-widest font-semibold text-xs sm:text-sm text-center px-4 leading-snug">{slide.label}</span>
                                    </div>

                                    <img src={slide.src} alt={slide.label} loading="lazy" decoding="async" className={`w-full h-full object-cover transition-transform duration-1000 ${pos.isMain ? 'object-top scale-100' : 'scale-110 opacity-70'}`} />
                                </div>

                                {slide.id === 1 && (
                                    <div className={`absolute -bottom-4 -right-2 sm:-bottom-6 sm:-right-8 bg-white p-3 sm:p-5 sm:pr-8 rounded-[2rem] shadow-2xl border border-black/5 flex items-center gap-3 sm:gap-4 z-20 transition-all duration-1000 delay-100 ${pos.isMain ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-12 scale-50 pointer-events-none'}`}>
                                        <div className="w-10 h-10 sm:w-14 sm:h-14 bg-accent/10 rounded-full flex items-center justify-center shrink-0">
                                            <svg className="w-5 h-5 sm:w-7 sm:h-7 text-accent" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                                        </div>
                                        <div>
                                            <p className="font-serif italic text-sm sm:text-lg text-primary font-bold leading-tight">Silver Door Award</p>
                                            <p className="font-sans text-[9px] sm:text-[11px] text-primary/60 font-bold uppercase tracking-widest mt-0.5 whitespace-nowrap">Trendsetting Design 2024</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        )
                    })}
                </div>

                <div className="w-full lg:w-7/12 mt-10 lg:mt-0">
                    <h3 className="founder-text text-accent font-sans uppercase tracking-[0.2em] font-semibold mb-4 flex items-center gap-4">
                        <span className="w-12 h-[2px] bg-accent"></span> The Mind Behind The Firm
                    </h3>
                    <h2 className="founder-text text-5xl md:text-7xl font-serif text-primary mb-8 leading-[1.1]">
                        Geet Agarwal
                    </h2>
                    <p className="founder-text text-2xl text-primary/80 font-sans mb-6 leading-relaxed font-medium">
                        An Award-Winning Architect, Interior Designer, and Vaastu Expert bridging the gap between structural minimalism and ancient spatial wellness.
                    </p>
                    <p className="founder-text text-lg text-primary/60 font-sans mb-10 leading-relaxed max-w-2xl">
                        With years of dedication to understanding how humans interact with their environments, Geet founded this studio on a single principle: <span className="text-primary font-bold italic">"A space must not only shelter the body; it must elevate the mind."</span> Recognized nationally with the Silver Door Award for Trendsetting Design in 2024, his aesthetic is heavily influenced by dynamic light, white themes, and natural harmony to craft spaces that feel inherently powerful and timeless.
                    </p>
                    <div className="founder-text flex flex-wrap gap-4 mt-8">
                        <span className="bg-background border border-black/5 shadow-sm px-6 py-3 rounded-2xl text-sm font-bold text-primary tracking-wide uppercase">Architectural Excellence</span>
                        <span className="bg-background border border-black/5 shadow-sm px-6 py-3 rounded-2xl text-sm font-bold text-primary tracking-wide uppercase">Minimalist Interiors</span>
                        <span className="bg-background border border-black/5 shadow-sm px-6 py-3 rounded-2xl text-sm font-bold text-primary tracking-wide uppercase">Vaastu Science</span>
                    </div>
                </div>

            </div>
        </section>
    );
};
export default Founder;
