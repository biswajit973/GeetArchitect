import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const JHAROKHA_FRAMES = {
    pointed: {
        outer: "M22 168V58C34 54 48 42 60 22C72 42 86 54 98 58V168H22Z",
        innerTransform: "translate(8 8.5) scale(0.84 0.885)",
        shellClass: "inset-x-[12px] inset-y-[8px]",
        glowClass: "left-1/2 top-[132px] h-28 w-28 -translate-x-1/2",
        iconTopClass: "top-[140px]",
        dividerTopClass: "top-[278px]",
        lineWidthClass: "w-[70%]",
        panelTopClass: "top-[310px]",
        iconWrapClass: "h-[38px] w-[38px] p-[1px]",
        titleWrapClass: "max-w-[230px]",
        bodyWrapClass: "max-w-[236px]",
    },
    shouldered: {
        outer: "M20 168V74H27V57C27 47 33 39 41 35C49 31 56 24 60 14C64 24 71 31 79 35C87 39 93 47 93 57V74H100V168H20Z",
        innerTransform: "translate(8 9) scale(0.84 0.875)",
        shellClass: "inset-x-[11px] inset-y-[8px]",
        glowClass: "left-1/2 top-[132px] h-28 w-28 -translate-x-1/2",
        iconTopClass: "top-[140px]",
        dividerTopClass: "top-[278px]",
        lineWidthClass: "w-[70%]",
        panelTopClass: "top-[310px]",
        iconWrapClass: "h-[38px] w-[38px] p-[1px]",
        titleWrapClass: "max-w-[232px]",
        bodyWrapClass: "max-w-[238px]",
    },
    scalloped: {
        outer: "M22 168V72C22 63 27 57 33 55C34 47 40 40 47 38C49 30 54 24 60 20C66 24 71 30 73 38C80 40 86 47 87 55C93 57 98 63 98 72V168H22Z",
        innerTransform: "translate(8.5 10) scale(0.835 0.855)",
        shellClass: "inset-x-[13px] inset-y-[9px]",
        glowClass: "left-1/2 top-[132px] h-28 w-28 -translate-x-1/2",
        iconTopClass: "top-[140px]",
        dividerTopClass: "top-[278px]",
        lineWidthClass: "w-[68%]",
        panelTopClass: "top-[310px]",
        iconWrapClass: "h-[38px] w-[38px] p-[1px]",
        titleWrapClass: "max-w-[232px]",
        bodyWrapClass: "max-w-[238px]",
    },
    dome: {
        outer: "M18 168V82H24C24 44 40 18 60 18C80 18 96 44 96 82H102V168H18Z",
        innerTransform: "translate(8 9.5) scale(0.84 0.865)",
        shellClass: "inset-x-[10px] inset-y-[9px]",
        glowClass: "left-1/2 top-[132px] h-32 w-32 -translate-x-1/2",
        iconTopClass: "top-[140px]",
        dividerTopClass: "top-[278px]",
        lineWidthClass: "w-[70%]",
        panelTopClass: "top-[310px]",
        iconWrapClass: "h-[38px] w-[38px] p-[1px]",
        titleWrapClass: "max-w-[250px]",
        bodyWrapClass: "max-w-[244px]",
        titleClass: "tracking-[0.2em]",
    },
};

const JharokhaFrame = ({ frame }) => (
    <svg
        className="w-full h-full"
        viewBox="0 0 120 180"
        preserveAspectRatio="xMidYMax meet"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
    >
        <path
            d={frame.outer}
            className="fill-[var(--process-fill)] stroke-[var(--process-stroke)] group-hover:fill-[var(--process-fill-hover)] group-hover:stroke-[var(--process-hover)] transition-all duration-700"
            vectorEffect="non-scaling-stroke"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path
            d={frame.outer}
            transform={frame.innerTransform}
            className="stroke-transparent group-hover:stroke-[var(--process-inner)] transition-all duration-700"
            vectorEffect="non-scaling-stroke"
            strokeWidth="1.1"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
    </svg>
);

