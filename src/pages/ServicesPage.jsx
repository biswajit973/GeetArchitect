import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Services from '../components/Services';
import { PHONE_PAIR_DISPLAY, PRIMARY_TEL_URL, WHATSAPP_URL } from '../constants/contact';

gsap.registerPlugin(ScrollTrigger);

const ServicesPage = () => {
    const pageRef = useRef(null);

    useEffect(() => {
        let ctx = gsap.context(() => {
            gsap.from(".fade-up", {
                y: 60, opacity: 0, duration: 1.2, stagger: 0.15, ease: "power3.out",
                scrollTrigger: { trigger: ".fade-up", start: "top 80%" }
            });
        }, pageRef);
        return () => ctx.revert();
    }, []);

    return (
        <main ref={pageRef} className="min-h-screen bg-[#FAFAFA]">
            {/* The breathtaking ambient animations block */}
            <Services />

            <div className="max-w-7xl mx-auto px-8 py-32 grid lg:grid-cols-2 gap-20 items-center border-t border-black/5">
                <div className="fade-up relative">
                    <div className="absolute -inset-4 bg-accent/5 rounded-[3rem] -z-10 blur-2xl"></div>
                    <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80" alt="Architectural rendering" className="w-full aspect-square object-cover rounded-[3rem] shadow-[0_30px_60px_rgba(0,0,0,0.1)] grayscale-[20%]" />
                </div>
                <div>
                    <h3 className="fade-up text-accent font-sans uppercase tracking-[0.3em] font-semibold mb-6 flex items-center gap-4">
                        <span className="w-12 h-[1px] bg-accent"></span> How We Work
                    </h3>
                    <h2 className="fade-up text-5xl md:text-6xl font-serif text-primary leading-tight mb-8">
                        Clear planning before <span className="italic text-primary/40">site work starts.</span>
                    </h2>
                    <p className="fade-up text-lg text-primary/60 font-sans leading-relaxed mb-8">
                        We study your needs, site conditions, budget, and future use first. Then we move into concepts, 3D views, drawings, approvals, and site guidance in the right order.
                    </p>
                    <ul className="fade-up space-y-6 mb-12">
                        <li className="flex items-start gap-4">
                            <span className="shrink-0 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-mono text-xs mt-1">01</span>
                            <div>
                                <h4 className="font-serif font-bold text-xl text-primary mb-1">Space Planning</h4>
                                <p className="font-sans text-primary/60 leading-relaxed text-sm">Smart layouts shaped around light, movement, usability, and future growth.</p>
                            </div>
                        </li>
                        <li className="flex items-start gap-4">
                            <span className="shrink-0 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-mono text-xs mt-1">02</span>
                            <div>
                                <h4 className="font-serif font-bold text-xl text-primary mb-1">Decision Clarity</h4>
                                <p className="font-sans text-primary/60 leading-relaxed text-sm">3D views, approval drawings, and working drawings that reduce confusion and site mistakes.</p>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>


            <div className="max-w-5xl mx-auto px-8 py-32 text-center fade-up bg-primary mb-20 rounded-[4rem] text-white shadow-2xl relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&q=80')] opacity-10 bg-cover bg-center mix-blend-overlay"></div>
                <div className="relative z-10">
                    <h2 className="text-4xl md:text-6xl font-serif font-bold mb-4">Start your project with clarity.</h2>
                    <p className="text-lg text-white/50 font-sans leading-relaxed mb-14 max-w-2xl mx-auto">
                        Share your site, idea, or requirement. We help with homes, commercial spaces, interiors, Vaastu, and execution support.
                    </p>

                    {/* Three contact cards */}
                    <div className="grid sm:grid-cols-3 gap-5 max-w-3xl mx-auto mb-10">

                        {/* Call */}
                        <a href={PRIMARY_TEL_URL}
                            className="group bg-white/10 hover:bg-white border border-white/10 hover:border-transparent rounded-[2rem] p-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
                            <div className="w-14 h-14 mx-auto rounded-full bg-white/10 group-hover:bg-primary flex items-center justify-center mb-4 transition-colors duration-500">
                                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white group-hover:text-white"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                            </div>
                            <h3 className="font-serif font-bold text-lg text-white group-hover:text-primary mb-1 transition-colors duration-500">Call</h3>
                            <p className="font-mono text-[10px] text-white/50 group-hover:text-primary/60 transition-colors duration-500 tracking-[0.16em] leading-5">{PHONE_PAIR_DISPLAY}</p>
                        </a>

                        {/* WhatsApp */}
                        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer"
                            className="group bg-white/10 hover:bg-[#25D366] border border-white/10 hover:border-transparent rounded-[2rem] p-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(37,211,102,0.3)]">
                            <div className="w-14 h-14 mx-auto rounded-full bg-white/10 group-hover:bg-white/20 flex items-center justify-center mb-4 transition-colors duration-500">
                                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="currentColor" className="text-white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" /></svg>
                            </div>
                            <h3 className="font-serif font-bold text-lg text-white mb-1 transition-colors duration-500">WhatsApp</h3>
                            <p className="font-mono text-xs text-white/50 transition-colors duration-500 tracking-wider">Quick Reply</p>
                        </a>

                        {/* Email */}
                        <a href="mailto:geetagarwalarchitects@gmail.com"
                            className="group bg-white/10 hover:bg-white border border-white/10 hover:border-transparent rounded-[2rem] p-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
                            <div className="w-14 h-14 mx-auto rounded-full bg-white/10 group-hover:bg-primary flex items-center justify-center mb-4 transition-colors duration-500">
                                <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white group-hover:text-white"><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>
                            </div>
                            <h3 className="font-serif font-bold text-lg text-white group-hover:text-primary mb-1 transition-colors duration-500">Email</h3>
                            <p className="font-mono text-[10px] text-white/50 group-hover:text-primary/60 transition-colors duration-500 tracking-wider">geetagarwal<wbr />architects<wbr />@gmail.com</p>
                        </a>

                    </div>

                    {/* Or connect via form */}
                    <button onClick={() => document.getElementById('connect-btn').click()} className="bg-white/10 hover:bg-white/20 text-white/70 hover:text-white px-8 py-3 rounded-full text-sm tracking-[0.25em] uppercase font-bold transition-all duration-300 border border-white/10 hover:border-white/20">
                        Or open the form →
                    </button>
                </div>
            </div>
        </main>
    );
};
export default ServicesPage;
