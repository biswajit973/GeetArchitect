import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Stats = () => {
    const ref = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            gsap.to(".stat-bg", {
                yPercent: 20,
                ease: "none",
                scrollTrigger: {
                    trigger: ref.current,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true
                },
            });

            const numbers = gsap.utils.toArray('.stat-num');
            numbers.forEach(num => {
                const target = parseFloat(num.getAttribute('data-target'));
                gsap.fromTo(num,
                    { innerHTML: 0 },
                    {
                        innerHTML: target,
                        duration: 3.5,
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: ref.current,
                            start: "top 80%",
                        },
                        snap: { innerHTML: 1 },
                        onUpdate: function () {
                            num.innerHTML = Math.round(this.targets()[0].innerHTML).toLocaleString() + (num.getAttribute('data-suffix') || '');
                        }
                    }
                );
            });
        }, ref);
        return () => ctx.revert();
    }, []);

    const statsList = [
        { num: 150, suffix: "+", label: "Projects", desc: "Delivered since 2022" },
        { num: 4, suffix: "", label: "Domains", desc: "Residential to interiors" },
        { num: 3, suffix: "+", label: "Core Services", desc: "Architecture, interiors, Vaastu" },
        { num: 1, suffix: "", label: "Studio", desc: "End-to-end solutions under one roof" },
    ];

    return (
        <section ref={ref} data-theme="dark" className="relative overflow-hidden bg-[#111111] px-8 py-24 pb-28 lg:py-28 lg:pb-32">
            {/* Cinematic Parallax Background */}
            <div className="stat-bg absolute inset-x-0 -top-[20%] h-[140%] z-0 bg-[url('https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80')] bg-cover bg-center brightness-50 mix-blend-overlay"></div>

            {/* Seamless gradient blending */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#111111] via-transparent to-[#111111] z-0 opacity-90"></div>

            <div className="relative z-10 max-w-7xl mx-auto">
                <div className="grid grid-cols-2 gap-x-8 gap-y-12 text-center md:text-left lg:grid-cols-4">
                    {statsList.map((st, i) => (
                        <div key={i} className="flex flex-col md:border-l md:border-white/10 md:pl-10 group cursor-default relative overflow-hidden">
                            <h3 className="stat-num mb-3 text-4xl font-serif font-bold text-white drop-shadow-2xl transition-transform duration-700 origin-left group-hover:scale-105 md:text-5xl" data-target={st.num} data-suffix={st.suffix}>
                                0
                            </h3>
                            <p className="mb-2 font-sans text-base font-semibold uppercase tracking-[0.18em] text-accent drop-shadow-lg md:text-lg">{st.label}</p>
                            <p className="font-sans text-sm font-light text-white/50 transition-colors duration-500 group-hover:text-white/80 md:text-[15px]">{st.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
export default Stats;
