import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowLeft, X } from 'lucide-react';

const Team = () => {
    const scrollRef = useRef(null);
    const [selectedMember, setSelectedMember] = useState(null);

    const team = [
        {
            id: "TM 01",
            name: "Tanish Sharma",
            role: "Architect",
            meta: "Architecture Planning",
            img: "/teamMembers/tanish-sharma-architect.jpg",
            blurb: "Focused on architectural planning, layout development, and practical design coordination.",
            about: [
                "Tanish Sharma supports the studio's architectural work with a focus on planning, layout clarity, and workable design development.",
                "His role contributes to turning design ideas into well-structured architectural solutions that are easier to understand and execute."
            ]
        },
        {
            id: "TM 02",
            name: "Nikita Agarwal",
            role: "Interior Designer",
            meta: "Interior Styling & Planning",
            img: "/teamMembers/nikita-agarwal-interior-designer.png",
            blurb: "Works on interior concepts that feel premium, practical, and aligned with client needs.",
            about: [
                "Nikita Agarwal works on interior concepts, space detailing, and selections that help each project feel cohesive and refined.",
                "Her work supports interiors that are visually strong while staying practical for daily use and budget goals."
            ]
        },
        {
            id: "TM 03",
            name: "Yash Kumar",
            role: "Interior Designer",
            meta: "Interior Detailing",
            img: "/teamMembers/yash-kumar-interior-designer.jpg",
            blurb: "Supports interior layouts, material direction, and design presentation for client-ready spaces.",
            about: [
                "Yash Kumar contributes to interior design development with attention to usability, finish coordination, and overall visual balance.",
                "His role helps bring clarity to interior decisions so clients can move ahead with more confidence."
            ]
        },
        {
            id: "TM 04",
            name: "Mr. Rajesh Agarwal",
            role: "Vaastu Consultant",
            meta: "Independent Vaastukaar Since 2002",
            img: "/teamMembers/rajesh-agarwal-vaastukar.jpg",
            blurb: "Over two decades of Vaastu guidance for residential, commercial, and industrial spaces.",
            about: [
                "With over two decades of dedicated experience, Mr. Rajesh Agarwal is a highly respected Vaastu Consultant practicing as an independent Vaastukaar since 2002. He combines traditional Vaastu Shastra principles with a practical understanding of modern architecture.",
                "Over the years, he has served clients across India and internationally, offering personalised consultations that support harmony, prosperity, health, and overall well-being.",
                "His expertise covers residential, commercial, and industrial spaces, with solutions tailored to each client's needs to create spaces that support success, stability, and peace."
            ]
        },
        {
            id: "TM 05",
            name: "Er. Abhilash Agrawal",
            role: "Engineer",
            meta: "6 Years Experience",
            img: "/teamMembers/abhilash-agrawal-engineer.jpg",
            blurb: "Registered Engineer, Director Town Planning, Bhubaneswar, Odisha.",
            about: [
                "Er. Abhilash Agrawal brings 6 years of experience with a practical focus on engineering support, technical coordination, and project clarity.",
                "He is a Registered Engineer, Director Town Planning, Bhubaneswar, Odisha, and contributes strong technical understanding to the studio's project process.",
                "His role helps connect planning intent with engineering confidence so projects move forward in a more organised and dependable way."
            ]
        }
    ];

    useEffect(() => {
        if (!selectedMember) {
            document.body.style.overflow = 'auto';
            return;
        }

        document.body.style.overflow = 'hidden';

        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                setSelectedMember(null);
            }
        };

        window.addEventListener('keydown', handleKeyDown);

        return () => {
            document.body.style.overflow = 'auto';
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [selectedMember]);

    const scroll = (offset) => {
        if (scrollRef.current) {
            scrollRef.current.scrollBy({ left: offset, behavior: 'smooth' });
        }
    };

    return (
        <section id="team" className="py-24 pl-8 lg:pl-20 bg-[#FAFAFA] overflow-hidden lg:py-28">
            <div className="max-w-[1400px] mx-auto pr-8 lg:pr-20 mb-12 flex flex-col md:flex-row justify-between items-end gap-8">
                <div>
                    <h3 className="text-accent font-sans uppercase tracking-[0.3em] font-semibold mb-6 flex items-center gap-4">
                        <span className="w-12 h-[1px] bg-accent"></span> Our Team
                    </h3>
                    <h2 className="text-4xl md:text-6xl font-serif text-primary leading-[1.08] tracking-tight">People behind the <span className="italic text-primary/40">studio.</span></h2>
                    <p className="mt-4 max-w-2xl font-sans text-[17px] leading-relaxed text-primary/60">
                        A hands-on team across architecture, interiors, engineering, and Vaastu guidance.
                    </p>
                </div>
                <div className="flex gap-4">
                    <button onClick={() => scroll(-400)} className="w-16 h-16 rounded-full border border-black/10 flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300">
                        <ArrowLeft size={24} />
                    </button>
                    <button onClick={() => scroll(400)} className="w-16 h-16 rounded-full border border-black/10 flex items-center justify-center hover:bg-primary hover:text-white transition-all duration-300">
                        <ArrowRight size={24} />
                    </button>
                </div>
            </div>

            <div
                ref={scrollRef}
                className="flex gap-6 lg:gap-8 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-12 pt-3"
                style={{ paddingRight: '10vw' }}
            >
                {team.map((member, i) => (
                    <div
                        key={i}
                        className="min-w-[300px] lg:min-w-[360px] snap-start bg-white p-4 lg:p-5 rounded-[2.2rem] lg:rounded-[2.6rem] shadow-[0_20px_40px_rgba(0,0,0,0.03)] border border-black/[0.04] group hover:-translate-y-4 hover:shadow-[0_30px_60px_rgba(0,0,0,0.08)] transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] relative flex flex-col cursor-pointer"
                        role="button"
                        tabIndex={0}
                        onClick={() => setSelectedMember(member)}
                        onKeyDown={(event) => {
                            if (event.key === 'Enter' || event.key === ' ') {
                                event.preventDefault();
                                setSelectedMember(member);
                            }
                        }}
                    >

                        {/* Decorative ID Card Edge */}
                        <div className="absolute top-12 left-0 w-2 h-20 bg-accent rounded-r-lg opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

                        <div className="w-full aspect-[4/4.75] bg-background rounded-[1.8rem] lg:rounded-[2.2rem] overflow-hidden relative mb-6">
                            <img src={member.img} alt={member.name} className="w-full h-full object-cover object-top grayscale-[12%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)]" />

                            {/* ID Badge glass overlay */}
                            <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md px-5 py-2.5 rounded-full border border-black/5 flex items-center gap-3">
                                <div className="w-2.5 h-2.5 rounded-full bg-accent/40 group-hover:bg-accent animate-pulse transition-colors duration-500"></div>
                                <span className="font-mono text-[11px] tracking-widest uppercase font-bold text-primary">{member.id}</span>
                            </div>
                        </div>

                        <div className="px-3 pb-3 flex justify-between items-end">
                            <div>
                                <h3 className="font-serif text-[1.75rem] font-bold text-primary mb-2 line-clamp-1">{member.name}</h3>
                                <p className="font-sans text-accent text-sm tracking-widest uppercase font-medium">{member.role}</p>
                                <p className="mt-3 max-w-[240px] font-sans text-[13px] leading-6 text-primary/58">{member.meta}</p>
                                <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-accent/15 bg-accent/[0.04] px-4 py-2 font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-accent">
                                    View Profile
                                </div>
                            </div>
                            <div className="opacity-20 group-hover:opacity-60 transition-opacity duration-700">
                                {/* Barcode SVG Mock */}
                                <svg width="44" height="28" viewBox="0 0 40 24" fill="currentColor" className="text-primary">
                                    <rect x="0" y="0" width="2" height="24" />
                                    <rect x="4" y="0" width="4" height="24" />
                                    <rect x="10" y="0" width="1" height="24" />
                                    <rect x="14" y="0" width="5" height="24" />
                                    <rect x="22" y="0" width="2" height="24" />
                                    <rect x="26" y="0" width="3" height="24" />
                                    <rect x="32" y="0" width="1" height="24" />
                                    <rect x="35" y="0" width="4" height="24" />
                                </svg>
                            </div>
                        </div>

                    </div>
                ))}
            </div>

            {selectedMember && (
                <div
                    className="fixed inset-0 z-[700] flex items-center justify-center bg-[#050505]/70 px-4 py-8 backdrop-blur-sm"
                    onClick={() => setSelectedMember(null)}
                >
                    <div
                        className="relative max-h-[90vh] w-full max-w-5xl overflow-hidden rounded-[2rem] bg-white shadow-[0_40px_120px_rgba(0,0,0,0.28)]"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <button
                            type="button"
                            onClick={() => setSelectedMember(null)}
                            className="absolute right-5 top-5 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white/90 text-primary transition-colors hover:text-accent"
                            aria-label="Close profile"
                        >
                            <X size={18} />
                        </button>

                        <div className="grid lg:grid-cols-[minmax(280px,360px)_1fr]">
                            <div className="relative min-h-[360px] bg-[#f5f0eb]">
                                <img
                                    src={selectedMember.img}
                                    alt={selectedMember.name}
                                    className="h-full w-full object-cover object-top"
                                />
                                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent px-8 pb-8 pt-20 text-white">
                                    <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.24em] text-white/72">{selectedMember.id}</p>
                                    <h3 className="mt-3 font-serif text-3xl font-bold leading-tight">{selectedMember.name}</h3>
                                    <p className="mt-2 font-sans text-sm uppercase tracking-[0.24em] text-white/80">{selectedMember.role}</p>
                                </div>
                            </div>

                            <div className="max-h-[90vh] overflow-y-auto px-8 py-10 lg:px-12 lg:py-12">
                                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-accent/15 bg-accent/[0.04] px-4 py-2 font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-accent">
                                    {selectedMember.meta}
                                </div>

                                <p className="max-w-2xl font-sans text-lg leading-8 text-primary/72">
                                    {selectedMember.blurb}
                                </p>

                                <div className="mt-8 space-y-5">
                                    {selectedMember.about.map((paragraph) => (
                                        <p key={paragraph} className="font-sans text-[15px] leading-8 text-primary/68">
                                            {paragraph}
                                        </p>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
};
export default Team;
