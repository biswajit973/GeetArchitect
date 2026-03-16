import React from 'react';

const projects = [
    {
        type: 'Hospital',
        title: 'City Care Hospital',
        note: 'Patient wing, waiting hall, and front entry work.',
        place: 'Bhawanipatna',
        stage: 'Site work',
    },
    {
        type: 'Gym',
        title: 'Iron Pulse Gym',
        note: 'Workout floor, locker area, and reception setup.',
        place: 'Sambalpur',
        stage: 'Fit-out',
    },
    {
        type: 'Shopping Mall',
        title: 'Urban Square Mall',
        note: 'Retail bays, food court floor, and facade work.',
        place: 'Raipur',
        stage: 'Facade work',
    },
];

const OngoingProjects = () => {
    return (
        <section className="border-t border-[#8A1538]/10 bg-[#f3efe8] px-6 py-16 sm:px-8 md:py-20 lg:px-20">
            <div className="mx-auto max-w-5xl">
                <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                    <div>
                        <div className="mb-2 inline-flex items-center gap-3 rounded-full border border-[#8A1538]/14 bg-white px-3 py-1.5">
                            <span className="ongoing-blink relative inline-flex h-2 w-2 rounded-full bg-[#8A1538]"></span>
                            <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8A1538]">
                                On Going Projects
                            </span>
                        </div>
                    </div>
                    <p className="max-w-sm font-sans text-[13px] leading-6 text-[#8A1538]/70">
                        Three live projects now under work.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-3.5 md:grid-cols-3">
                    {projects.map((project) => (
                        <article
                            key={project.title}
                            className="h-full rounded-[18px] border border-[#8A1538]/14 bg-white p-[14px] shadow-[0_10px_24px_rgba(138,21,56,0.04)]"
                        >
                            <div className="flex h-full flex-col rounded-[14px] bg-[#fffaf7] p-3.5">
                                <div className="mb-3 flex items-center justify-between gap-3">
                                    <span className="rounded-full bg-[#8A1538]/7 px-2.5 py-1 font-sans text-[9px] font-semibold uppercase tracking-[0.18em] text-[#8A1538]/82">
                                        {project.type}
                                    </span>
                                    <span className="inline-flex items-center gap-1.5 font-sans text-[9px] font-semibold uppercase tracking-[0.18em] text-[#8A1538]">
                                        <span className="ongoing-blink relative inline-flex h-1.5 w-1.5 rounded-full bg-[#8A1538]"></span>
                                        Live
                                    </span>
                                </div>

                                <h3 className="font-sans text-[15px] font-bold leading-snug text-[#8A1538]">
                                    {project.title}
                                </h3>
                                <p className="mt-2 font-sans text-[12px] leading-5 text-[#8A1538]/78">
                                    {project.note}
                                </p>

                                <div className="mt-auto flex items-center justify-between border-t border-[#8A1538]/10 pt-4">
                                    <span className="font-sans text-[10px] uppercase tracking-[0.16em] text-[#8A1538]/62">
                                        {project.place}
                                    </span>
                                    <span className="font-sans text-[10px] font-medium text-[#8A1538]/82">
                                        {project.stage}
                                    </span>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default OngoingProjects;
