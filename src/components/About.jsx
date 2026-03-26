import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
    const sectionRef = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            gsap.fromTo(".about-line",
                { y: 40, opacity: 0 },
                {
                    scrollTrigger: { trigger: sectionRef.current, start: "top 60%" },
                    y: 0, opacity: 1, duration: 1, stagger: 0.15, ease: "power3.out"
                }
            );
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} id="about" data-theme="dark" className="bg-primary px-8 py-24 text-white relative flex flex-col items-center justify-center text-center lg:py-28">
            <div className="absolute inset-0 z-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80')] bg-cover bg-center mix-blend-overlay"></div>

            <div className="relative z-10 max-w-5xl mx-auto">
                <h3 className="about-line text-accent font-sans uppercase tracking-[0.3em] font-semibold mb-8">About Us</h3>
                <h2 className="about-line text-4xl md:text-5xl lg:text-6xl font-sans font-medium leading-[1.18] tracking-tight">
                    We design more than <br />
                    <span className="text-white/40">just buildings.</span> <br />
                </h2>
                <div className="about-line w-full h-[1px] bg-white/20 my-8"></div>
                <h2 className="about-line text-5xl md:text-6xl lg:text-7xl font-serif italic text-white leading-[1.08]">
                    We create spaces that <br />
                    <span className="text-accent not-italic font-sans font-bold">work, inspire, and perform.</span>
                </h2>
                <p className="about-line text-lg md:text-xl text-white/60 font-sans mt-10 max-w-3xl mx-auto leading-relaxed">
                    At Geet Agarwal Architects, every project starts with client needs, site conditions, budget efficiency, and future usability. That is how we deliver spaces that feel beautiful, practical, and valuable for the long term.
                </p>
            </div>
        </section>
    );
};
export default About;
