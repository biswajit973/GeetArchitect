import React, { useState } from 'react';

const ContactModal = ({ isOpen, onClose }) => {
    const [formData, setFormData] = useState({ name: '', phone: '', description: '' });
    const [status, setStatus] = useState('idle');

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus('submitting');

        // Simulate sending data
        setTimeout(() => {
            setStatus('success');
            setTimeout(() => {
                setStatus('idle');
                setFormData({ name: '', phone: '', description: '' });
                onClose();
            }, 3000);
        }, 1200);
    };

    return (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={onClose}></div>

            <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[2.5rem] shadow-2xl transform transition-all animate-in fade-in zoom-in-95 duration-300 flex flex-col md:flex-row">

                {/* ─── LEFT PANEL — Brand + Contact Info (dark) ─── */}
                <div className="bg-primary text-white p-10 md:p-12 md:w-[42%] rounded-t-[2.5rem] md:rounded-l-[2.5rem] md:rounded-tr-none flex flex-col justify-between relative overflow-hidden shrink-0">
                    {/* Subtle decorative accent glow */}
                    <div className="absolute -top-20 -right-20 w-48 h-48 bg-accent/15 rounded-full blur-[4rem] pointer-events-none"></div>
                    <div className="absolute -bottom-16 -left-16 w-40 h-40 bg-white/5 rounded-full blur-[3rem] pointer-events-none"></div>

                    <div className="relative z-10">
                        <h3 className="text-3xl md:text-4xl font-serif font-bold mb-2 leading-tight">Let's Build<br />Something <span className="text-accent italic">Great.</span></h3>
                        <p className="text-white/50 font-sans text-sm mb-10 leading-relaxed">Reach us directly or fill the form — we respond within 24 hours.</p>

                        {/* Contact Cards */}
                        <div className="space-y-4">
                            <a href="tel:+919060408408" className="flex items-center gap-4 bg-white/5 hover:bg-white/10 p-4 rounded-2xl transition-all duration-300 group border border-white/5 hover:border-white/10">
                                <div className="w-11 h-11 shrink-0 rounded-full bg-accent/20 flex items-center justify-center">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.98.37 1.94.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.87.33 1.83.57 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
                                </div>
                                <div>
                                    <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/40">Call / WhatsApp</p>
                                    <p className="text-sm font-sans font-semibold text-white/90 group-hover:text-white transition-colors">+91 90604 08408</p>
                                </div>
                            </a>

                            <a href="mailto:geetagarwalarchitects@gmail.com" className="flex items-center gap-4 bg-white/5 hover:bg-white/10 p-4 rounded-2xl transition-all duration-300 group border border-white/5 hover:border-white/10">
                                <div className="w-11 h-11 shrink-0 rounded-full bg-accent/20 flex items-center justify-center">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent"><rect width="20" height="16" x="2" y="4" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>
                                </div>
                                <div>
                                    <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/40">Email</p>
                                    <p className="text-sm font-sans font-semibold text-white/90 group-hover:text-white transition-colors break-all">geetagarwalarchitects@gmail.com</p>
                                </div>
                            </a>

                            <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/5">
                                <div className="w-11 h-11 shrink-0 rounded-full bg-accent/20 flex items-center justify-center">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-accent"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path><circle cx="12" cy="10" r="3"></circle></svg>
                                </div>
                                <div>
                                    <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/40">Visit Us</p>
                                    <p className="text-sm font-sans font-semibold text-white/90 leading-snug">Shop No. 001, Beside Jio Office, Junagarh, Odisha</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Bottom status */}
                    <div className="relative z-10 mt-10 flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                        <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/40">Available for consultations</span>
                    </div>
                </div>

                {/* ─── RIGHT PANEL — Form (white) ─── */}
                <div className="bg-white p-10 md:p-12 md:w-[58%] rounded-b-[2.5rem] md:rounded-r-[2.5rem] md:rounded-bl-none relative">
                    <button onClick={onClose} className="absolute top-6 right-6 w-12 h-12 bg-[#F5F5F5] rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-colors duration-300 shadow-sm">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                    </button>

                    {status === 'success' ? (
                        <div className="text-center py-16 animate-in fade-in duration-500 flex flex-col items-center justify-center h-full">
                            <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
                                <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                            </div>
                            <h3 className="text-3xl font-serif text-primary mb-3 font-bold">Request Received!</h3>
                            <p className="text-primary/60 font-sans text-base max-w-xs">Thank you for reaching out. Our team will call you back shortly to discuss your visionary project.</p>
                        </div>
                    ) : (
                        <>
                            <h3 className="text-2xl md:text-3xl font-serif text-primary mb-1 font-bold mt-2">Request Consultation</h3>
                            <p className="text-primary/40 font-sans mb-8 text-sm">Fill in your details and we'll get back to you.</p>

                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div>
                                    <label className="block text-xs font-semibold text-primary/70 mb-2 uppercase tracking-wider">Your Name</label>
                                    <input required type="text" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} className="w-full bg-[#FAFAFA] border border-black/8 rounded-xl px-5 py-3.5 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all font-sans text-base" placeholder="John Doe" />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-primary/70 mb-2 uppercase tracking-wider">Phone Number</label>
                                    <input required type="tel" value={formData.phone} onChange={e => setFormData({ ...formData, phone: e.target.value })} className="w-full bg-[#FAFAFA] border border-black/8 rounded-xl px-5 py-3.5 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all font-sans text-base" placeholder="+91 90604 08408" />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold text-primary/70 mb-2 uppercase tracking-wider">Project Details & Requirements</label>
                                    <textarea required rows="4" value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} className="w-full bg-[#FAFAFA] border border-black/8 rounded-xl px-5 py-3.5 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-all font-sans text-base resize-none" placeholder="Briefly describe what services you need..."></textarea>
                                </div>

                                <button type="submit" disabled={status === 'submitting'} className="w-full bg-primary text-white py-4 rounded-xl font-bold font-sans text-base hover:bg-black hover:shadow-xl transition-all flex items-center justify-center disabled:opacity-70 group mt-2">
                                    {status === 'submitting' ? (
                                        <span className="flex items-center gap-2">
                                            <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                                            Submitting...
                                        </span>
                                    ) : (
                                        <>
                                            Request Consultation
                                            <svg className="ml-2 transform group-hover:translate-x-1 transition-transform" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                                        </>
                                    )}
                                </button>
                            </form>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};
export default ContactModal;
