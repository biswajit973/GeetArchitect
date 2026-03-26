import React from 'react';
import { ADDRESS_SHORT, WHATSAPP_URL } from '../constants/contact';

const BlogSection = () => {
    return (
        <section className="bg-[#FAFAFA] px-6 py-[4.5rem] sm:px-8 lg:px-20 lg:py-[5.5rem] border-t border-black/5 relative overflow-hidden">
            <div className="absolute right-0 top-1/2 -translate-y-1/2 text-[18rem] font-serif italic text-black/[0.025] leading-none pointer-events-none select-none hidden lg:block">
                Go
            </div>

            <div className="max-w-5xl mx-auto">
                <div className="flex items-center gap-4 mb-8">
                    <span className="w-10 h-[1px] bg-accent"></span>
                    <span className="text-accent font-sans uppercase tracking-[0.3em] text-xs font-bold">Why Clients Choose Us</span>
                </div>

                <h2 className="mb-8 text-4xl font-serif font-bold leading-[1.08] tracking-tight text-primary sm:text-5xl lg:text-[3.35rem]">
                    Design decisions get easier when the process is clear.
                </h2>

                <div className="max-w-3xl space-y-5">
                    <p className="font-sans text-lg font-medium leading-relaxed text-primary/80">
                        We do not just show ideas. We help clients make better decisions from the first brief to the final execution stage.
                    </p>
                    <p className="font-sans text-[16px] leading-relaxed text-primary/70">
                        Clients come to us for smart space planning, Vaastu-integrated design, premium yet cost-effective interiors, and strong 3D visualisation before site work begins.
                    </p>
                    <p className="font-sans text-[16px] leading-relaxed text-primary/70">
                        The goal is simple: create spaces that are beautiful, practical, sustainable, and valuable for the people using them.
                    </p>
                </div>

                <div className="mt-10 flex flex-wrap items-center gap-6">
                    <a
                        href={WHATSAPP_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative bg-primary text-white px-8 py-4 rounded-full text-sm font-sans font-bold tracking-[0.2em] uppercase overflow-hidden hover:shadow-[0_10px_40px_rgba(0,0,0,0.2)] transition-all duration-500"
                    >
                        <span className="absolute inset-0 bg-accent translate-y-full group-hover:translate-y-0 transition-transform duration-500 rounded-full"></span>
                        <span className="relative z-10">Get Free Consultation</span>
                    </a>

                    <div className="flex items-center gap-2 text-primary/40 text-xs font-mono uppercase tracking-widest">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                        {ADDRESS_SHORT}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BlogSection;
