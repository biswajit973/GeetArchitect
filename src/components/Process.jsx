import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Process = () => {
    const sectionRef = useRef(null);
    const trackRef = useRef(null);

    const steps = [
        { id: "01", title: "Briefing", desc: "We begin with an exhaustive consultation to fully understand your distinct needs and aspirations. This is the foundation where your vision becomes our blueprint." },
        { id: "02", title: "Design", desc: "Translating the brief into the exact aesthetic mapping. From moodboards to 3D rendering, we architect every microscopic detail before a single stone is moved." },
        { id: "03", title: "Execution", desc: "Bringing our structural designs to life. As an end-to-end studio, everything from concrete pouring to bespoke furniture placement is executed flawlessly in-house." },
        { id: "04", title: "Handover", desc: "The definitive moment. We hand you the keys to your new sanctuary, fully realized, Vaastu-aligned, and categorically ready to elevate your living." }
    ];

    useEffect(() => {
        let ctx = gsap.context(() => {
            let mm = gsap.matchMedia();

            // Desktop Horizontal Scroll
            mm.add("(min-width: 1024px)", () => {
                const track = trackRef.current;
                gsap.to(track, {
                    xPercent: -100,
                    x: () => window.innerWidth,
                    ease: "none",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top top",
                        end: () => "+=" + track.offsetWidth,
                        scrub: 1,
                        pin: true,
                        invalidateOnRefresh: true,
                        anticipatePin: 1
                    }
                });
            });

            gsap.from(".process-header", {
                scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
                y: 50, opacity: 0, duration: 1, ease: "power3.out"
            });

        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} id="process" data-theme="dark" className="bg-[#111111] text-white overflow-hidden py-24 lg:py-0 border-t border-b border-black w-full">
            <div className="lg:h-screen flex flex-col justify-center w-full">

                <div className="process-header px-8 lg:px-20 max-w-7xl mb-12 lg:mb-20">
                    <h3 className="text-accent font-sans uppercase tracking-[0.3em] font-semibold mb-6 flex items-center gap-4">
                        <span className="w-12 h-[1px] bg-accent"></span> Our Process
                    </h3>
                    <h2 className="text-5xl md:text-7xl font-serif leading-[1.1] tracking-tight">The Architecture <br /><span className="italic text-white/40">of Creation.</span></h2>
                </div>

                <div className="w-full lg:overflow-visible px-6 sm:px-8 lg:pl-20 pb-10 lg:pb-0">
                    <div ref={trackRef} className="flex flex-col lg:flex-row gap-4 lg:gap-12 w-full lg:w-max lg:items-stretch lg:pr-8">

                        {steps.map((step, index) => (
                            <div key={index} className="w-full lg:w-[45vw] lg:max-w-[650px] shrink-0 bg-white/[0.02] border border-white/10 p-6 lg:p-14 rounded-3xl lg:rounded-[2.5rem] relative group hover:bg-white/5 hover:border-white/20 transition-all duration-700 overflow-hidden flex flex-col lg:justify-between lg:min-h-[400px]">

                                <div className="hidden lg:block absolute -top-12 -right-8 text-[15rem] font-serif italic text-white/[0.03] leading-none pointer-events-none group-hover:text-white/[0.06] transition-colors duration-700">
                                    {step.id}
                                </div>

                                <div className="relative z-10 flex flex-col lg:block">
                                    <div className="flex items-center gap-5 lg:block lg:mb-8">
                                        <div className="w-12 h-12 lg:w-16 lg:h-16 shrink-0 rounded-full bg-white/5 lg:bg-transparent border border-white/10 lg:border-white/20 flex items-center justify-center group-hover:border-accent group-hover:bg-accent/10 transition-colors duration-500 backdrop-blur-sm">
                                            <span className="font-sans font-bold text-white text-xs lg:text-base group-hover:text-accent tracking-widest transition-colors duration-500">{step.id}</span>
                                        </div>
                                        <h3 className="text-2xl lg:text-5xl font-serif font-bold text-white">{step.title}</h3>
                                    </div>
                                    <p className="text-white/50 font-sans text-sm lg:text-xl leading-relaxed lg:max-w-md group-hover:text-white/70 transition-colors duration-500 mt-4 lg:mt-6 pl-[4.25rem] lg:pl-0">{step.desc}</p>
                                </div>

                                <div className="hidden lg:block mt-12 h-[2px] w-full bg-white/10 relative overflow-hidden rounded-full z-10">
                                    <div className="absolute top-0 left-0 h-full bg-accent w-0 group-hover:w-full transition-all duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)]"></div>
                                </div>
                            </div>
                        ))}

                        <div className="hidden lg:block w-[10vw] shrink-0"></div>

                    </div>
                </div>

            </div>
        </section>
    );
};
export default Process;
