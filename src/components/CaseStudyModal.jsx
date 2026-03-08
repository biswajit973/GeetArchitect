import React, { useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

const CaseStudyModal = ({ isOpen, onClose, project }) => {
    const [currentVideoIndex, setCurrentVideoIndex] = useState(0);

    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
            setCurrentVideoIndex(0); // Reset on open
        } else {
            document.body.style.overflow = 'auto';
        }
        return () => document.body.style.overflow = 'auto';
    }, [isOpen]);

    if (!isOpen || !project) return null;

    const navPrev = () => {
        if (Array.isArray(project.video)) {
            setCurrentVideoIndex((prev) => (prev === 0 ? project.video.length - 1 : prev - 1));
        }
    };

    const navNext = () => {
        if (Array.isArray(project.video)) {
            setCurrentVideoIndex((prev) => (prev === project.video.length - 1 ? 0 : prev + 1));
        }
    };

    return (
        <div className="fixed inset-0 z-[600] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/80 backdrop-blur-xl transition-opacity animate-in fade-in duration-300" onClick={onClose}></div>

            <div className="relative bg-[#FAFAFA] w-full max-w-6xl h-[90vh] md:h-[80vh] rounded-[3rem] overflow-hidden shadow-2xl flex flex-col md:flex-row transform transition-all duration-500 animate-in zoom-in-95 data-[state=open]:zoom-in-100">
                <button onClick={onClose} className="absolute top-6 right-6 md:top-8 md:right-8 z-50 bg-white/50 backdrop-blur-md hover:bg-primary text-primary hover:text-white p-3.5 rounded-full transition-colors border border-black/10">
                    <X size={24} />
                </button>

                <div className="w-full md:w-2/5 h-[35%] md:h-full relative overflow-hidden bg-black group">
                    {project.video ? (
                        <>
                            <video
                                key={Array.isArray(project.video) ? project.video[currentVideoIndex] : project.video}
                                src={Array.isArray(project.video) ? project.video[currentVideoIndex] : project.video}
                                autoPlay
                                loop
                                muted
                                playsInline
                                className="w-full h-full object-cover transition-opacity duration-500"
                            />
                            {Array.isArray(project.video) && project.video.length > 1 && (
                                <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col items-center justify-end bg-gradient-to-t from-black/80 to-transparent pointer-events-auto opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <div className="flex items-center gap-6 mb-3">
                                        <button onClick={navPrev} className="bg-white/20 hover:bg-white text-white hover:text-black p-2 rounded-full backdrop-blur-md transition-colors border border-white/30">
                                            <ChevronLeft size={16} />
                                        </button>
                                        <span className="text-white/80 font-mono text-[10px] tracking-widest font-bold">
                                            {currentVideoIndex + 1} / {project.video.length}
                                        </span>
                                        <button onClick={navNext} className="bg-white/20 hover:bg-white text-white hover:text-black p-2 rounded-full backdrop-blur-md transition-colors border border-white/30">
                                            <ChevronRight size={16} />
                                        </button>
                                    </div>
                                    <p className="font-sans text-xs text-white/50 tracking-widest uppercase">Project Video</p>
                                </div>
                            )}
                        </>
                    ) : (
                        <img src={project.img} alt={project.title} className="w-full h-full object-cover" />
                    )}
                    <div className="absolute inset-0 bg-primary/20 mix-blend-multiply pointer-events-none"></div>
                </div>

                <div className="w-full md:w-3/5 p-8 md:p-16 h-[65%] md:h-full overflow-y-auto scrollbar-hide">
                    <div className="flex items-center gap-4 mb-8">
                        <span className="bg-black/5 px-4 py-2 rounded-full font-mono text-xs uppercase tracking-widest text-primary font-bold">{project.year}</span>
                        <span className="font-sans text-xs uppercase tracking-widest text-primary/50 font-bold">{project.desc}</span>
                    </div>

                    <h2 className="text-4xl md:text-6xl font-serif font-bold text-primary mb-8 leading-[1.1]">{project.title}</h2>

                    <div className="space-y-6 text-primary/70 font-sans leading-relaxed text-lg">
                        <p>{project.longDesc[0]}</p>
                        <p>{project.longDesc[1]}</p>
                    </div>

                    <div className="mt-16 pt-10 border-t border-black/10">
                        <h4 className="font-serif font-bold text-2xl mb-8 flex items-center gap-4 text-primary"><span className="w-8 h-[2px] bg-accent"></span> Project Details</h4>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-y-6 gap-x-8">
                            {project.features.map((feat, i) => (
                                <li key={i} className="flex items-center gap-4 text-base font-sans font-medium text-primary/80">
                                    <div className="w-2 h-2 rounded-full bg-accent shadow-[0_0_10px_rgba(204,88,51,0.5)]"></div>
                                    {feat}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default CaseStudyModal;
