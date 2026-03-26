import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { BadgePercent, Compass, FileCheck2, ScanEye } from 'lucide-react';
import { WHATSAPP_URL } from '../constants/contact';

const CHOOSE_US_POINTS = [
    {
        icon: BadgePercent,
        title: 'Save 10-20% Cost',
        detail: 'Smart planning from the start.',
    },
    {
        icon: Compass,
        title: 'Vaastu-Led Design',
        detail: 'Balanced layouts with modern use.',
    },
    {
        icon: ScanEye,
        title: 'Clear 3D Visuals',
        detail: 'See the space before site work.',
    },
    {
        icon: FileCheck2,
        title: 'Easy Approvals',
        detail: 'Drawings and approvals under one roof.',
    },
];

const Hero2 = () => {
    const containerRef = useRef(null);
    const videoRef = useRef(null);
    const frontVideoRef = useRef(null);
    const backVideoRef = useRef(null);
    const [typedText, setTypedText] = useState("");
    const [mediaIndex, setMediaIndex] = useState(0);
    const [isFrontPlaying, setIsFrontPlaying] = useState(true);
    const [isBackPlaying, setIsBackPlaying] = useState(true);

    const toggleFrontPlay = (e) => {
        e.stopPropagation();
        if (frontVideoRef.current) {
            if (isFrontPlaying) frontVideoRef.current.pause();
            else frontVideoRef.current.play();
            setIsFrontPlaying(!isFrontPlaying);
        }
    };

    const toggleBackPlay = (e) => {
        e.stopPropagation();
        if (backVideoRef.current) {
            if (isBackPlaying) backVideoRef.current.pause();
            else backVideoRef.current.play();
            setIsBackPlaying(!isBackPlaying);
        }
    };

    const words = ["Vaastu-aware homes.", "Cost-efficient interiors.", "Smarter workspaces."];

    useEffect(() => {
        let currentWordIndex = 0;
        let currentCharIndex = 0;
        let isDeleting = false;
        let timeout;

        const type = () => {
            const currentWord = words[currentWordIndex];

            if (isDeleting) {
                setTypedText(currentWord.substring(0, currentCharIndex - 1));
                currentCharIndex--;
            } else {
                setTypedText(currentWord.substring(0, currentCharIndex + 1));
                currentCharIndex++;
            }

            if (!isDeleting && currentCharIndex === currentWord.length) {
                isDeleting = true;
                timeout = setTimeout(type, 2000);
            } else if (isDeleting && currentCharIndex === 0) {
                isDeleting = false;
                currentWordIndex = (currentWordIndex + 1) % words.length;
                timeout = setTimeout(type, 500);
            } else {
                timeout = setTimeout(type, isDeleting ? 50 : 100);
            }
        };

        timeout = setTimeout(type, 3800);
        return () => clearTimeout(timeout);
    }, []);

    useEffect(() => {
        let ctx = gsap.context(() => {
            const tl = gsap.timeline({ delay: 3.6 });
            tl.from(".hero-text", { y: 60, opacity: 0, duration: 1, stagger: 0.2, ease: "power3.out" })
                .from(".hero-btn", { y: 20, opacity: 0, duration: 0.8, ease: "power2.out" }, "-=0.4")
                .from(videoRef.current, { x: 100, opacity: 0, rotation: 5, duration: 1.2, ease: "power3.out" }, "-=0.8");

            gsap.to(".hero-bg", {
                scale: 1.05,
                duration: 20,
                ease: "sine.inOut"
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} id="hero-2" className="relative min-h-screen flex flex-col justify-center px-8 md:px-20 overflow-hidden bg-background pt-24 pb-12">
            <div className="hero-bg absolute inset-0 z-0 opacity-15 bg-[url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80')] bg-cover bg-center origin-center"></div>
            <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-background via-background/90 to-transparent z-0"></div>

            <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12 mt-10">
                <div className="max-w-3xl flex-1">
                    <h2 className="hero-text text-accent font-sans uppercase tracking-[0.2em] font-semibold mb-6">Why Clients Choose Us</h2>
                    <h1 className="hero-text text-6xl md:text-8xl lg:text-[7rem] font-sans font-bold text-primary leading-[1] mb-2 tracking-tight">Designing smart,</h1>
                    <div className="h-[7rem] md:h-[13rem] lg:h-[15rem] mb-4 md:mb-8">
                        <h1 className="hero-text text-5xl md:text-7xl lg:text-[6rem] font-serif italic text-primary leading-[1.2]">
                            {typedText}<span className="inline-block w-1 h-[3.5rem] md:h-[5rem] lg:h-[6rem] bg-accent ml-2 animate-pulse align-middle"></span>
                        </h1>
                    </div>
                    <p className="hero-text text-xl text-primary/70 max-w-xl mb-10 leading-relaxed font-sans cursor-text">
                        From concept design to approvals, working drawings, and 3D visualisation, we help you make clear decisions and avoid costly site changes later.
                    </p>
                    <div className="hero-text mb-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-4 xl:gap-4">
                        {CHOOSE_US_POINTS.map(({ icon: Icon, title, detail }) => (
                            <div
                                key={title}
                                className="group relative overflow-hidden rounded-[1.4rem] border border-[#ddd5cb] bg-white/78 px-4 py-4 shadow-[0_14px_32px_rgba(16,39,82,0.06)] backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_rgba(138,21,56,0.1)] xl:min-h-[168px] xl:px-5 xl:py-5"
                            >
                                <div className="absolute right-0 top-0 h-16 w-16 rounded-full bg-[radial-gradient(circle,rgba(138,21,56,0.14),transparent_68%)] blur-2xl transition-opacity duration-300 group-hover:opacity-100"></div>
                                <div className="relative flex h-full flex-col items-start">
                                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#8A1538]/12 bg-[#8A1538]/[0.06] text-accent shadow-[inset_0_1px_0_rgba(255,255,255,0.8)]">
                                        <Icon size={18} strokeWidth={1.9} />
                                    </span>
                                    <div className="mt-4 w-full">
                                        <span className="inline-flex max-w-full rounded-full border border-[#8A1538]/10 bg-[#8A1538]/[0.05] px-3 py-1.5 text-[11px] font-semibold uppercase leading-[1.25] tracking-[0.08em] text-primary">
                                            {title}
                                        </span>
                                        <p className="mt-3 max-w-[22ch] text-[13px] leading-[1.6] text-primary/66 text-balance xl:max-w-[19ch]">
                                            {detail}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="hero-text mb-10 flex flex-wrap gap-3 text-[11px] font-sans font-semibold uppercase tracking-[0.2em] text-primary/70">
                        <span className="rounded-full border border-primary/10 bg-white/70 px-4 py-2">150+ Projects Since 2022</span>
                        <span className="rounded-full border border-primary/10 bg-white/70 px-4 py-2">Residential • Commercial • Interiors</span>
                        <span className="rounded-full border border-primary/10 bg-white/70 px-4 py-2">Council of Architecture</span>
                    </div>
                    <div className="flex flex-wrap gap-4">
                        <button onClick={() => document.getElementById('connect-btn')?.click()} className="hero-btn magnetic-btn bg-accent text-white px-8 py-4 rounded-[2rem] font-medium text-lg hover:bg-white hover:text-primary shadow-xl transition-all">
                            Get Free Consultation
                        </button>
                        <a
                            href={WHATSAPP_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hero-btn rounded-[2rem] border border-primary/10 bg-white px-8 py-4 font-medium text-lg text-primary shadow-lg transition-all hover:border-accent hover:text-accent"
                        >
                            WhatsApp Now
                        </a>
                    </div>
                </div>

                <div ref={videoRef} className="hidden md:block relative z-20 shrink-0">
                    <div className="absolute -inset-4 bg-accent/20 rounded-[2.5rem] blur-2xl -z-10"></div>
                    <div className="bg-white/10 backdrop-blur-xl p-4 rounded-[2rem] border border-white/20 shadow-2xl relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-accent/30 rounded-full blur-3xl -z-10"></div>

                        <div
                            className="relative w-[266px] h-[476px] rounded-xl bg-black shadow-inner"
                            style={{ perspective: '1000px' }}
                        >
                            <div
                                className="w-full h-full relative transition-transform duration-1000 ease-[cubic-bezier(0.25,1,0.5,1)]"
                                style={{ transformStyle: 'preserve-3d', transform: `rotateY(${mediaIndex * 180}deg)` }}
                            >
                                {/* Front Face - Local Reel 2 (was Facebook Reel) */}
                                <div className="absolute inset-0 w-full h-full overflow-hidden rounded-xl bg-black group/front" style={{ backfaceVisibility: 'hidden' }}>
                                    <video
                                        ref={frontVideoRef}
                                        src="/project_one_video/EXTRIO.mp4"
                                        autoPlay
                                        loop
                                        muted
                                        playsInline
                                        className="w-full h-full object-cover pointer-events-auto"
                                    />
                                    {/* Play/Pause Button for Front Video */}
                                    <button
                                        onClick={toggleFrontPlay}
                                        className="absolute top-4 right-4 z-[60] pointer-events-auto bg-black/40 hover:bg-black/80 text-white p-2.5 rounded-full backdrop-blur-md transition-colors border border-white/20 opacity-0 group-hover/front:opacity-100 transition-opacity duration-300"
                                    >
                                        {isFrontPlaying ? (
                                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="4" height="16" x="6" y="4" /><rect width="4" height="16" x="14" y="4" /></svg>
                                        ) : (
                                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3" /></svg>
                                        )}
                                    </button>
                                </div>

                                {/* Back Face - Local Reel */}
                                <div className="absolute inset-0 w-full h-full overflow-hidden rounded-xl bg-black group/back" style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}>
                                    <video
                                        ref={backVideoRef}
                                        src="/project_one_video/REEL1.mp4"
                                        autoPlay
                                        loop
                                        muted
                                        playsInline
                                        className="w-full h-full object-cover pointer-events-auto"
                                    />
                                    {/* Play/Pause Button for Local Video */}
                                    <button
                                        onClick={toggleBackPlay}
                                        className="absolute top-4 right-4 z-[60] pointer-events-auto bg-black/40 hover:bg-black/80 text-white p-2.5 rounded-full backdrop-blur-md transition-colors border border-white/20 opacity-0 group-hover/back:opacity-100 transition-opacity duration-300"
                                    >
                                        {isBackPlaying ? (
                                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="4" height="16" x="6" y="4" /><rect width="4" height="16" x="14" y="4" /></svg>
                                        ) : (
                                            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="5 3 19 12 5 21 5 3" /></svg>
                                        )}
                                    </button>
                                </div>
                            </div>

                            {/* Slider Controls (Stays on Top of 3D Card) */}
                            <div className="absolute inset-x-0 bottom-0 p-4 flex justify-between items-center bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-50">
                                <button onClick={() => setMediaIndex(prev => prev === 0 ? 1 : 0)} className="pointer-events-auto bg-white/20 hover:bg-white text-white hover:text-black p-2 rounded-full backdrop-blur-md transition-colors border border-white/30">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6" /></svg>
                                </button>
                                <span className="text-white/80 font-mono text-[10px] tracking-widest font-bold">
                                    {mediaIndex + 1} / 2
                                </span>
                                <button onClick={() => setMediaIndex(prev => prev === 0 ? 1 : 0)} className="pointer-events-auto bg-white/20 hover:bg-white text-white hover:text-black p-2 rounded-full backdrop-blur-md transition-colors border border-white/30">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>
                                </button>
                            </div>
                        </div>

                        <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full shadow-lg border border-black/5 transform -translate-y-12 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 z-30 pointer-events-none">
                            <span className="text-sm font-bold text-primary">Naik Residence</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
export default Hero2;
