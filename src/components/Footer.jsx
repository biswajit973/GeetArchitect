import React from 'react';
import { Mail, Phone, MapPin, Instagram, Linkedin, Facebook } from 'lucide-react';

const Footer = () => (
    <footer id="connect" data-theme="dark" className="bg-[#050505] text-white pt-24 pb-12 px-8 rounded-t-[3rem] lg:rounded-t-[5xl] relative -mt-16 z-20 shadow-[0_-20px_60px_rgba(0,0,0,0.5)] border-t border-white/5">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-16 border-b border-white/10 pb-16">
            <div>
                <h2 className="text-4xl font-serif font-bold mb-4">Geet Agarwal <br /><span className="text-xl font-sans text-accent tracking-[0.25em] uppercase font-light">Architects</span></h2>
                <p className="text-white/60 mb-10 max-w-sm font-sans leading-relaxed text-lg">Designing tomorrow, today. We believe in crafting spaces that elevate the human experience through precision, luxury, and holistic Vaastu harmony.</p>
                <div className="flex items-center gap-3 bg-white/5 w-max px-5 py-3 rounded-full border border-white/10">
                    <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_15px_rgba(16,185,129,0.6)]"></div>
                    <span className="font-mono text-sm text-white/70 uppercase tracking-widest">System Operational</span>
                </div>
            </div>
            <div>
                <h3 className="text-xl font-sans font-medium mb-10 flex items-center gap-4 text-white/90"><span className="w-8 h-[1px] bg-accent"></span> Contact Directory</h3>
                <ul className="space-y-8 text-white/60 font-sans text-lg">
                    <li className="flex items-start gap-5 hover:text-white transition-colors cursor-pointer group"><MapPin className="text-accent shrink-0 group-hover:-translate-y-1 transition-transform" size={24} /> <span className="max-w-[200px] leading-snug">Shop No. 001, Beside Jio Office, Junagarh</span></li>
                    <li className="flex items-center gap-5 hover:text-white transition-colors cursor-pointer group"><Phone className="text-accent shrink-0 group-hover:-translate-y-1 transition-transform" size={24} /> (+91) 90604 08408</li>
                    <li className="flex items-center gap-5 hover:text-white transition-colors cursor-pointer group"><Mail className="text-accent shrink-0 group-hover:-translate-y-1 transition-transform" size={24} /> geetagarwal<wbr />architects@gmail.com</li>
                </ul>
            </div>
            <div>
                <h3 className="text-xl font-sans font-medium mb-10 flex items-center gap-4 text-white/90"><span className="w-8 h-[1px] bg-accent"></span> Social Intelligence</h3>
                <div className="flex flex-col gap-5">
                    <a href="https://www.instagram.com/geet_agarwal_architects/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-5 bg-white-[0.03] hover:bg-accent hover:text-white p-4 rounded-3xl transition-all duration-300 group shadow-[0_10px_30px_rgba(0,0,0,0.1)] border border-white/5 hover:border-transparent hover:-translate-y-1">
                        <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center shrink-0 group-hover:bg-white/20 transition-colors"><Instagram size={22} /></div>
                        <div>
                            <p className="font-serif font-bold text-lg tracking-wide text-white/90 group-hover:text-white">Studio Profile</p>
                            <p className="font-sans text-xs text-white/40 group-hover:text-white/80 uppercase tracking-widest mt-1">@geet_agarwal_architects</p>
                        </div>
                    </a>
                    <a href="https://www.instagram.com/architect_geet/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-5 bg-white-[0.03] hover:bg-accent hover:text-white p-4 rounded-3xl transition-all duration-300 group shadow-[0_10px_30px_rgba(0,0,0,0.1)] border border-white/5 hover:border-transparent hover:-translate-y-1">
                        <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center shrink-0 group-hover:bg-white/20 transition-colors"><Instagram size={22} /></div>
                        <div>
                            <p className="font-serif font-bold text-lg tracking-wide text-white/90 group-hover:text-white">Founder Profile</p>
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
            <span className="flex items-center gap-2 text-white/20 text-[10px] font-mono tracking-[0.2em] uppercase select-none">
                <span className="w-3 h-[1px] bg-white/20"></span>
                Crafted by&nbsp;
                <a href="https://softwarestudios.in" target="_blank" rel="noopener noreferrer"
                    className="text-white/30 hover:text-accent transition-colors duration-300 underline underline-offset-2 decoration-white/10 hover:decoration-accent">
                    softwarestudios.in
                </a>
                <span className="w-3 h-[1px] bg-white/20"></span>
            </span>
        </div>
    </footer>
);
export default Footer;
