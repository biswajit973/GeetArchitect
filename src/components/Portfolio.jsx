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
                const getScrollDistance = () => Math.max(track.scrollWidth - window.innerWidth + 220, 0);

                gsap.to(track, {
                    x: () => -getScrollDistance(),
                    ease: "none",
                    scrollTrigger: {
                        trigger: sectionRef.current,
                        start: "top top",
                        end: () => "+=" + getScrollDistance(),
                        scrub: 1,
                        pin: true,
                        anticipatePin: 1,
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
            id: 1, title: "Naik Residence", desc: "Bhawanipatna • Residential",
            img: "/project_one_video/RENDER- EXTERIOR@BISWAJIT THAKUR 4.jpg",
            video: ["/project_one_video/EXTRIO.mp4", "/project_one_video/REEL1.mp4"],
            year: "2024",
            simpleDesc: "A Vaastu-aware family home shaped for daylight, airflow, and comfortable daily living.",
            longDesc: [
                "This residence was planned for a family that wanted a practical home with strong natural light, easy movement, and a calm everyday feel. We balanced Vaastu inputs with a clean modern layout.",
                "The result is a home that feels open, efficient, and well connected to daily routines without adding unnecessary complexity."
            ],
            features: ["Vaastu planning", "Family zoning", "Natural light", "Airflow"]
        },
        {
            id: 2, title: "Lumina Workspace", desc: "Raipur • Commercial Interior", img: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80", year: "2024",
            simpleDesc: "A commercial workspace planned to feel efficient, bright, and client-ready from entry to meeting areas.",
            longDesc: [
                "The client needed a space that supported team flow, visiting clients, and daily operations without feeling heavy or closed. We opened up the layout and gave each zone a clear purpose.",
                "Lighting, material choices, and circulation were handled together so the space feels professional, comfortable, and easy to maintain."
            ],
            features: ["Commercial interior", "Work flow", "Meeting zones", "Lighting plan"]
        },
        {
            id: 3, title: "Campus Resource Centre", desc: "Kalahandi • Institutional", img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80", year: "2023",
            simpleDesc: "An institutional block designed for easy movement, better supervision, and durable day-to-day use.",
            longDesc: [
                "This project focused on clarity, durability, and better everyday usability for staff and users. We prioritised movement patterns, visible circulation, and easy-to-maintain planning decisions.",
                "The design keeps the building practical to operate while still giving it a clean and well-composed architectural identity."
            ],
            features: ["Institutional planning", "Clear circulation", "Durable finishes", "Low maintenance"]
        },
        {
            id: 4, title: "Urban Loft Renewal", desc: "Bhubaneswar • Interior Upgrade", img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80", year: "2023",
            simpleDesc: "A compact interior upgrade that made the home feel larger, calmer, and more efficient.",
            longDesc: [
                "The existing layout felt tight and visually heavy, so we reorganised the plan for better openness, cleaner storage, and more comfortable day-to-day use.",
                "With disciplined detailing and simple finishes, the space now feels more premium without losing budget control."
            ],
            features: ["Space saving", "Storage", "Clean finishes", "Better usability"]
        }
    ];

    return (
        <section ref={sectionRef} id="portfolio" className="bg-background pt-32 pb-20 overflow-x-hidden overflow-y-visible relative border-t border-black/5">
            <div className="px-8 max-w-7xl mx-auto mb-16 lg:mb-24">
                <h2 className="text-4xl md:text-6xl font-serif text-primary mb-4">Selected Projects.</h2>
                <p className="text-xl text-primary/60 font-sans max-w-3xl">Residential, commercial, institutional, and interior work shaped around function, budget, and long-term usability.</p>
            </div>

            <div className="lg:h-[66vh] w-full flex lg:items-center px-8 lg:px-0">
                <div ref={trackRef} className="flex flex-col lg:flex-row gap-10 lg:gap-14 lg:pl-[10vw] lg:pr-[16vw] flex-nowrap w-full lg:w-max pb-10 lg:pb-14">
                    {projects.map((p) => (
                        <div key={p.id} className="portfolio-wrapper group w-full lg:w-[36vw] lg:max-w-[640px] h-[55vh] lg:h-[50vh] flex-shrink-0 cursor-pointer [perspective:1500px]">

                            <div className="relative w-full h-full transition-all duration-[1200ms] ease-[cubic-bezier(0.23,1,0.32,1)] [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] shadow-xl hover:shadow-[0_40px_80px_rgba(0,0,0,0.15)] rounded-[2rem]">

                                {/* FRONT FACE */}
                                <div className="absolute inset-0 [backface-visibility:hidden] rounded-[2rem] overflow-hidden bg-primary">
                                    <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-black/20 z-10 mix-blend-multiply"></div>
                                    <img src={p.img} alt={p.title} loading="lazy" decoding="async" className="w-full h-full object-cover transform scale-100 group-hover:scale-110 transition-transform duration-[1200ms] ease-in-out" />
                                    <div className="absolute bottom-7 left-7 z-20 pr-7 lg:bottom-8 lg:left-8">
                                        <h3 className="text-3xl md:text-4xl lg:text-[2.7rem] font-sans font-bold text-white mb-3 drop-shadow-md leading-[0.95]">{p.title}</h3>
                                        <p className="text-accent font-sans font-bold tracking-[0.18em] uppercase text-[12px] drop-shadow-md">{p.desc}</p>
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
                                            View Details
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover/btn:translate-x-1 transition-transform"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                                        </span>
                                    </div>
                                </div>

                            </div>
                        </div>
                    ))}
                    <div className="hidden lg:flex w-[10vw] flex-shrink-0 items-center justify-center">
                        <h3 className="text-4xl font-serif italic text-primary/30 rotate-90">Gallery End</h3>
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
