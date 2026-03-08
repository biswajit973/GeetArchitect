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
            id: 1, title: "Naik Residence", desc: "Bhawanipatna • Home",
            img: "/project_one_video/RENDER- EXTERIOR@BISWAJIT THAKUR 4.jpg",
            video: ["/project_one_video/EXTRIO.mp4", "/project_one_video/REEL1.mp4"],
            year: "2024",
            simpleDesc: "A family home planned for comfort, light, and good airflow. The layout follows Vaastu ideas and still feels simple and modern.",
            longDesc: [
                "This home was planned for a family that wanted a calm and practical house. We kept the plan open, brought in more daylight, and made the rooms easy to move through.",
                "We used natural materials, good window placement, and simple detailing so the house feels fresh and comfortable every day."
            ],
            features: ["Vaastu based plan", "Good airflow", "Natural light", "Family layout"]
        },
        {
            id: 2, title: "Lumina Workspace", desc: "Office • Interior", img: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80", year: "2023",
            simpleDesc: "An office interior planned to feel bright, open, and easy to work in.",
            longDesc: [
                "The client wanted a workplace that did not feel dull or closed. We opened up the layout and used soft finishes so the office feels more welcoming.",
                "We also planned the lights, desks, and meeting areas carefully so people can work comfortably through the day."
            ],
            features: ["Open layout", "Soft lighting", "Warm materials", "Better work flow"]
        },
        {
            id: 3, title: "Serene Villa", desc: "Home • Building Design", img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80", year: "2022",
            simpleDesc: "A private villa planned to connect the house with the garden and outdoor views.",
            longDesc: [
                "This project was built on a difficult site, so the plan had to work with the land instead of fighting it. We placed the rooms to get better views and better light.",
                "Large openings and simple outdoor links help the house feel open while still staying comfortable and private."
            ],
            features: ["Site based planning", "Open views", "Indoor outdoor link", "Simple modern look"]
        },
        {
            id: 4, title: "Minimal Loft", desc: "City Home • Renovation", img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80", year: "2023",
            simpleDesc: "A home renovation that made a small flat feel open, neat, and easy to live in.",
            longDesc: [
                "The old layout had too many closed rooms and not enough light. We removed extra partitions and made the plan more open.",
                "Simple colors, hidden storage, and clean lines helped the home feel bigger without adding more area."
            ],
            features: ["Open plan", "Hidden storage", "More light", "Clean finish"]
        }
    ];

    return (
        <section ref={sectionRef} id="portfolio" className="bg-background pt-32 pb-20 overflow-hidden relative border-t border-black/5">
            <div className="px-8 max-w-7xl mx-auto mb-16 lg:mb-24">
                <h2 className="text-4xl md:text-6xl font-serif text-primary mb-4">Our Work.</h2>
                <p className="text-xl text-primary/60 font-sans max-w-2xl">Some of the homes and spaces we have worked on.</p>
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
