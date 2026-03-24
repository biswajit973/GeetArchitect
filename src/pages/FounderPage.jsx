import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Founder from '../components/Founder';

gsap.registerPlugin(ScrollTrigger);

const FounderPage = () => {
    const pageRef = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            gsap.from(".founder-anim", {
                y: 50, opacity: 0, duration: 1, stagger: 0.15, ease: "power3.out",
                scrollTrigger: { trigger: ".founder-trigger", start: "top 80%" }
            });
            gsap.from(".founder-anim-secondary", {
                y: 50, opacity: 0, duration: 1, stagger: 0.15, ease: "power3.out",
                scrollTrigger: { trigger: ".founder-secondary", start: "top 80%" }
            });
            gsap.from(".founder-cv-anim", {
                y: 50, opacity: 0, duration: 1, stagger: 0.15, ease: "power3.out",
                scrollTrigger: { trigger: ".cv-trigger", start: "top 80%" }
            });
        }, pageRef);
        return () => ctx.revert();
    }, []);

    return (
        <main ref={pageRef} className="min-h-screen bg-white pt-24">
            {/* The primary portrait interactions */}
            <Founder />

            <div className="founder-trigger max-w-7xl mx-auto px-8 py-32 border-t border-black/5">
                <div className="grid lg:grid-cols-2 gap-20 items-stretch">
                    <div className="flex flex-col justify-center">
                        <h3 className="founder-anim text-accent font-sans uppercase tracking-[0.3em] font-semibold mb-6 flex items-center gap-4">
                            <span className="w-12 h-[1px] bg-accent"></span> About Geet
                        </h3>
                        <h2 className="founder-anim text-5xl md:text-7xl font-serif font-bold text-primary mb-10 leading-tight">Design with clarity, <br /><span className="italic text-black/40">detail, and responsibility.</span></h2>
                        <div className="founder-anim space-y-6 text-lg text-primary/70 font-sans leading-relaxed">
                            <p>Ar. Geet Agarwal leads the studio with a simple approach: understand the client clearly, plan the space carefully, and keep every design decision practical.</p>
                            <p>His work brings together creative vision, technical precision, and real execution experience across residential, commercial, institutional, and interior projects.</p>
                            <div className="p-8 border-l-2 border-accent bg-accent/5 rounded-r-[2rem] mt-8">
                                <p className="font-serif italic text-2xl md:text-3xl text-primary leading-snug">"Beautiful spaces should also be practical, sustainable, and valuable for the client."</p>
                            </div>
                        </div>
                    </div>

                    <div className="founder-anim flex flex-col justify-between h-full bg-[#111111] text-white p-12 lg:p-16 rounded-[4rem] shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 blur-[100px] rounded-full"></div>

                        <div className="relative z-10 mb-16">
                            <h3 className="text-3xl font-serif font-bold mb-8 border-b border-white/10 pb-6 flex items-center justify-between">
                                Credentials and Practice
                                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-accent"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
                            </h3>
                            <ul className="space-y-8">
                                <li className="flex flex-col md:flex-row gap-4 md:gap-8 hover:transform hover:translate-x-2 transition-transform cursor-default border-b border-white/5 pb-4">
                                    <span className="font-bold font-mono text-accent text-xl">COA</span>
                                    <span className="text-white/80 font-sans text-lg md:text-xl">Licensed architect under the <strong className="text-white font-serif tracking-wide">Council of Architecture</strong>, Government of India</span>
                                </li>
                                <li className="flex flex-col md:flex-row gap-4 md:gap-8 hover:transform hover:translate-x-2 transition-transform cursor-default border-b border-white/5 pb-4">
                                    <span className="font-bold font-mono text-accent text-xl">150+</span>
                                    <span className="text-white/80 font-sans text-lg md:text-xl">Projects delivered across residential, commercial, institutional, and interior work</span>
                                </li>
                                <li className="flex flex-col md:flex-row gap-4 md:gap-8 hover:transform hover:translate-x-2 transition-transform cursor-default">
                                    <span className="font-bold font-mono text-accent text-xl">E2E</span>
                                    <span className="text-white/80 font-sans text-lg md:text-xl">Concept design, approvals, working drawings, 3D visualisation, and execution support under one roof</span>
                                </li>
                            </ul>
                        </div>

                        <div className="flex gap-4 relative z-10">
                            <a href="https://www.instagram.com/architect_geet/" target="_blank" rel="noopener noreferrer" className="bg-white/10 hover:bg-white hover:text-black transition-colors px-8 py-4 rounded-full font-bold uppercase tracking-widest text-sm text-center w-full shadow-lg">View Instagram</a>
                        </div>
                    </div>
                </div>
            </div>

            <div className="founder-secondary max-w-7xl mx-auto px-8 py-32 border-t border-black/5">
                <div className="grid lg:grid-cols-[minmax(280px,420px)_1fr] gap-16 lg:gap-20 items-center">
                    <div className="founder-anim-secondary relative">
                        <div className="absolute -inset-4 bg-accent/6 rounded-[3rem] -z-10 blur-2xl"></div>
                        <div className="overflow-hidden rounded-[3rem] bg-[#111111] shadow-[0_30px_70px_rgba(0,0,0,0.14)] border border-black/5">
                            <img
                                src="/teamMembers/rajesh-agarwal-vaastukar.jpg"
                                alt="Mr. Rajesh Agarwal"
                                className="w-full h-[520px] object-cover object-[center_22%]"
                                loading="lazy"
                                decoding="async"
                            />
                        </div>
                    </div>

                    <div className="founder-anim-secondary">
                        <h3 className="text-accent font-sans uppercase tracking-[0.3em] font-semibold mb-6 flex items-center gap-4">
                            <span className="w-12 h-[1px] bg-accent"></span> About Rajesh
                        </h3>
                        <h2 className="text-[clamp(2.7rem,5.8vw,4.5rem)] font-serif font-bold text-primary leading-tight">
                            <span className="inline-block whitespace-nowrap">Mr. Rajesh Agarwal</span>
                        </h2>
                        <p className="mt-5 text-xl md:text-2xl text-primary/78 font-sans leading-relaxed font-medium">
                            Vaastu Consultant | Independent Vaastukaar Since 2002
                        </p>
                        <p className="founder-research-badge mt-3 inline-flex rounded-full border border-[#8A1538]/20 bg-[#fff8f8] px-5 py-2 text-sm font-bold uppercase tracking-[0.18em] text-[#8A1538]">
                            360 Degree Positive Energy Researcher
                        </p>

                        <div className="mt-8 space-y-6 text-lg text-primary/68 font-sans leading-relaxed max-w-3xl">
                            <p>
                                With over two decades of dedicated experience, Mr. Rajesh Agarwal is a highly respected Vaastu Consultant practicing as an independent Vaastukaar since 2002. Guided by deep knowledge of traditional Vaastu Shastra principles and a practical understanding of modern architecture, he has helped clients create harmonious, balanced, and energy-aligned spaces.
                            </p>
                            <p>
                                Over the years, he has served a diverse clientele across India and internationally, offering personalized consultations that enhance prosperity, health, and overall well-being. His approach blends authenticity, precision, and practical solutions tailored to each client&apos;s unique requirements.
                            </p>
                            <p>
                                His expertise covers residential, commercial, and industrial spaces, making him a trusted name for those seeking positive transformation through Vaastu. He continues to serve clients worldwide, sharing his knowledge to create spaces that support success, stability, and peace.
                            </p>
                        </div>

                        <div className="mt-10 flex flex-wrap gap-4">
                            <span className="rounded-full border border-black/6 bg-[#faf7f2] px-5 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-primary/75">
                                Since 2002
                            </span>
                            <span className="rounded-full border border-black/6 bg-[#faf7f2] px-5 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-primary/75">
                                India + International
                            </span>
                            <span className="rounded-full border border-black/6 bg-[#faf7f2] px-5 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-primary/75">
                                Residential • Commercial • Industrial
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Founder CV / Credentials Gallery */}
            <div className="cv-trigger max-w-7xl mx-auto px-8 py-32 border-t border-black/5">
                <h3 className="founder-cv-anim text-accent font-sans uppercase tracking-[0.3em] font-semibold mb-12 flex items-center justify-center gap-4 text-center">
                    <span className="w-12 h-[1px] bg-accent"></span> Profile and Work <span className="w-12 h-[1px] bg-accent"></span>
                </h3>

                <div className="flex flex-col gap-16">
                    {/* CV Page 1 */}
                    <div className="founder-cv-anim overflow-hidden rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-black/5">
                        <img src="/founderCV/1.jpg" alt="Founder Credentials 1" className="w-full h-auto object-cover" />
                    </div>
                    {/* CV Page 2 */}
                    <div className="founder-cv-anim overflow-hidden rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-black/5">
                        <img src="/founderCV/2.jpg" alt="Founder Portfolio 1" className="w-full h-auto object-cover" />
                    </div>
                    {/* CV Page 3 */}
                    <div className="founder-cv-anim overflow-hidden rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-black/5">
                        <img src="/founderCV/3.png" alt="Founder Portfolio 2" className="w-full h-auto object-cover" />
                    </div>
                </div>
            </div>
        </main>
    );
};
export default FounderPage;
