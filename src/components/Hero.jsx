import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

const Hero = () => {
    const containerRef = useRef(null);
    const videoRef = useRef(null);
    const [typedText, setTypedText] = useState("");

    // Updated Sales Boosting Copy Strategy
    const words = ["Award-Winning Architecture.", "Luxury Interior Design.", "Harmonious Vaastu Spaces."];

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
        <section ref={containerRef} className="relative min-h-screen flex flex-col justify-center px-8 md:px-20 overflow-hidden bg-background pt-24 pb-12">
            <div className="hero-bg absolute inset-0 z-0 opacity-15 bg-[url('https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80')] bg-cover bg-center origin-center"></div>
            <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-background via-background/90 to-transparent z-0"></div>

            <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12 mt-10">
                <div className="max-w-3xl flex-1">
                    <h2 className="hero-text text-accent font-sans uppercase tracking-[0.2em] font-semibold mb-6">Mastering Spatial Harmony</h2>
                    <h1 className="hero-text text-6xl md:text-8xl lg:text-[7rem] font-sans font-bold text-primary leading-[1] mb-2 tracking-tight">Design the</h1>
                    <div className="h-[7rem] md:h-[13rem] lg:h-[15rem] mb-4 md:mb-8">
                        <h1 className="hero-text text-5xl md:text-7xl lg:text-[6rem] font-serif italic text-primary leading-[1.2]">
                            {typedText}<span className="inline-block w-1 h-[3.5rem] md:h-[5rem] lg:h-[6rem] bg-accent ml-2 animate-pulse align-middle"></span>
                        </h1>
                    </div>
                    <p className="hero-text text-xl text-primary/70 max-w-xl mb-10 leading-relaxed font-sans cursor-text">
                        A perfect blend of functionality and elegance, designed with a keen eye for detail and a commitment to Vaastu principles to enhance your legacy.
                    </p>
                    <button onClick={() => document.getElementById('connect-btn')?.click()} className="hero-btn magnetic-btn bg-accent text-white px-8 py-4 rounded-[2rem] font-medium text-lg hover:bg-primary shadow-xl">
                        Request a Free Consultation
                    </button>
                </div>

                <div ref={videoRef} className="hidden md:block relative z-20 shrink-0">
                    <div className="absolute -inset-4 bg-accent/20 rounded-[2.5rem] blur-2xl -z-10"></div>
                    <div className="bg-white/10 backdrop-blur-xl p-4 rounded-[2rem] border border-white/20 shadow-2xl relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-accent/30 rounded-full blur-3xl -z-10"></div>
                        <iframe
                            src="https://www.facebook.com/plugins/video.php?height=476&href=https%3A%2F%2Fwww.facebook.com%2Freel%2F593949136668110%2F&show_text=false&width=266&t=0"
                            width="266"
                            height="476"
                            className="rounded-xl object-cover pointer-events-auto shadow-inner bg-black"
                            style={{ border: "none", overflow: "hidden" }}
                            scrolling="no"
                            frameBorder="0"
                            allowFullScreen={true}
                            title="Mr Naik Residency"
                            loading="lazy"
                            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share">
                        </iframe>
                        <div className="absolute bottom-6 right-6 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full shadow-lg border border-black/5 transform translate-y-12 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300 z-30">
                            <span className="text-sm font-bold text-primary">Mr. Naik's Residency</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
export default Hero;
