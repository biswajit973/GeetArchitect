import React from 'react';

const CareersPage = () => {
    const openings = [
        { role: "Senior Interior Designer", exp: "5+ Years", type: "Full Time", location: "Junagarh Studio" },
        { role: "Junior Architect", exp: "1-3 Years", type: "Full Time", location: "Junagarh Studio" },
        { role: "3D Visualizer Specialist", exp: "3+ Years", type: "Remote / Hybrid", location: "Flexible" }
    ];

    return (
        <main className="min-h-screen bg-white">
            <div data-theme="dark" className="pt-40 pb-32 px-8 text-white relative overflow-hidden min-h-[75vh] flex items-center">

                {/* Immersive Video Background */}
                <div className="absolute inset-0 z-0 bg-primary">
                    <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-full object-cover opacity-50 scale-105"
                    >
                        <source src="/intro.mp4" type="video/mp4" />
                    </video>
                    <div className="absolute inset-0 bg-gradient-to-r from-primary/90 via-primary/50 to-transparent mix-blend-multiply"></div>
                    <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-white via-white/80 to-transparent z-10"></div>
                </div>

                <div className="max-w-7xl mx-auto relative z-10 w-full pt-10">
                    <h3 className="text-accent font-sans uppercase tracking-[0.3em] font-semibold mb-6 flex items-center gap-4">
                        <span className="w-12 h-[1px] bg-accent"></span> Studio Opportunities
                    </h3>
                    <h1 className="text-6xl md:text-8xl font-serif mb-8 leading-[1.1] tracking-tight drop-shadow-xl">
                        Build with <br /><span className="italic text-white/60">the Best.</span>
                    </h1>
                    <p className="text-xl text-white/80 max-w-2xl font-sans leading-relaxed mb-16 drop-shadow-lg">
                        We are constantly seeking brilliant, obsessive minds in architecture and design. If you believe your craft can elevate our sanctuary, explore our open roles below.
                    </p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-8 py-24">
                <div className="space-y-6">
                    {openings.map((job, i) => (
                        <div key={i} className="group border border-black/5 hover:border-black/20 bg-[#FAFAFA] hover:bg-white p-8 md:p-10 rounded-[2.5rem] transition-all duration-500 shadow-sm hover:shadow-[0_20px_50px_rgba(0,0,0,0.06)] flex flex-col md:flex-row justify-between items-start md:items-center cursor-pointer overflow-hidden relative">
                            <div className="absolute left-0 top-0 h-full w-2 bg-accent scale-y-0 group-hover:scale-y-100 transition-transform origin-top duration-500"></div>

                            <div className="mb-6 md:mb-0">
                                <h2 className="text-3xl font-serif font-bold text-primary mb-5 group-hover:text-accent transition-colors">{job.role}</h2>
                                <div className="flex flex-wrap gap-3 text-[11px] md:text-xs font-sans font-bold text-primary/60 uppercase tracking-widest">
                                    <span className="bg-black/5 px-4 py-2 rounded-full border border-black/5">{job.exp}</span>
                                    <span className="bg-black/5 px-4 py-2 rounded-full border border-black/5">{job.type}</span>
                                    <span className="bg-black/5 px-4 py-2 rounded-full border border-black/5">{job.location}</span>
                                </div>
                            </div>

                            <button className="md:flex items-center gap-4 text-primary font-bold uppercase tracking-widest font-sans text-sm group-hover:-translate-x-4 transition-transform duration-500 mt-4 md:mt-0">
                                Apply Now <span className="hidden md:block w-8 h-[2px] bg-primary group-hover:w-16 transition-all duration-500"></span>
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </main>
    );
};
export default CareersPage;
