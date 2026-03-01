import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CaseStudyModal from './CaseStudyModal';

gsap.registerPlugin(ScrollTrigger);

const Portfolio = () => {
    const sectionRef = useRef(null);
    const trackRef = useRef(null);
    const [selectedProject, setSelectedProject] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleReadMore = (project, e) => {
        // Stop bubbling to prevent weird outer hover triggers
        e.stopPropagation();
        setSelectedProject(project);
        setIsModalOpen(true);
    };

    useEffect(() => {
        let ctx = gsap.context(() => {
            let mm = gsap.matchMedia();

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
                        invalidateOnRefresh: true
                    }
                });
            });

            gsap.from(".portfolio-wrapper", {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 70%"
                },
                y: 50,
                opacity: 0,
                duration: 1,
                stagger: 0.2,
                ease: "power2.out"
            });
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    const projects = [
        {
            id: 1, title: "Naik's Residency", desc: "Bhawanipatna • Vaastu Compliant", img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80", year: "2024",
            simpleDesc: "This family home was built from the ground up to follow ancient Vaastu guidelines while feeling completely modern. We designed tall ceilings for natural cooling, large open windows to bring in sunlight softly, and used warm, earthy materials to create a deeply relaxing environment.",
            longDesc: [
                "The core ambition of Naik's Residency was to perfectly marry rigorous, ancient Vaastu Shastra principles with a violently minimalist exterior. The client requested a generational home that facilitated deep meditative peace while hosting large family gatherings.",
                "To achieve this, we structurally oriented the building identically to passing wind patterns to ensure 100% natural, HVAC-free ventilation during summer months. The interior is clad locally-sourced sandstone, heavily brushed and polished against dark ebony woods, resulting in an environment that literally feels like breathing."
            ],
            features: ["100% Vaastu Compliant", "Passive Cooling Architecture", "Local Sandstone Masonry", "Generational Blueprint"]
        },
        {
            id: 2, title: "Lumina Workspace", desc: "Corporate • Interior Design", img: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80", year: "2023",
            simpleDesc: "We transformed a raw commercial space into an inspiring, bright office. By removing harsh overhead lights and introducing soft, natural reflections and wooden textures, we created a workspace that boosts both productivity and employee happiness.",
            longDesc: [
                "Modern corporate interiors often fail by prioritizing efficiency over emotional resonance. For Lumina Workspace, we actively rebelled against the traditional cubicle matrix. We stripped the structural columns raw and left the ceiling exposed, bringing an industrial brutally to the space.",
                "We then contrasted the raw concrete with over 5,000 square feet of acoustic, rich walnut timber. By manipulating the glass layout, we ensured that ambient, indirect sunlight reaches every single desk throughout the workday, permanently eliminating the need for sterile fluorescent tubes."
            ],
            features: ["Acoustic Walnut Paneling", "Sunlight Geometric Mapping", "Raw Industrial Core", "Ergonomic Zonal Flow"]
        },
        {
            id: 3, title: "The Serene Villa", desc: "Residential • Architectural", img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80", year: "2022",
            simpleDesc: "A luxurious private villa surrounded by nature. We carefully positioned the structure so the owners can enjoy perfect sunrise and sunset views. The entire layout connects the indoor living spaces perfectly to the outdoor garden.",
            longDesc: [
                "Situated on a steep tropical incline, The Serene Villa was an extreme architectural hurdle. We designed a massive cantilevered structure that literally hovers over the jungle floor, causing absolutely zero disruption to the root systems below.",
                "The entire western facade is a sheer wall of thermal-resilient glass that physically retracts into the stone. When opened, the physical barrier between the living room and the vast jungle canopy vanishes completely. It is the ultimate expression of our 'inside-out' design manifesto."
            ],
            features: ["Cantilevered Engineering", "Retractable Glass Facade", "Deep Jungle Immersion", "Thermal Dynamics"]
        },
        {
            id: 4, title: "Minimalist Loft", desc: "Urban • Renovation", img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80", year: "2023",
            simpleDesc: "A stunning renovation of a classic apartment. We stripped away cluttered walls to open up the design, using simple colors, hidden storage, and clean lines to make the space feel twice as large and incredibly peaceful.",
            longDesc: [
                "A dense urban renovation project. The existing floorplan was heavily compartmentalized, dark, and visually exhausting. We orchestrated a massive demolition phase, tearing down every non-load-bearing wall to create a pure, unbothered volume.",
                "We engineered bespoke hidden flush-doors and invisible cabinetry that blend perfectly into the plaster, allowing the owners to completely hide their appliances and utilitarian objects. The result is a space that operates as a high-functioning home but physically looks like an art gallery."
            ],
            features: ["Invisible Storage Systems", "Total Volume Expansion", "Monochromatic Plaster", "Structural Demolition"]
        }
    ];

    return (
        <section ref={sectionRef} id="portfolio" className="bg-background pt-32 pb-20 overflow-hidden relative border-t border-black/5">
            <div className="px-8 max-w-7xl mx-auto mb-16 lg:mb-24">
                <h2 className="text-4xl md:text-6xl font-serif text-primary mb-4">Selected Works.</h2>
                <p className="text-xl text-primary/60 font-sans max-w-2xl">A curated collection of spaces that blend aesthetics with deep architectural meaning.</p>
            </div>

            <div className="lg:h-[70vh] w-full flex lg:items-center px-8 lg:px-0">
                <div ref={trackRef} className="flex flex-col lg:flex-row gap-10 lg:gap-20 lg:pl-[10vw] flex-nowrap w-full lg:w-max pb-10">
                    {projects.map((p) => (
                        <div key={p.id} className="portfolio-wrapper group w-full lg:w-[45vw] lg:max-w-[800px] h-[55vh] lg:h-[60vh] flex-shrink-0 cursor-pointer [perspective:1500px]">

                            <div className="relative w-full h-full transition-all duration-[1200ms] ease-[cubic-bezier(0.23,1,0.32,1)] [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] shadow-xl hover:shadow-[0_40px_80px_rgba(0,0,0,0.15)] rounded-[2rem]">

                                {/* FRONT FACE */}
                                <div className="absolute inset-0 [backface-visibility:hidden] rounded-[2rem] overflow-hidden bg-primary">
                                    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-black/20 z-10 mix-blend-multiply"></div>
                                    <img src={p.img} alt={p.title} loading="lazy" decoding="async" className="w-full h-full object-cover transform scale-100 group-hover:scale-110 transition-transform duration-[1200ms] ease-in-out" />
                                    <div className="absolute bottom-10 left-10 z-20">
                                        <h3 className="text-3xl md:text-5xl font-sans font-bold text-white mb-3 drop-shadow-md">{p.title}</h3>
                                        <p className="text-accent font-sans font-bold tracking-[0.2em] uppercase text-sm drop-shadow-md">{p.desc}</p>
                                    </div>
                                    <div className="absolute top-8 right-8 z-20 w-12 h-12 rounded-full border border-white/30 flex items-center justify-center text-white/80">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.59-9.21l-5.46 3.6" /></svg>
                                    </div>
                                </div>

                                {/* BACK FACE (Case Study Copy) */}
                                <div className="absolute inset-0 bg-[#FAFAFA] [backface-visibility:hidden] [transform:rotateY(180deg)] rounded-[2rem] p-10 md:p-14 flex flex-col justify-center border border-black/10">
                                    <h3 className="text-3xl md:text-5xl font-serif text-primary font-bold mb-6">{p.title}</h3>
                                    <p className="text-lg md:text-xl text-primary/70 font-sans leading-relaxed mb-10">
                                        {p.simpleDesc}
                                    </p>
                                    <div
                                        onClick={(e) => handleReadMore(p, e)}
                                        className="mt-auto flex justify-between items-center pt-8 border-t border-black/10 group/btn cursor-pointer"
                                    >
                                        <span className="font-mono text-accent text-base font-bold tracking-[0.3em]">YEAR: {p.year}</span>
                                        <span className="font-sans text-primary text-sm font-bold tracking-widest uppercase flex items-center gap-2 group-hover/btn:text-accent transition-colors">
                                            Read File
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover/btn:translate-x-1 transition-transform"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                                        </span>
                                    </div>
                                </div>

                            </div>
                        </div>
                    ))}
                    <div className="hidden lg:flex w-[10vw] flex-shrink-0 items-center justify-center">
                        <h3 className="text-4xl font-serif italic text-primary/30 rotate-90">End of Gallery</h3>
                    </div>
                </div>
            </div>

            <CaseStudyModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                project={selectedProject}
            />
        </section>
    );
};
export default Portfolio;
