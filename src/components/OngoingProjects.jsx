import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const OngoingProjects = () => {
    const sectionRef = useRef(null);

    const projects = [
        { title: "Horizon Tower", location: "Bhubaneswar", status: "Structure work", year: "2025" },
        { title: "Courtyard House", location: "Cuttack", status: "Interior work", year: "2024" },
        { title: "Eno Office", location: "New Delhi", status: "Foundation work", year: "2026" }
    ];

    useEffect(() => {
        let ctx = gsap.context(() => {
            gsap.from(".ongoing-item", {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 80%"
                },
                y: 30,
                opacity: 0,
                duration: 0.8,
                stagger: 0.15,
                ease: "power2.out"
            });
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="py-24 px-8 bg-[#FAFAFA] border-t border-black/5 relative overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16">
                    <div>
                        <h3 className="ongoing-item text-accent font-sans uppercase tracking-[0.3em] font-semibold mb-4 flex items-center gap-4">
                            <span className="w-12 h-[1px] bg-accent"></span> Current Work
                        </h3>
                        <h2 className="ongoing-item text-4xl md:text-5xl font-serif text-primary leading-tight">
                            Ongoing <span className="italic text-primary/40">projects.</span>
                        </h2>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {projects.map((proj, idx) => (
                        <div key={idx} className="ongoing-item group border border-black/5 bg-white rounded-3xl p-8 hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                            <div className="flex justify-between items-start mb-12">
                                <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center group-hover:bg-accent transition-colors duration-300">
                                    <ArrowRight size={18} className="text-accent group-hover:text-white transition-colors duration-300 -rotate-45" />
                                </div>
                                <span className="font-mono text-xs font-bold text-accent uppercase tracking-widest">{proj.status}</span>
                            </div>

                            <h3 className="font-serif text-2xl font-bold text-primary mb-2 line-clamp-1">{proj.title}</h3>
                            <div className="flex items-center gap-4 mt-4">
                                <span className="font-sans text-sm text-primary/50 uppercase tracking-widest">{proj.location}</span>
                                <span className="w-1 h-1 rounded-full bg-primary/20"></span>
                                <span className="font-mono text-sm text-primary/50">{proj.year}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
export default OngoingProjects;
