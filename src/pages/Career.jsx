import React from 'react';

const Career = () => (
    <main className="min-h-screen pt-40 px-8 bg-background">
        <div className="max-w-4xl mx-auto">
            <h1 className="text-5xl md:text-7xl font-serif text-primary mb-6">Build the Future.</h1>
            <p className="text-xl text-primary/70 mb-16 font-sans">We are always looking for visionary architects and designers. Join a team pushing the boundaries of spatial harmony.</p>

            <div className="bg-white p-10 rounded-[2rem] shadow-xl border border-black/5 relative overflow-hidden">
                <div className="absolute top-0 w-full h-2 bg-gradient-to-r from-accent to-primary left-0"></div>
                <h3 className="text-2xl font-bold font-sans text-primary mb-4">Open Positions</h3>
                <div className="space-y-6">
                    <div className="flex items-center justify-between p-6 border border-black/10 rounded-2xl hover:border-accent transition-colors group cursor-pointer hover:shadow-lg">
                        <div>
                            <h4 className="text-xl font-bold text-primary mb-1 group-hover:text-accent transition-colors">Senior Interior Designer</h4>
                            <p className="text-primary/60 text-sm">Full Time &bull; Junagarh</p>
                        </div>
                        <button className="magnetic-btn bg-primary text-white px-6 py-2 rounded-full font-medium shadow-md">Apply</button>
                    </div>
                    <div className="flex items-center justify-between p-6 border border-black/10 rounded-2xl hover:border-accent transition-colors group cursor-pointer hover:shadow-lg">
                        <div>
                            <h4 className="text-xl font-bold text-primary mb-1 group-hover:text-accent transition-colors">Junior Architect</h4>
                            <p className="text-primary/60 text-sm">Full Time &bull; Remote / Junagarh</p>
                        </div>
                        <button className="magnetic-btn bg-primary text-white px-6 py-2 rounded-full font-medium shadow-md">Apply</button>
                    </div>
                </div>
            </div>
        </div>
    </main>
);
export default Career;
