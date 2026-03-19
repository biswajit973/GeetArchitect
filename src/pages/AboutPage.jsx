import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import About from '../components/About';
import Team from '../components/Team';

gsap.registerPlugin(ScrollTrigger);

const AboutPage = () => {
    const heroRef = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            gsap.from(".hero-text", {
                y: 100, opacity: 0, duration: 1.5, stagger: 0.2, ease: "power4.out", delay: 0.2
            });
        }, heroRef);
        return () => ctx.revert();
    }, []);

    return (
        <main className="min-h-screen bg-white">
            <div ref={heroRef} data-theme="dark" className="pt-40 pb-32 px-8 bg-[#111111] text-white relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600607687644-aac4c15cecb1?auto=format&fit=crop&q=80')] opacity-20 bg-cover bg-center mix-blend-overlay scale-110 blur-[2px]"></div>

                <div className="max-w-7xl mx-auto relative z-10">
                    <h3 className="hero-text text-accent font-sans uppercase tracking-[0.3em] font-semibold mb-6 flex items-center gap-4">
                        <span className="w-12 h-[1px] bg-accent"></span> About the Studio
                    </h3>
                    <h1 className="hero-text text-6xl md:text-8xl font-serif leading-[1.1] mb-8 tracking-tight">
                        Designing spaces that <br /><span className="italic text-white/40">work, inspire, and perform.</span>
                    </h1>
                    <p className="hero-text text-xl text-white/60 max-w-3xl font-sans leading-relaxed">
                        Since 2022, Geet Agarwal Architects has delivered 150+ projects across residential, commercial, institutional, and interior work with a focus on planning, function, and long-term value.
                    </p>
                </div>
            </div>

            <About />

            <Team />
        </main>
    );
};
export default AboutPage;
