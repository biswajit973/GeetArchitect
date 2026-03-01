import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

const IntroPreloader = () => {
    const containerRef = useRef(null);
    const videoRef = useRef(null);
    const [hasStarted, setHasStarted] = useState(false);

    // Minimal 2-note soothing chime — E5 then B5 (rising perfect fifth)
    const playSound = () => {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return;
        const ctx = new Ctx();
        [[659, 0], [987, 0.32]].forEach(([freq, delay]) => {
            const osc = ctx.createOscillator();
            const amp = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.value = freq;
            amp.gain.setValueAtTime(0, ctx.currentTime + delay);
            amp.gain.linearRampToValueAtTime(0.14, ctx.currentTime + delay + 0.02);
            amp.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + 1.1);
            osc.connect(amp); amp.connect(ctx.destination);
            osc.start(ctx.currentTime + delay);
            osc.stop(ctx.currentTime + delay + 1.2);
        });
    };

    // ─── Enter Click → Sound + Cinematic Vanish ──────────────────────────────
    const handleStart = () => {
        setHasStarted(true);
        playSound();

        // Pause / fade the preloader video gently
        if (videoRef.current) {
            gsap.to(videoRef.current, { opacity: 0, duration: 1.5, ease: 'power2.in' });
        }

        const ctx = gsap.context(() => {
            const tl = gsap.timeline();

            // 1. Letters scatter outward with spin
            const letters = gsap.utils.toArray('.letter');
            tl.to(letters, {
                x: () => (Math.random() - 0.5) * window.innerWidth * 1.4,
                y: () => (Math.random() - 0.5) * window.innerHeight * 1.4,
                rotation: () => (Math.random() - 0.5) * 900,
                scale: () => Math.random() * 3 + 0.5,
                opacity: 0,
                duration: 1.8,
                ease: 'expo.out',
                stagger: { amount: 0.12, from: 'center' }
            });

            // 2. Iris / clip-path wipe: punch a hole from centre, expanding to reveal site
            tl.fromTo(
                containerRef.current,
                { clipPath: 'circle(100% at 50% 50%)', opacity: 1 },
                {
                    clipPath: 'circle(0% at 50% 50%)',
                    duration: 1.4,
                    ease: 'power4.in',
                    onComplete: () => {
                        containerRef.current.style.display = 'none';
                    }
                },
                '-=0.9'
            );
        }, containerRef);
    };

    // ─── Entrance Animations ─────────────────────────────────────────────────
    useEffect(() => {
        let ctx = gsap.context(() => {
            // Fade in video overlay
            gsap.fromTo('.preloader-video-wrap',
                { opacity: 0 }, { opacity: 1, duration: 1, ease: 'power2.out' }
            );

            // Title text reveal
            gsap.fromTo('.intro-part',
                { opacity: 0, y: 30, filter: 'blur(12px)' },
                { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.8, stagger: 0.25, ease: 'power3.out', delay: 0.4 }
            );

            // Enter button drops in
            gsap.fromTo('.enter-btn',
                { opacity: 0, y: 20, filter: 'blur(8px)' },
                { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1, delay: 1.6, ease: 'power2.out' }
            );
        }, containerRef);
        return () => ctx.revert();
    }, []);

    const splitText = (word) =>
        word.split('').map((char, i) => (
            <span key={i} className="letter inline-block">
                {char === ' ' ? '\u00A0' : char}
            </span>
        ));

    return (
        <div
            ref={containerRef}
            className="fixed inset-0 z-[99999] bg-[#050505] flex flex-col items-center justify-center overflow-hidden"
            style={{ clipPath: 'circle(100% at 50% 50%)' }}
        >
            {/* ── Full-screen Looping Video (preloader backdrop) ── */}
            <div className="preloader-video-wrap absolute inset-0 z-0">
                <video
                    ref={videoRef}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                >
                    <source src="/intro.mp4" type="video/mp4" />
                </video>
                {/* Cinematic dark gradient overlay so text reads clearly */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-black/30 pointer-events-none" />
            </div>

            {/* ── Brand Names ── */}
            <div className="relative z-10 text-center px-8">
                <h1 className="intro-part text-5xl sm:text-7xl lg:text-8xl font-serif text-white mb-3 font-bold tracking-tight drop-shadow-2xl">
                    {splitText('Geet Agarwal')}
                </h1>
                <h2 className="intro-part text-xl sm:text-3xl font-sans text-accent tracking-[0.45em] uppercase font-medium drop-shadow-lg">
                    {splitText('Architects')}
                </h2>
            </div>

            {/* ── Architectural Skeuomorphic Enter Button ── */}
            {!hasStarted && (
                <button
                    onClick={handleStart}
                    className="enter-btn mt-16 sm:mt-20 relative group active:scale-[0.97] transition-transform duration-100"
                    style={{
                        background: 'linear-gradient(180deg, #7a6a55 0%, #4a3e2e 60%, #3a2e20 100%)',
                        borderRadius: '3px',
                        padding: '20px 56px',
                        boxShadow: `
                            4px 5px 16px rgba(0,0,0,0.9),
                            -1px -1px 3px rgba(255,255,255,0.06),
                            inset 0 2px 0 rgba(255,255,255,0.12),
                            inset 0 -2px 0 rgba(0,0,0,0.5),
                            inset 2px 0 0 rgba(255,255,255,0.04),
                            inset -2px 0 0 rgba(0,0,0,0.4)
                        `,
                        border: '1px solid rgba(100,80,50,0.6)',
                    }}
                >
                    {/* Blueprint corner registration marks */}
                    {[['top-2 left-2'], ['top-2 right-2'], ['bottom-2 left-2'], ['bottom-2 right-2']].map(([pos], i) => (
                        <svg key={i} className={`absolute ${pos} opacity-40`} width="10" height="10" viewBox="0 0 10 10" fill="none">
                            <path d={i === 0 ? 'M0 6V0H6' : i === 1 ? 'M10 6V0H4' : i === 2 ? 'M0 4V10H6' : 'M10 4V10H4'}
                                stroke="#C9A84C" strokeWidth="1" />
                        </svg>
                    ))}

                    {/* Thin horizontal rule top & bottom — like an engraved nameplate */}
                    <div className="absolute top-[10px] left-5 right-5 h-[1px] bg-gradient-to-r from-transparent via-[#C9A84C]/40 to-transparent" />
                    <div className="absolute bottom-[10px] left-5 right-5 h-[1px] bg-gradient-to-r from-transparent via-[#C9A84C]/40 to-transparent" />

                    {/* Label */}
                    <span style={{
                        fontFamily: '"Space Mono", "JetBrains Mono", monospace',
                        fontSize: '10px',
                        letterSpacing: '0.4em',
                        fontWeight: '700',
                        textTransform: 'uppercase',
                        color: 'rgba(210,190,150,0.85)',
                        textShadow: '0 1px 3px rgba(0,0,0,0.9), 0 -1px 0 rgba(255,255,255,0.05)',
                        display: 'block',
                        position: 'relative',
                        zIndex: 1,
                    }}>
                        ◆ Enter Experience ◆
                    </span>
                </button>
            )}
        </div>
    );
};
export default IntroPreloader;
