import React from 'react';
import { Mail, Phone, MapPin, Instagram, ArrowUpRight, Sparkles } from 'lucide-react';

const Footer = () => (
    <footer id="connect" data-theme="dark" className="bg-[#050505] text-white pt-24 pb-12 px-8 rounded-t-[3rem] lg:rounded-t-[5xl] relative -mt-16 z-20 shadow-[0_-20px_60px_rgba(0,0,0,0.5)] border-t border-white/5">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-16 border-b border-white/10 pb-16">
            <div>
                <h2 className="text-4xl font-serif font-bold mb-4">Geet Agarwal <br /><span className="text-xl font-sans text-accent tracking-[0.25em] uppercase font-light">Architects</span></h2>
                <p className="text-white/60 mb-10 max-w-sm font-sans leading-relaxed text-lg">We create spaces that are functional, beautiful, and built for long-term value, with architecture, interiors, Vaastu, drawings, and execution guidance under one roof.</p>
                <div className="flex items-center gap-3 bg-white/5 w-max px-5 py-3 rounded-full border border-white/10">
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_15px_rgba(16,185,129,0.6)]"></div>
                    <span className="font-mono text-sm text-white/70 uppercase tracking-widest">Consultations Open</span>
                </div>
            </div>
            <div>
                <h3 className="text-xl font-sans font-medium mb-10 flex items-center gap-4 text-white/90"><span className="w-8 h-[1px] bg-accent"></span> Contact</h3>
                <ul className="space-y-8 text-white/60 font-sans text-lg">
                    <li className="flex items-start gap-5 hover:text-white transition-colors cursor-pointer group"><MapPin className="text-accent shrink-0 group-hover:-translate-y-1 transition-transform" size={24} /> <span className="max-w-[200px] leading-snug">Shop No. 001, Beside Jio Office, Junagarh</span></li>
                    <li className="flex items-center gap-5 hover:text-white transition-colors cursor-pointer group"><Phone className="text-accent shrink-0 group-hover:-translate-y-1 transition-transform" size={24} /> (+91) 90604 08408</li>
                    <li className="flex items-center gap-5 hover:text-white transition-colors cursor-pointer group"><Mail className="text-accent shrink-0 group-hover:-translate-y-1 transition-transform" size={24} /> geetagarwal<wbr />architects@gmail.com</li>
                </ul>
            </div>
            <div>
                <h3 className="text-xl font-sans font-medium mb-10 flex items-center gap-4 text-white/90"><span className="w-8 h-[1px] bg-accent"></span> Social</h3>
                <div className="flex flex-col gap-5">
                    <a href="https://www.instagram.com/geet_agarwal_architects/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-5 bg-white-[0.03] hover:bg-accent hover:text-white p-4 rounded-3xl transition-all duration-300 group shadow-[0_10px_30px_rgba(0,0,0,0.1)] border border-white/5 hover:border-transparent hover:-translate-y-1">
                        <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center shrink-0 group-hover:bg-white/20 transition-colors"><Instagram size={22} /></div>
                        <div>
                            <p className="font-serif font-bold text-lg tracking-wide text-white/90 group-hover:text-white">Studio Instagram</p>
                            <p className="font-sans text-xs text-white/40 group-hover:text-white/80 uppercase tracking-widest mt-1">@geet_agarwal_architects</p>
                        </div>
                    </a>
                    <a href="https://www.instagram.com/architect_geet/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-5 bg-white-[0.03] hover:bg-accent hover:text-white p-4 rounded-3xl transition-all duration-300 group shadow-[0_10px_30px_rgba(0,0,0,0.1)] border border-white/5 hover:border-transparent hover:-translate-y-1">
                        <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center shrink-0 group-hover:bg-white/20 transition-colors"><Instagram size={22} /></div>
                        <div>
                            <p className="font-serif font-bold text-lg tracking-wide text-white/90 group-hover:text-white">Founder Instagram</p>
                            <p className="font-sans text-xs text-white/40 group-hover:text-white/80 uppercase tracking-widest mt-1">@architect_geet</p>
                        </div>
                    </a>
                </div>
            </div>
        </div>
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 pt-10 pb-4 border-t border-white/5">
            <span className="text-white/30 text-[11px] tracking-widest uppercase font-sans">
                &copy; 2026 Geet Agarwal Architects. All Rights Reserved.
            </span>
            <a
                href="https://softwarestudios.in"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative overflow-hidden rounded-full border border-white/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.12),rgba(138,21,56,0.18),rgba(255,255,255,0.06))] px-3 py-3 transition-all duration-500 hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_20px_50px_rgba(138,21,56,0.28)]"
            >
                <span className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.2),transparent_45%)] opacity-80"></span>
                <span className="sr-only">
                    softwarestudios.in
                </span>
                <div className="relative z-10 flex items-center gap-3 rounded-full border border-white/10 bg-black/20 px-4 py-2.5 backdrop-blur-md">
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-accent shadow-[0_0_24px_rgba(138,21,56,0.25)] transition-transform duration-500 group-hover:rotate-6 group-hover:scale-105">
                        <Sparkles size={18} />
                    </div>
                    <div className="text-left leading-none">
                        <p className="font-sans text-[9px] uppercase tracking-[0.34em] text-white/45">Crafted by</p>
                        <p className="mt-2 font-sans text-sm font-semibold tracking-[0.08em] text-white transition-colors duration-300 group-hover:text-[#ffd8e2]">
                            softwarestudios.in
                        </p>
                        <p className="mt-1 text-[10px] uppercase tracking-[0.24em] text-white/42">Premium Digital Studio</p>
                    </div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/72 transition-all duration-300 group-hover:border-accent/40 group-hover:text-accent">
                        <ArrowUpRight size={16} />
                    </div>
                </div>
            </a>
        </div>
    </footer>
);
export default Footer;
