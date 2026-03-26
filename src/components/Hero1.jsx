import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { BadgeCheck, FileCheck2, Globe } from 'lucide-react';
import { WHATSAPP_URL } from '../constants/contact';

const TITLE_LINES = [
    ['GEET', 'AGARWAL'],
    ['ARCHITECTS'],
];

const SERVICE_LINES = ['Architect', 'Interior Designer', 'Vastu Consultant'];

const TRUST_POINTS = [
    {
        icon: BadgeCheck,
        label: 'COA Licensed Architect',
    },
    {
        icon: Globe,
        label: 'Serving Odisha and India',
    },
    {
        icon: FileCheck2,
        label: 'Online Building Plan Approver',
    },
];

const Hero1 = () => {
    const containerRef = useRef(null);
    const introTimelineRef = useRef(null);
    const isAnimatingRef = useRef(false);

    const openConsultation = () => {
        document.getElementById('connect-btn')?.click();
    };

    const getHeroNodes = () => {
        if (!containerRef.current) return null;

        return {
            letters: Array.from(containerRef.current.querySelectorAll('[data-hero-letter]')),
            board: containerRef.current.querySelector('[data-hero-board]'),
            title: containerRef.current.querySelector('[data-hero-title]'),
            ornaments: Array.from(containerRef.current.querySelectorAll('[data-hero-ornament]')),
            glow: containerRef.current.querySelector('[data-hero-glow]'),
        };
    };

    const runIntro = () => {
        const nodes = getHeroNodes();
        if (!nodes) return;

        const { letters, board, title, ornaments, glow } = nodes;
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        isAnimatingRef.current = true;
        introTimelineRef.current?.kill();
        gsap.killTweensOf([letters, board, title, ornaments, glow]);

        if (prefersReducedMotion) {
            gsap.set(letters, { clearProps: 'all' });
            gsap.set(ornaments, { clearProps: 'all' });
            gsap.set(glow, { clearProps: 'all' });

            introTimelineRef.current = gsap.timeline({
                onComplete: () => {
                    isAnimatingRef.current = false;
                },
            });
            introTimelineRef.current
                .fromTo(board, { opacity: 0 }, { opacity: 1, duration: 0.55, ease: 'power2.out' })
                .fromTo(title, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' }, 0.05);
            return;
        }

        gsap.set(board, { transformOrigin: '50% 50%' });
        gsap.set(title, { transformOrigin: '50% 50%' });
        gsap.set(letters, {
            x: () => gsap.utils.random(-220, 220),
            y: () => gsap.utils.random(-160, 160),
            rotation: () => gsap.utils.random(-24, 24),
            scale: () => gsap.utils.random(0.55, 1.35),
            opacity: 0,
            filter: 'blur(10px)',
        });
        gsap.set(ornaments, { opacity: 0, scale: 0.92, transformOrigin: '50% 50%' });
        gsap.set(glow, { opacity: 0, scale: 0.78, transformOrigin: '50% 50%' });

        introTimelineRef.current = gsap.timeline({
            onComplete: () => {
                isAnimatingRef.current = false;
            },
        });
        introTimelineRef.current
            .fromTo(
                board,
                { scale: 1.08, y: 36 },
                { scale: 1, y: 0, duration: 1.8, ease: 'power4.out' }
            )
            .fromTo(
                title,
                { scale: 1.18, y: 24, filter: 'blur(14px)' },
                { scale: 1, y: 0, filter: 'blur(0px)', duration: 2.1, ease: 'power4.out' },
                0.06
            )
            .to(
                ornaments,
                {
                    opacity: 1,
                    scale: 1,
                    duration: 1.4,
                    stagger: 0.06,
                    ease: 'sine.out',
                },
                0.15
            )
            .to(
                glow,
                {
                    opacity: 0.92,
                    scale: 1,
                    duration: 1.9,
                    ease: 'power2.out',
                },
                0.2
            )
            .to(
                letters,
                {
                    x: 0,
                    y: 0,
                    rotation: 0,
                    scale: 1,
                    opacity: 1,
                    filter: 'blur(0px)',
                    duration: 1.95,
                    stagger: {
                        each: 0.02,
                        from: 'random',
                    },
                    ease: 'expo.out',
                },
                0.12
            );
    };

    const handleScatterPullback = () => {
        const nodes = getHeroNodes();
        if (!nodes || isAnimatingRef.current) return;

        const { letters, board, title, ornaments, glow } = nodes;
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const viewportSpan = Math.max(window.innerWidth, window.innerHeight);
        const scatterVectors = letters.map((_, index) => {
            const angle = ((Math.PI * 2) / Math.max(letters.length, 1)) * index + gsap.utils.random(-0.28, 0.28);
            const radius = gsap.utils.random(
                Math.max(220, viewportSpan * 0.24),
                Math.min(540, viewportSpan * 0.42)
            );

            return {
                x: Math.cos(angle) * radius,
                y: Math.sin(angle) * radius * 0.78,
                rotation: gsap.utils.random(-24, 24),
                scale: gsap.utils.random(0.76, 1.14),
                opacity: gsap.utils.random(0.16, 0.42),
            };
        });

        introTimelineRef.current?.kill();
        gsap.killTweensOf([letters, board, title, ornaments, glow]);

        if (prefersReducedMotion) {
            gsap.fromTo(
                title,
                { scale: 1.03, opacity: 0.88 },
                { scale: 1, opacity: 1, duration: 0.45, ease: 'power2.out' }
            );
            return;
        }

        isAnimatingRef.current = true;

        introTimelineRef.current = gsap.timeline({
            onComplete: () => {
                isAnimatingRef.current = false;
            },
        });

        introTimelineRef.current
            .to(
                letters,
                {
                    x: (index) => scatterVectors[index].x,
                    y: (index) => scatterVectors[index].y,
                    rotation: (index) => scatterVectors[index].rotation,
                    scale: (index) => scatterVectors[index].scale,
                    opacity: (index) => scatterVectors[index].opacity,
                    filter: 'blur(9px)',
                    duration: 0.92,
                    stagger: {
                        each: 0.018,
                        from: 'center',
                    },
                    ease: 'power3.inOut',
                },
                0
            )
            .to(
                title,
                {
                    y: -6,
                    scale: 1.045,
                    duration: 0.95,
                    ease: 'sine.inOut',
                },
                0
            )
            .to(
                glow,
                {
                    scale: 1.18,
                    opacity: 1,
                    duration: 1.05,
                    ease: 'sine.out',
                },
                0
            )
            .to(
                ornaments,
                {
                    opacity: 0.56,
                    duration: 0.55,
                    stagger: 0.025,
                    ease: 'sine.out',
                },
                0
            )
            .to(
                board,
                {
                    scale: 1.014,
                    duration: 1,
                    ease: 'sine.inOut',
                },
                0
            )
            .to(
                letters,
                {
                    x: 0,
                    y: 0,
                    rotation: 0,
                    scale: 1,
                    opacity: 1,
                    filter: 'blur(0px)',
                    duration: 1.85,
                    stagger: {
                        each: 0.022,
                        from: 'center',
                    },
                    ease: 'power4.out',
                },
                '+=2'
            )
            .to(
                title,
                {
                    y: 0,
                    scale: 1,
                    duration: 1.85,
                    ease: 'power4.out',
                },
                '<'
            )
            .to(
                glow,
                {
                    scale: 1,
                    opacity: 0.92,
                    duration: 1.85,
                    ease: 'sine.out',
                },
                '<'
            )
            .to(
                ornaments,
                {
                    opacity: 1,
                    duration: 1.2,
                    stagger: 0.025,
                    ease: 'sine.out',
                },
                '<0.12'
            )
            .to(
                board,
                {
                    scale: 1,
                    duration: 1.85,
                    ease: 'power4.out',
                },
                '<'
            );
    };

    useEffect(() => {
        const ctx = gsap.context(() => {
            runIntro();

            gsap.to('[data-hero-drift="ring-left"]', {
                xPercent: 4,
                yPercent: -6,
                duration: 8,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut',
            });

            gsap.to('[data-hero-drift="ring-right"]', {
                xPercent: -4,
                yPercent: 6,
                duration: 9,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut',
            });

            gsap.to('[data-hero-drift="glow"]', {
                scale: 1.08,
                opacity: 0.82,
                duration: 7,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut',
            });

            gsap.to('[data-hero-drift="vector-left"]', {
                xPercent: 3,
                yPercent: -4,
                duration: 10,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut',
            });

            gsap.to('[data-hero-drift="vector-right"]', {
                xPercent: -3,
                yPercent: 4,
                duration: 11,
                repeat: -1,
                yoyo: true,
                ease: 'sine.inOut',
            });
        }, containerRef);

        return () => {
            introTimelineRef.current?.kill();
            ctx.revert();
        };
    }, []);

    const renderWord = (word, keyPrefix) => (
        <span key={keyPrefix} className="inline-flex whitespace-nowrap gap-[0.012em] sm:gap-[0.016em]">
            {word.split('').map((char, charIndex) => (
                <span
                    key={`${keyPrefix}-${charIndex}`}
                    data-hero-letter
                    className="hero1-letter inline-block"
                >
                    {char}
                </span>
            ))}
        </span>
    );

    return (
        <section
            ref={containerRef}
            id="hero-1"
            className="relative mt-[88px] overflow-hidden bg-[var(--hero-board)]"
        >
            <div
                data-hero-board
                className="hero1-blueprint-board hero1-blueprint-surface relative flex min-h-[clamp(38rem,84dvh,50rem)] w-full items-center justify-center overflow-hidden border-y border-[#d8d1c7] px-6 py-12 sm:px-10 sm:py-14 md:px-16 md:py-16"
            >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.65),transparent_55%)]"></div>
                <div
                    data-hero-glow
                    data-hero-drift="glow"
                    className="absolute left-1/2 top-1/2 h-[52vw] w-[52vw] max-h-[38rem] max-w-[38rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(138,21,56,0.16),rgba(138,21,56,0.08)_38%,transparent_72%)] blur-3xl"
                ></div>

                <div
                    data-hero-ornament
                    className="absolute inset-[16px] rounded-[22px] border border-[var(--hero-frame)] md:inset-[22px] md:rounded-[30px]"
                ></div>
                <div
                    data-hero-ornament
                    className="absolute inset-x-[8%] top-[12%] h-px bg-gradient-to-r from-transparent via-[#102752]/18 to-transparent"
                ></div>
                <div
                    data-hero-ornament
                    className="absolute inset-x-[12%] bottom-[12%] h-px bg-gradient-to-r from-transparent via-[#102752]/18 to-transparent"
                ></div>
                <div
                    data-hero-ornament
                    className="absolute left-[10%] top-[14%] h-[18%] w-px bg-gradient-to-b from-[#102752]/0 via-[#102752]/20 to-[#102752]/0"
                ></div>
                <div
                    data-hero-ornament
                    className="absolute right-[10%] bottom-[14%] h-[18%] w-px bg-gradient-to-b from-[#102752]/0 via-[#102752]/20 to-[#102752]/0"
                ></div>
                <div
                    data-hero-ornament
                    data-hero-drift="ring-left"
                    className="absolute left-[7%] top-[18%] h-28 w-28 rounded-full border border-[#102752]/14 sm:h-36 sm:w-36"
                ></div>
                <div
                    data-hero-ornament
                    data-hero-drift="ring-right"
                    className="absolute bottom-[14%] right-[8%] h-32 w-32 rounded-full border border-[#102752]/14 sm:h-44 sm:w-44"
                ></div>
                <div
                    data-hero-ornament
                    className="absolute left-[13%] bottom-[18%] h-16 w-16 rotate-45 border border-[#102752]/12"
                ></div>
                <div
                    data-hero-ornament
                    className="absolute right-[14%] top-[18%] h-16 w-16 rotate-45 border border-[#102752]/12"
                ></div>
                <div
                    data-hero-ornament
                    className="absolute left-[14%] top-[18%] h-2 w-2 rounded-full bg-[#102752]/30"
                ></div>
                <div
                    data-hero-ornament
                    className="absolute bottom-[16%] right-[15%] h-2 w-2 rounded-full bg-[#102752]/30"
                ></div>

                <div
                    data-hero-title
                    className="relative z-10 mx-auto flex w-full max-w-[1260px] cursor-pointer flex-col items-center justify-center text-center select-none"
                    role="button"
                    tabIndex={0}
                    aria-label="Trigger hero scatter animation"
                    onClick={handleScatterPullback}
                    onKeyDown={(event) => {
                        if (event.key === 'Enter' || event.key === ' ') {
                            event.preventDefault();
                            handleScatterPullback();
                        }
                    }}
                >
                    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
                        <svg
                            data-hero-ornament
                            data-hero-drift="vector-left"
                            className="hero-ghost-vector absolute left-[2%] top-[20%] hidden h-[11rem] w-[11rem] text-[#102752]/20 lg:block"
                            viewBox="0 0 220 220"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <rect x="34" y="62" width="108" height="96" rx="2" stroke="currentColor" strokeWidth="1.5" />
                            <path d="M142 86H168V158H84" stroke="currentColor" strokeWidth="1.5" />
                            <path d="M60 62V38H168V86" stroke="currentColor" strokeWidth="1.5" />
                            <path d="M34 176H182" stroke="currentColor" strokeWidth="1.5" strokeDasharray="5 5" />
                            <path d="M76 62V158" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 5" />
                            <path d="M94 100A24 24 0 0 1 118 124" stroke="currentColor" strokeWidth="1.5" />
                            <circle cx="118" cy="124" r="2.5" fill="currentColor" />
                            <path d="M44 48H176" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 5" />
                        </svg>
                        <svg
                            data-hero-ornament
                            data-hero-drift="vector-right"
                            className="hero-ghost-vector absolute right-[4%] top-[26%] hidden h-[10.75rem] w-[12.5rem] text-[#8A1538]/16 xl:block"
                            viewBox="0 0 260 220"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path d="M42 162V96L128 46L214 96V162" stroke="currentColor" strokeWidth="1.6" />
                            <path d="M64 162V114H192V162" stroke="currentColor" strokeWidth="1.4" />
                            <path d="M92 162V132H122V162" stroke="currentColor" strokeWidth="1.4" />
                            <path d="M140 126H176V154H140V126Z" stroke="currentColor" strokeWidth="1.4" />
                            <path d="M128 46V24" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 5" />
                            <path d="M30 174H226" stroke="currentColor" strokeWidth="1.2" strokeDasharray="5 5" />
                            <path d="M52 84H204" stroke="currentColor" strokeWidth="1.2" strokeDasharray="4 5" />
                            <circle cx="128" cy="46" r="3" fill="currentColor" />
                        </svg>
                    </div>
                    <div className="mb-5 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[11px] font-ui font-semibold uppercase tracking-[0.22em] text-accent/85 sm:mb-6 sm:gap-x-5 sm:text-[12.5px] md:text-[13px]">
                        {SERVICE_LINES.map((item, index) => (
                            <React.Fragment key={item}>
                                {index > 0 && (
                                    <span className="text-accent/45">|</span>
                                )}
                                <span>{item}</span>
                            </React.Fragment>
                        ))}
                    </div>
                    <div className="space-y-2.5 sm:space-y-3 md:space-y-4">
                        {TITLE_LINES.map((line, lineIndex) => (
                            <div
                                key={`line-${lineIndex}`}
                                className="hero1-brand-shadow flex items-center justify-center gap-x-[0.15em] font-display text-[clamp(2.7rem,8.9vw,7.6rem)] font-extrabold uppercase leading-[0.84] text-accent sm:gap-x-[0.17em]"
                            >
                                {line.map((word, wordIndex) => renderWord(word, `${lineIndex}-${wordIndex}`))}
                            </div>
                        ))}
                    </div>
                    <p className="mt-6 max-w-3xl text-balance font-ui text-[clamp(1.05rem,1.8vw,1.65rem)] font-medium leading-[1.35] text-[#102752] sm:mt-8">
                        Designing Spaces That Work, Inspire &amp; Perform
                    </p>
                    <div className="mt-4 flex flex-wrap items-center justify-center gap-3 text-[10.5px] font-ui font-semibold uppercase tracking-[0.2em] text-[#102752]/72 sm:text-[11px]">
                        <span className="rounded-full border border-[#102752]/12 bg-white/55 px-4 py-2">
                            150+ Projects Since 2022
                        </span>
                        <span className="rounded-full border border-[#102752]/12 bg-white/55 px-4 py-2">
                            Residential • Commercial • Interiors
                        </span>
                        <span className="rounded-full border border-[#102752]/12 bg-white/55 px-4 py-2">
                            Approvals • 3D • Execution Support
                        </span>
                    </div>
                    <div
                        className="mt-7 flex flex-wrap items-center justify-center gap-4"
                        onClick={(event) => event.stopPropagation()}
                        onKeyDown={(event) => event.stopPropagation()}
                    >
                        <button
                            type="button"
                            onClick={openConsultation}
                            className="rounded-full bg-accent px-7 py-3.5 font-ui text-[12px] font-semibold uppercase tracking-[0.22em] text-white shadow-[0_18px_38px_rgba(138,21,56,0.18)] transition-transform duration-300 hover:-translate-y-0.5"
                        >
                            Get Free Consultation
                        </button>
                        <a
                            href={WHATSAPP_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-full border border-[#102752]/16 bg-white/72 px-7 py-3.5 font-ui text-[12px] font-semibold uppercase tracking-[0.22em] text-[#102752] transition-transform duration-300 hover:-translate-y-0.5"
                        >
                            WhatsApp Now
                        </a>
                    </div>
                </div>
            </div>
            <div className="relative z-20 mx-auto -mt-4 w-full max-w-[1050px] px-5 pb-7 sm:-mt-6 sm:px-8 sm:pb-8 md:-mt-7 md:px-10 md:pb-10">
                <div className="hero-trust-panel rounded-[24px] border border-[#d9d0c4] bg-white/88 p-1.5 backdrop-blur-xl">
                    <div className="grid gap-2 md:grid-cols-3 md:gap-0">
                        {TRUST_POINTS.map(({ icon: Icon, label }, index) => (
                            <div
                                key={label}
                                className={`hero-trust-card group flex min-h-[60px] items-center justify-center gap-2.5 rounded-[18px] px-3 py-3 text-center ${
                                    index < TRUST_POINTS.length - 1 ? 'md:border-r md:border-[#e8e0d5]' : ''
                                }`}
                                style={{ animationDelay: `${index * 0.45}s` }}
                            >
                                <span className="hero-trust-icon flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#8A1538]/10 bg-[#8A1538]/[0.06] text-accent shadow-[inset_0_1px_0_rgba(255,255,255,0.75)]">
                                    <Icon size={16} strokeWidth={1.9} />
                                </span>
                                <span className="hero-trust-label text-pretty font-ui text-[12px] font-semibold tracking-[0.015em] text-[#102752] sm:text-[12.5px]">
                                    {label}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero1;
