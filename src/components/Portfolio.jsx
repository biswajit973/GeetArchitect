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
        e?.stopPropagation();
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
            cardBlurb: "Daylit family home.",
            simpleDesc: "A Vaastu-aware family home shaped for daylight, airflow, and comfortable daily living.",
            longDesc: [
                "This residence was planned for a family that wanted a practical home with strong natural light, easy movement, and a calm everyday feel. We balanced Vaastu inputs with a clean modern layout.",
                "The result is a home that feels open, efficient, and well connected to daily routines without adding unnecessary complexity."
            ],
            features: ["Vaastu planning", "Family zoning", "Natural light", "Airflow"]
        },
        {
            id: 2, title: "Lumina Workspace", desc: "Raipur • Commercial Interior", img: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80", year: "2024",
            cardBlurb: "Efficient modern workspace.",
            simpleDesc: "A commercial workspace planned to feel efficient, bright, and client-ready from entry to meeting areas.",
            longDesc: [
                "The client needed a space that supported team flow, visiting clients, and daily operations without feeling heavy or closed. We opened up the layout and gave each zone a clear purpose.",
                "Lighting, material choices, and circulation were handled together so the space feels professional, comfortable, and easy to maintain."
            ],
            features: ["Commercial interior", "Work flow", "Meeting zones", "Lighting plan"]
        },
        {
            id: 3, title: "Campus Resource Centre", desc: "Kalahandi • Institutional", img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80", year: "2023",
            cardBlurb: "Clear durable campus block.",
            simpleDesc: "An institutional block designed for easy movement, better supervision, and durable day-to-day use.",
            longDesc: [
                "This project focused on clarity, durability, and better everyday usability for staff and users. We prioritised movement patterns, visible circulation, and easy-to-maintain planning decisions.",
                "The design keeps the building practical to operate while still giving it a clean and well-composed architectural identity."
            ],
            features: ["Institutional planning", "Clear circulation", "Durable finishes", "Low maintenance"]
        },
        {
            id: 4, title: "Urban Loft Renewal", desc: "Bhubaneswar • Interior Upgrade", img: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80", year: "2023",
            cardBlurb: "Calm compact refresh.",
            simpleDesc: "A compact interior upgrade that made the home feel larger, calmer, and more efficient.",
            longDesc: [
                "The existing layout felt tight and visually heavy, so we reorganised the plan for better openness, cleaner storage, and more comfortable day-to-day use.",
                "With disciplined detailing and simple finishes, the space now feels more premium without losing budget control."
            ],
            features: ["Space saving", "Storage", "Clean finishes", "Better usability"]
        }
    ];

    const carouselProjects = [...projects, ...projects];

    const renderProjectCard = (project, key, sizeClass = "aspect-[4/5.2]") => (
        <article
            key={key}
            className={`portfolio-card group w-full cursor-pointer ${sizeClass}`}
            role="button"
            tabIndex={0}
            onClick={(event) => handleReadMore(project, event)}
            onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    handleReadMore(project, event);
                }
            }}
            aria-label={`View details for ${project.title}`}
        >
            <div className="relative h-full w-full overflow-hidden rounded-[2rem] border border-black/8 bg-primary shadow-[0_24px_60px_rgba(0,0,0,0.12)] transition-all duration-700 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-1.5 group-hover:shadow-[0_34px_74px_rgba(0,0,0,0.16)]">
                <img
                    src={project.img}
                    alt={project.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#081226]/58 via-[#081226]/8 to-black/10 transition-opacity duration-500 group-hover:from-[#081226]/66"></div>

                <div className="absolute left-5 top-5 z-20 h-2.5 w-2.5 rounded-full bg-white/72 shadow-[0_0_18px_rgba(255,255,255,0.38)]"></div>

                <div className="absolute inset-x-5 bottom-5 z-20 transition-opacity duration-300 lg:group-hover:opacity-0">
                    <h3 className="text-[1.7rem] font-sans font-bold leading-[0.98] text-white drop-shadow-[0_8px_20px_rgba(0,0,0,0.32)] sm:text-[1.85rem] xl:text-[2rem]">
                        {project.title}
                    </h3>
                </div>

                <div className="absolute inset-x-4 bottom-4 z-30 rounded-[1.55rem] border border-white/24 bg-[linear-gradient(180deg,rgba(255,255,255,0.68),rgba(244,240,234,0.52))] shadow-[0_22px_42px_rgba(16,39,82,0.14)] backdrop-blur-xl opacity-100 translate-y-0 transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] lg:inset-x-5 lg:bottom-5 lg:opacity-0 lg:translate-y-7 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
                    <div className="p-4 lg:p-5">
                        <p className="mb-2 text-[10.5px] font-sans font-semibold uppercase tracking-[0.18em] text-[#102752]/70">
                            {project.desc}
                        </p>

                        <div className="border-t border-black/10 pt-4">
                            <p className="text-[13px] leading-[1.55] text-primary/82 lg:text-[13.5px]">
                                {project.cardBlurb}
                            </p>
                            <div className="mt-4 flex items-center justify-end gap-3">
                                <span className="inline-flex items-center gap-2 rounded-full border border-[#102752]/12 bg-white/52 px-3 py-1.5 font-sans text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#102752] shadow-[0_10px_18px_rgba(16,39,82,0.08)] transition-transform duration-300 group-hover:translate-x-0.5">
                                    View Details
                                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <line x1="5" y1="12" x2="19" y2="12"></line>
                                        <polyline points="12 5 19 12 12 19"></polyline>
                                    </svg>
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </article>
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
                                className="w-[calc((100vw-11rem)/4)] min-w-[14.25rem] max-w-[18.5rem] xl:w-[calc((100vw-15rem)/4)] 2xl:w-[18.5rem]"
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
