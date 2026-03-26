import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CaseStudyModal from './CaseStudyModal';

gsap.registerPlugin(ScrollTrigger);

const Portfolio = () => {
    const sectionRef = useRef(null);
    const trackRef = useRef(null);
    const carouselTweenRef = useRef(null);
    const [selectedProject, setSelectedProject] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleReadMore = (project, e) => {
        // Stop bubbling to prevent weird outer hover triggers
        e.stopPropagation();
        setSelectedProject(project);
        setIsModalOpen(true);
    };

    useEffect(() => {
        let resizeTimeout;
        let ctx = gsap.context(() => {
            const buildCarousel = () => {
                carouselTweenRef.current?.kill();
                const track = trackRef.current;
                if (!track) return;

                gsap.set(track, { x: 0 });

                const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                if (prefersReducedMotion || window.innerWidth < 1024) return;

                const singleSetWidth = track.scrollWidth / 2;
                if (!singleSetWidth) return;

                carouselTweenRef.current = gsap.to(track, {
                    x: -singleSetWidth,
                    duration: singleSetWidth / 42,
                    ease: "none",
                    repeat: -1,
                });
            };

            gsap.from(".portfolio-card", {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: "top 72%"
                },
                y: 50,
                opacity: 0,
                duration: 1,
                stagger: 0.12,
                ease: "power2.out"
            });

            buildCarousel();

            const handleResize = () => {
                window.clearTimeout(resizeTimeout);
                resizeTimeout = window.setTimeout(buildCarousel, 100);
            };

            window.addEventListener("resize", handleResize, { passive: true });

            return () => {
                window.clearTimeout(resizeTimeout);
                window.removeEventListener("resize", handleResize);
            };
        }, sectionRef);

        return () => {
            carouselTweenRef.current?.kill();
            ctx.revert();
        };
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

    const carouselProjects = [...projects, ...projects];

    const renderProjectCard = (project, key, sizeClass = "aspect-[4/4.7]") => (
        <div key={key} className={`portfolio-card group w-full cursor-pointer [perspective:1500px] ${sizeClass}`}>
            <div className="relative h-full w-full rounded-[2rem] shadow-xl transition-all duration-[1200ms] ease-[cubic-bezier(0.23,1,0.32,1)] [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] hover:shadow-[0_40px_80px_rgba(0,0,0,0.15)]">
                <div className="absolute inset-0 overflow-hidden rounded-[2rem] bg-primary [backface-visibility:hidden]">
                    <div className="absolute inset-0 z-10 bg-gradient-to-t from-primary/80 via-transparent to-black/20 mix-blend-multiply"></div>
                    <img
                        src={project.img}
                        alt={project.title}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-[1200ms] ease-in-out group-hover:scale-110"
                    />
                    <div className="absolute bottom-5 left-5 z-20 pr-5 lg:bottom-6 lg:left-6">
                        <h3 className="mb-2 text-[1.7rem] font-sans font-bold leading-[0.98] text-white drop-shadow-md sm:text-[1.95rem] xl:text-[2.2rem]">
                            {project.title}
                        </h3>
                        <p className="text-[10.5px] font-sans font-bold uppercase tracking-[0.17em] text-accent drop-shadow-md xl:text-[11px]">
                            {project.desc}
                        </p>
                    </div>
                    <div className="absolute right-5 top-5 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-white/80 lg:right-6 lg:top-6">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.59-9.21l-5.46 3.6" />
                        </svg>
                    </div>
                </div>

                <div className="absolute inset-0 flex flex-col justify-center rounded-[2rem] border border-black/10 bg-[#FAFAFA] p-7 [backface-visibility:hidden] [transform:rotateY(180deg)] lg:p-8">
                    <h3 className="mb-4 text-[2rem] font-serif font-bold text-primary xl:text-[2.1rem]">{project.title}</h3>
                    <p className="mb-7 text-[15px] leading-relaxed text-primary/70 xl:text-[1rem]">
                        {project.simpleDesc}
                    </p>
                    <div
                        onClick={(e) => handleReadMore(project, e)}
                        className="group/btn mt-auto flex cursor-pointer items-center justify-between border-t border-black/10 pt-5"
                    >
                        <span className="font-mono text-sm font-bold tracking-[0.28em] text-accent">YEAR: {project.year}</span>
                        <span className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-primary transition-colors group-hover/btn:text-accent">
                            View Details
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover/btn:translate-x-1">
                                <line x1="5" y1="12" x2="19" y2="12"></line>
                                <polyline points="12 5 19 12 12 19"></polyline>
                            </svg>
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );

    return (
        <section ref={sectionRef} id="portfolio" className="relative overflow-visible border-t border-black/5 bg-background pt-20 pb-16 lg:pt-24 lg:pb-[4.5rem]">
            <div className="mx-auto mb-12 max-w-7xl px-8 lg:mb-16">
                <h2 className="mb-3 text-4xl font-serif text-primary md:text-5xl">Selected Projects.</h2>
                <p className="max-w-3xl font-sans text-[17px] leading-relaxed text-primary/60 md:text-[18px]">Residential, commercial, institutional, and interior work shaped around function, budget, and long-term usability.</p>
            </div>

            <div className="px-8 lg:hidden">
                <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 sm:grid-cols-2">
                    {projects.map((project) => renderProjectCard(project, project.id, "aspect-[16/10]"))}
                </div>
            </div>

            <div className="hidden lg:block">
                <div className="mx-auto max-w-[1560px] overflow-hidden px-8">
                    <div
                        ref={trackRef}
                        className="flex w-max gap-6 py-3 xl:gap-7"
                        onMouseEnter={() => carouselTweenRef.current?.pause()}
                        onMouseLeave={() => carouselTweenRef.current?.play()}
                    >
                        {carouselProjects.map((project, index) => (
                            <div
                                key={`${project.id}-${index}`}
                                className="w-[calc((100vw-11rem)/4)] min-w-[13rem] max-w-[17.25rem] xl:w-[calc((100vw-15rem)/4)] 2xl:w-[17.25rem]"
                                aria-hidden={index >= projects.length}
                            >
                                {renderProjectCard(project, `${project.id}-card-${index}`)}
                            </div>
                        ))}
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
