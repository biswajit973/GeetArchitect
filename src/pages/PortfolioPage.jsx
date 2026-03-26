import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Portfolio from '../components/Portfolio';

gsap.registerPlugin(ScrollTrigger);

const PortfolioPage = () => {
    const pageRef = useRef(null);
    const [activePdf, setActivePdf] = useState(null);

    const projectIndex = [
        { id: '01', title: 'Naik Residence', meta: 'Bhawanipatna, Odisha • Residential' },
        { id: '02', title: 'Lumina Workspace', meta: 'Raipur • Commercial Interior' },
        { id: '03', title: 'Campus Resource Centre', meta: 'Kalahandi • Institutional' },
        { id: '04', title: 'Urban Loft Renewal', meta: 'Bhubaneswar • Interior Upgrade' },
    ];

    const drawingFiles = [
        "00- FRONT PAGE@BISWAJIT THAKUR.pdf",
        "01- SITE PLAN@BISWAJIT THAKUR.pdf",
        "02-FLOOR PLAN@BISWAJIT THAKUR.pdf",
        "03-MASONARY PLAN@BISWAJIT THAKUR.pdf",
        "04-DOORANDWINDOW@BISWAJIT THAKUR.pdf",
        "05-COLUMN AND FOOTING PLAN@BISWAJIT THAKUR.pdf",
        "06-EXCAVATION LAYOUT@BISWAJIT THAKUR.pdf",
        "07-CENTERLINE PLAN@BISWAJIT THAKUR.pdf",
        "08-PLINTH BEAM PLAN@BISWAJIT THAKUR.pdf",
        "09-COLUMN BEAM DETAILS@BISWAJIT THAKUR.pdf"
    ];

    useEffect(() => {
        let ctx = gsap.context(() => {
            gsap.from(".header-reveal", { y: 80, opacity: 0, duration: 1.5, stagger: 0.2, ease: "power3.out" });
            gsap.from(".gallery-item", {
                y: 100, opacity: 0, duration: 1.2, stagger: 0.1, ease: "power2.out",
                scrollTrigger: { trigger: ".gallery-grid", start: "top 75%" }
            });
        }, pageRef);
        return () => ctx.revert();
    }, []);

    useEffect(() => {
        document.body.style.overflow = activePdf ? 'hidden' : 'auto';
        return () => {
            document.body.style.overflow = 'auto';
        };
    }, [activePdf]);

    return (
        <main ref={pageRef} data-theme="dark" className="relative min-h-screen bg-[#0A0A0A] text-white pt-40 pb-20 overflow-hidden">

            {/* Immersive Dark Video Background */}
            <div className="absolute top-0 left-0 w-full h-[85vh] z-0 pointer-events-none">
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover opacity-40 mix-blend-luminosity"
                >
                    <source src="/intro.mp4" type="video/mp4" />
                </video>
                {/* Gradient fades perfectly into the #0A0A0A solid background color below */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/60 to-transparent z-10"></div>
                <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-transparent to-transparent z-10"></div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-8 mb-24 min-h-[45vh] flex flex-col justify-center mt-12">
                <h3 className="header-reveal text-accent font-sans uppercase tracking-[0.3em] font-semibold mb-6 flex items-center gap-4">
                    <span className="w-12 h-[1px] bg-accent"></span> Our Work
                </h3>
                <h1 className="header-reveal text-6xl md:text-8xl font-serif leading-[1.1] mb-8 tracking-tight drop-shadow-2xl">
                    Projects shaped around <br /><span className="italic text-white/40">function, beauty, and value.</span>
                </h1>
                <p className="header-reveal text-xl text-white/70 max-w-2xl font-sans leading-relaxed drop-shadow-md">
                    Explore residential, commercial, institutional, and interior work planned around client needs, site conditions, and clear execution.
                </p>
            </div>

            {/* Horizontal Side-Scroll Primary Gallery */}
            <Portfolio />

            {/* Minimal Subtle Case Studies List */}
            <div className="max-w-7xl mx-auto px-8 mt-32 mb-10">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 border-b border-white/10 pb-6">
                    <h2 className="text-3xl font-serif font-bold header-reveal text-white">Project List.</h2>
                    <p className="text-white/40 font-mono text-xs tracking-widest mt-4 md:mt-0 header-reveal">INDEX</p>
                </div>

                <div className="flex flex-col border-t border-white/5">
                    {projectIndex.map((project) => (
                        <div key={project.id} className="group flex flex-col sm:flex-row sm:items-center justify-between py-6 border-b border-white/5 hover:bg-white/5 transition-colors cursor-pointer px-4">
                            <div className="flex items-center gap-6 sm:gap-12">
                                <span className="font-mono text-sm text-white/30 group-hover:text-accent transition-colors">{project.id}</span>
                                <h3 className="font-serif text-xl sm:text-2xl font-bold text-white/80 group-hover:text-white transition-colors">{project.title}</h3>
                            </div>
                            <div className="mt-4 sm:mt-0 flex items-center gap-6">
                                <p className="font-sans text-white/40 text-xs tracking-widest uppercase">{project.meta}</p>
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white/20 group-hover:text-white transition-colors"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Gallery Section */}
            <div className="max-w-7xl mx-auto px-8 mt-40 pt-32 border-t border-white/10 relative z-10">
                <div className="mb-20">
                    <h3 className="header-reveal text-accent font-sans uppercase tracking-[0.3em] font-semibold mb-6 flex items-center gap-4">
                        <span className="w-12 h-[1px] bg-accent"></span> More Project Files
                    </h3>
                    <h2 className="header-reveal text-5xl md:text-7xl font-serif font-bold text-white leading-tight">Gallery.</h2>
                </div>

                {/* Plans Subsection */}
                <div className="mb-32">
                    <h3 className="text-3xl font-serif font-bold mb-12 border-b border-white/10 pb-6 header-reveal">Drawings</h3>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {drawingFiles.map((pdf, i) => (
                            <div key={i} className="gallery-item w-full bg-white/5 rounded-3xl overflow-hidden shadow-xl border border-white/10 flex flex-col">
                                <div className="p-4 bg-white/10 border-b border-white/10 flex justify-between items-center">
                                    <span className="font-sans font-bold text-sm tracking-wide line-clamp-1">{pdf.replace('@BISWAJIT THAKUR.pdf', '').replace('.pdf', '')}</span>
                                    <div className="flex items-center gap-2">
                                        <button
                                            type="button"
                                            onClick={() => setActivePdf(pdf)}
                                            className="rounded-full border border-white/12 bg-white/8 px-3 py-1 text-[10px] font-mono uppercase tracking-[0.18em] text-white/80 transition-colors hover:bg-white/16 hover:text-white"
                                        >
                                            Enlarge
                                        </button>
                                        <a href={`/plansPDFs/${pdf}`} target="_blank" rel="noopener noreferrer" className="bg-accent/20 hover:bg-accent text-accent hover:text-white px-3 py-1 rounded-full text-xs font-mono transition-colors">Open</a>
                                    </div>
                                </div>
                                <div className="relative aspect-[1.42/1] w-full overflow-hidden bg-white">
                                    <iframe
                                        src={`/plansPDFs/${pdf}#toolbar=0&navpanes=0&scrollbar=0&view=FitH&zoom=135`}
                                        className="absolute left-1/2 top-1/2 block h-[108%] w-[108%] -translate-x-1/2 -translate-y-1/2 border-0 bg-white"
                                        title={pdf}
                                        loading="lazy"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Project Medias Subsection */}
                <div className="mb-20">
                    <h3 className="text-3xl font-serif font-bold mb-12 border-b border-white/10 pb-6 header-reveal">Project Media</h3>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        <div className="gallery-item overflow-hidden rounded-[2rem] bg-black border border-white/10 aspect-video">
                            <video src="/project_one_video/Exterior.mp4" controls autoPlay loop muted playsInline className="w-full h-full object-cover" />
                        </div>
                        <div className="gallery-item overflow-hidden rounded-[2rem] bg-black border border-white/10 aspect-video">
                            <video src="/project_one_video/EXTRIO.mp4" controls autoPlay loop muted playsInline className="w-full h-full object-cover" />
                        </div>
                        <div className="gallery-item overflow-hidden rounded-[2rem] bg-black border border-white/10 aspect-video">
                            <video src="/project_one_video/REEL1.mp4" controls autoPlay loop muted playsInline className="w-full h-full object-contain mx-auto" />
                        </div>
                        <div className="gallery-item overflow-hidden rounded-[2rem] bg-black border border-white/10 aspect-video flex items-center justify-center">
                            <img src="/project_one_video/RENDER- EXTERIOR@BISWAJIT THAKUR 4.jpg" alt="Exterior Render" className="w-full h-full object-cover" />
                        </div>
                    </div>
                </div>
            </div>

            {activePdf && (
                <div className="fixed inset-0 z-[800] flex items-center justify-center bg-black/78 px-4 py-6 backdrop-blur-md" onClick={() => setActivePdf(null)}>
                    <div className="relative flex h-[92vh] w-full max-w-7xl flex-col overflow-hidden rounded-[2rem] border border-white/10 bg-[#121212] shadow-[0_40px_120px_rgba(0,0,0,0.45)]" onClick={(event) => event.stopPropagation()}>
                        <div className="flex items-center justify-between border-b border-white/10 bg-white/6 px-5 py-4">
                            <div className="min-w-0">
                                <p className="truncate font-sans text-sm font-semibold tracking-wide text-white">
                                    {activePdf.replace('@BISWAJIT THAKUR.pdf', '').replace('.pdf', '')}
                                </p>
                                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-white/45">
                                    Drawing Preview
                                </p>
                            </div>
                            <div className="flex items-center gap-2">
                                <a
                                    href={`/plansPDFs/${activePdf}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="rounded-full border border-white/12 bg-white/8 px-3.5 py-2 text-[10px] font-mono uppercase tracking-[0.18em] text-white/82 transition-colors hover:bg-white/16 hover:text-white"
                                >
                                    Open Tab
                                </a>
                                <button
                                    type="button"
                                    onClick={() => setActivePdf(null)}
                                    className="rounded-full border border-white/12 bg-white/8 px-3.5 py-2 text-[10px] font-mono uppercase tracking-[0.18em] text-white/82 transition-colors hover:bg-white/16 hover:text-white"
                                >
                                    Close
                                </button>
                            </div>
                        </div>

                        <div className="relative flex-1 bg-white">
                            <iframe
                                src={`/plansPDFs/${activePdf}#toolbar=0&navpanes=0&scrollbar=0&view=FitH&zoom=150`}
                                className="absolute left-1/2 top-1/2 block h-[104%] w-[104%] -translate-x-1/2 -translate-y-1/2 border-0 bg-white"
                                title={activePdf}
                            />
                        </div>
                    </div>
                </div>
            )}
        </main>
    );
};
export default PortfolioPage;