const Process = () => {
    const sectionRef = useRef(null);

    const steps = [
        {
            id: "01", title: "Talk", descLines: ["We understand", "your needs first."],
            frame: JHAROKHA_FRAMES.pointed,
            palette: {
                accent: '#bf6d82',
                stroke: 'rgba(191, 109, 130, 0.68)',
                hover: 'rgba(238, 183, 196, 0.94)',
                inner: 'rgba(191, 109, 130, 0.3)',
                fill: 'rgba(191, 109, 130, 0.022)',
                fillHover: 'rgba(191, 109, 130, 0.06)',
                line: 'rgba(191, 109, 130, 0.34)',
                glow: 'radial-gradient(circle at 50% 22%, rgba(191, 109, 130, 0.22), transparent 62%)',
            },
            icon: (
                <svg className="w-full h-full text-current animate-process-float animate-process-draw" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.95" strokeLinecap="round" strokeLinejoin="round">
                    <path pathLength="100" d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"></path>
                    <polyline pathLength="100" points="13 2 13 9 20 9"></polyline>
                    <path pathLength="100" className="draw-delayed" d="M8 13h4"></path>
                    <path pathLength="100" className="draw-delayed" d="M8 17h4"></path>
                    <circle pathLength="100" cx="16" cy="16" r="3" className="stroke-white stroke-[1.2px]"></circle>
                    <line pathLength="100" x1="18.1" y1="18.1" x2="21.5" y2="21.5" className="stroke-white stroke-[1.2px]"></line>
                </svg>
            )
        },
        {
            id: "02", title: "Design", descLines: ["We turn ideas", "into clear plans."],
            frame: JHAROKHA_FRAMES.scalloped,
            palette: {
                accent: '#6fa09f',
                stroke: 'rgba(111, 160, 159, 0.66)',
                hover: 'rgba(176, 219, 217, 0.94)',
                inner: 'rgba(111, 160, 159, 0.28)',
                fill: 'rgba(111, 160, 159, 0.022)',
                fillHover: 'rgba(111, 160, 159, 0.06)',
                line: 'rgba(111, 160, 159, 0.34)',
                glow: 'radial-gradient(circle at 50% 22%, rgba(111, 160, 159, 0.22), transparent 62%)',
            },
            icon: (
                <svg className="w-full h-full text-current animate-process-float animate-process-draw" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.95" strokeLinecap="round" strokeLinejoin="round" style={{ animationDelay: '0.5s' }}>
                    {/* Architectural Plan Grid */}
                    <rect pathLength="100" x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                    <line pathLength="100" x1="9" y1="3" x2="9" y2="21" className="draw-delayed stroke-white/30"></line>
                    <line pathLength="100" x1="15" y1="3" x2="15" y2="21" className="draw-delayed stroke-white/30"></line>
                    <line pathLength="100" x1="3" y1="9" x2="21" y2="9" className="draw-delayed stroke-white/30"></line>
                    <line pathLength="100" x1="3" y1="15" x2="21" y2="15" className="draw-delayed stroke-white/30"></line>
                    {/* Pencil */}
                    <path pathLength="100" d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" className="stroke-white stroke-[1.2px] fill-[#111]"></path>
                    <path pathLength="100" d="m15 5 4 4" className="stroke-white stroke-[1.2px]"></path>
                </svg>
            )
        },
        {
            id: "03", title: "Build", descLines: ["We guide", "the work on the site."],
            frame: JHAROKHA_FRAMES.shouldered,
            palette: {
                accent: '#bb9360',
                stroke: 'rgba(187, 147, 96, 0.66)',
                hover: 'rgba(233, 206, 167, 0.94)',
                inner: 'rgba(187, 147, 96, 0.28)',
                fill: 'rgba(187, 147, 96, 0.022)',
                fillHover: 'rgba(187, 147, 96, 0.06)',
                line: 'rgba(187, 147, 96, 0.34)',
                glow: 'radial-gradient(circle at 50% 22%, rgba(187, 147, 96, 0.22), transparent 62%)',
            },
            icon: (
                <svg className="w-full h-full text-current animate-process-float animate-process-draw" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.95" strokeLinecap="round" strokeLinejoin="round" style={{ animationDelay: '1s' }}>
                    {/* Building Base */}
                    <path pathLength="100" d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18"></path>
                    <path pathLength="100" d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"></path>
                    <path pathLength="100" d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"></path>
                    {/* Windows */}
                    <rect pathLength="100" x="10" y="6" width="4" height="4" className="draw-delayed"></rect>
                    <rect pathLength="100" x="10" y="14" width="4" height="4" className="draw-delayed"></rect>
                    {/* Crane Geometry */}
                    <line pathLength="100" x1="14" y1="2" x2="22" y2="6" className="stroke-white stroke-[1.2px]"></line>
                    <line pathLength="100" x1="22" y1="6" x2="22" y2="10" className="stroke-white stroke-[1.2px] draw-delayed"></line>
                </svg>
            )
        },
        {
            id: "04", title: "Handover", descLines: ["We hand over", "a ready space."],
            frame: JHAROKHA_FRAMES.dome,
            palette: {
                accent: '#8795c4',
                stroke: 'rgba(135, 149, 196, 0.68)',
                hover: 'rgba(201, 209, 242, 0.94)',
                inner: 'rgba(135, 149, 196, 0.3)',
                fill: 'rgba(135, 149, 196, 0.022)',
                fillHover: 'rgba(135, 149, 196, 0.06)',
                line: 'rgba(135, 149, 196, 0.34)',
                glow: 'radial-gradient(circle at 50% 22%, rgba(135, 149, 196, 0.22), transparent 62%)',
            },
            icon: (
                <svg className="w-full h-full text-current animate-process-float animate-process-draw" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.95" strokeLinecap="round" strokeLinejoin="round" style={{ animationDelay: '1.5s' }}>
                    {/* Key Body */}
                    <path pathLength="100" d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4" className="stroke-white"></path>
                    {/* Delivery Sparkles */}
                    <path pathLength="100" d="M6 6h.01M3 9h.01M9 3h.01" className="draw-delayed stroke-[2px] text-accent"></path>
                </svg>
            )
        }
    ];

    useEffect(() => {
        let ctx = gsap.context(() => {
            gsap.from(".process-header", {
                scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
                y: 50, opacity: 0, duration: 1, ease: "power3.out"
            });

            gsap.from(".process-card", {
                scrollTrigger: { trigger: sectionRef.current, start: "top 70%" },
                y: 50, opacity: 0, duration: 1, stagger: 0.15, ease: "power3.out"
            });
        }, sectionRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} id="process" data-theme="dark" className="bg-[#111111] text-white overflow-hidden py-20 border-t border-b border-black w-full relative lg:py-[5.5rem]">
            <div className="flex flex-col justify-center w-full relative z-10 max-w-[1760px] mx-auto">

                <div className="process-header px-8 lg:px-20 mb-10 flex flex-col md:flex-row md:items-end justify-between gap-8 lg:mb-12">
                    <div>
                        <h3 className="text-accent font-sans uppercase tracking-[0.3em] font-semibold mb-6 flex items-center gap-4">
                            <span className="w-12 h-[1px] bg-accent"></span> Our Process
                        </h3>
                        <h2 className="text-4xl md:text-6xl font-serif leading-[1.08] tracking-tight">How we <br /><span className="italic text-white/40">work.</span></h2>
                    </div>
                </div>

                <div className="w-full px-6 sm:px-8 lg:px-12 2xl:px-16">
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 xl:gap-7 2xl:gap-8 w-full items-start justify-items-center">

                        {steps.map((step) => (
                            <div
                                key={step.id}
                                className="process-card w-full max-w-[340px] 2xl:max-w-[352px] relative group flex flex-col min-h-[540px]"
                                style={{
                                    '--process-fill': step.palette.fill,
                                    '--process-fill-hover': step.palette.fillHover,
                                    '--process-stroke': step.palette.stroke,
                                    '--process-hover': step.palette.hover,
                                    '--process-inner': step.palette.inner,
                                    '--process-accent': step.palette.accent,
                                    '--process-line': step.palette.line,
                                    '--process-shadow': step.palette.line,
                                    '--process-shadow-hover': step.palette.stroke,
                                }}
                            >

                                <div className={`process-frame-shell absolute pointer-events-none z-0 ${step.frame.shellClass}`}>
                                    <JharokhaFrame frame={step.frame} />
                                </div>

                                <div
                                    className={`absolute rounded-full blur-3xl pointer-events-none z-0 ${step.frame.glowClass}`}
                                    style={{ background: step.palette.glow }}
                                ></div>

                                <div className="absolute inset-0 z-10 flex flex-col items-center text-center w-full min-w-0">
                                    <div
                                        className={`absolute left-1/2 -translate-x-1/2 flex items-center justify-center overflow-hidden text-[var(--process-accent)] ${step.frame.iconWrapClass} ${step.frame.iconTopClass}`}
                                    >
                                        {step.icon}
                                    </div>

                                    <div className={`absolute left-1/2 -translate-x-1/2 flex items-center justify-center w-full relative h-[16px] ${step.frame.dividerTopClass}`}>
                                        <div
                                            className="w-3 h-3 rounded-full transition-all duration-500 relative z-10 shadow-[0_0_16px_var(--process-line)] bg-[var(--process-accent)]"
                                        ></div>
                                        <div
                                            className={`absolute top-1/2 left-1/2 h-[1px] -translate-x-1/2 -translate-y-1/2 text-transparent ${step.frame.lineWidthClass}`}
                                            style={{
                                                backgroundImage: `linear-gradient(90deg, transparent 0%, ${step.palette.line} 50%, transparent 100%)`
                                            }}
                                        ></div>
                                    </div>

                                    <div className={`absolute left-1/2 -translate-x-1/2 flex w-full flex-col items-center ${step.frame.panelTopClass}`}>
                                        <div className="flex flex-col items-center">
                                            <div className={`flex items-center justify-center w-full ${step.frame.titleWrapClass}`}>
                                                <h3 className={`font-sans text-[16px] font-semibold uppercase text-white/92 ${step.frame.titleClass ?? 'tracking-[0.22em]'}`}>
                                                    {step.title}
                                                </h3>
                                            </div>
                                            <p className={`mt-5 text-white/60 font-sans text-[14px] leading-[1.65] group-hover:text-white/85 transition-colors duration-500 text-center ${step.frame.bodyWrapClass}`}>
                                                {step.descLines.map((line) => (
                                                    <span key={line} className="block">
                                                        {line}
                                                    </span>
                                                ))}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}

                    </div>
                </div>
            </div>
        </section>
    );
};
export default Process;
