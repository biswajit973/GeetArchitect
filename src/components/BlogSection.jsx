import React from 'react';

const BlogSection = () => {
    return (
        <section className="bg-[#FAFAFA] py-24 lg:py-36 px-6 sm:px-8 lg:px-20 border-t border-black/5 relative overflow-hidden">
            <div className="absolute right-0 top-1/2 -translate-y-1/2 text-[18rem] font-serif italic text-black/[0.025] leading-none pointer-events-none select-none hidden lg:block">
                Go
            </div>

            <div className="max-w-5xl mx-auto">
                <div className="flex items-center gap-4 mb-12">
                    <span className="w-10 h-[1px] bg-accent"></span>
                    <span className="text-accent font-sans uppercase tracking-[0.3em] text-xs font-bold">From Our Studio</span>
                </div>

                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-primary leading-[1.1] tracking-tight mb-10">
                    Good design is closer than you think.
                </h2>

                <div className="space-y-6 max-w-3xl">
                    <p className="font-sans leading-relaxed text-primary/80 text-xl font-medium">
                        If you live in Odisha, you do not need to go to a big city to find good design help.
                    </p>
                    <p className="font-sans leading-relaxed text-primary/70 text-lg">
                        We work from Junagarh and take projects across Odisha. We help with house plans, interiors, and Vaastu planning in a simple and clear way.
                    </p>
                    <p className="font-sans leading-relaxed text-primary/70 text-lg">
                        Our goal is simple: give you good design, clear guidance, and work that fits your budget.
                    </p>
                </div>

                <div className="mt-14 flex flex-wrap items-center gap-6">
                    <a
                        href="https://wa.me/919060408408"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative bg-primary text-white px-8 py-4 rounded-full text-sm font-sans font-bold tracking-[0.2em] uppercase overflow-hidden hover:shadow-[0_10px_40px_rgba(0,0,0,0.2)] transition-all duration-500"
                    >
                        <span className="absolute inset-0 bg-accent translate-y-full group-hover:translate-y-0 transition-transform duration-500 rounded-full"></span>
                        <span className="relative z-10">Contact Us</span>
                    </a>

                    <div className="flex items-center gap-2 text-primary/40 text-xs font-mono uppercase tracking-widest">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                        Junagarh, Odisha
                    </div>
                </div>
            </div>
        </section>
    );
};

export default BlogSection;
