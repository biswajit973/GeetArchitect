import React, { useRef } from 'react';
import { ArrowRight, ArrowLeft } from 'lucide-react';

const Team = () => {
    const scrollRef = useRef(null);

    const team = [
        { id: "ID: 101", name: "Rohan Varma", role: "Senior Architect", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=600&h=800" },
        { id: "ID: 102", name: "Priya Desai", role: "Lead Interior Designer", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600&h=800" },
        { id: "ID: 103", name: "Aman Gupta", role: "Vaastu Consultant", img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=600&h=800" },
        { id: "ID: 104", name: "Neha Sharma", role: "Project Manager", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=600&h=800" },
        { id: "ID: 105", name: "Karan Singh", role: "3D Visualizer", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=600&h=800" }
    ];

    const scroll = (offset) => {
        if (scrollRef.current) {
            scrollRef.current.scrollBy({ left: offset, behavior: 'smooth' });
        }
    };

    return (
        <section id="team" className="py-40 pl-8 lg:pl-20 bg-[#FAFAFA] overflow-hidden">
            <div className="max-w-[1400px] mx-auto pr-8 lg:pr-20 mb-16 flex flex-col md:flex-row justify-between items-end gap-8">
                <div>
                    <h3 className="text-accent font-sans uppercase tracking-[0.3em] font-semibold mb-6 flex items-center gap-4">
                        <span className="w-12 h-[1px] bg-accent"></span> Our Team
                    </h3>
                    <h2 className="text-5xl md:text-7xl font-serif text-primary leading-[1.1] tracking-tight">People in the <span className="italic text-primary/40">studio.</span></h2>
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
                className="flex gap-8 lg:gap-12 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-16 pt-4"
                style={{ paddingRight: '10vw' }}
            >
                {team.map((member, i) => (
                    <div key={i} className="min-w-[320px] lg:min-w-[400px] snap-start bg-white p-5 lg:p-6 rounded-[2.5rem] lg:rounded-[3rem] shadow-[0_20px_40px_rgba(0,0,0,0.03)] border border-black/[0.04] group hover:-translate-y-4 hover:shadow-[0_30px_60px_rgba(0,0,0,0.08)] transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] relative flex flex-col cursor-pointer">

                        {/* Decorative ID Card Edge */}
                        <div className="absolute top-12 left-0 w-2 h-20 bg-accent rounded-r-lg opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>

                        <div className="w-full aspect-[4/5] bg-background rounded-[2rem] lg:rounded-[2.5rem] overflow-hidden relative mb-8">
                            <img src={member.img} alt={member.name} className="w-full h-full object-cover grayscale-[40%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)]" />

                            {/* ID Badge glass overlay */}
                            <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md px-5 py-2.5 rounded-full border border-black/5 flex items-center gap-3">
                                <div className="w-2.5 h-2.5 rounded-full bg-accent/40 group-hover:bg-accent animate-pulse transition-colors duration-500"></div>
                                <span className="font-mono text-[11px] tracking-widest uppercase font-bold text-primary">{member.id}</span>
                            </div>
                        </div>

                        <div className="px-4 pb-4 flex justify-between items-end">
                            <div>
                                <h3 className="font-serif text-3xl font-bold text-primary mb-2 line-clamp-1">{member.name}</h3>
                                <p className="font-sans text-accent text-sm tracking-widest uppercase font-medium">{member.role}</p>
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
        </section>
    );
};
export default Team;
