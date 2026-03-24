import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send, Bot } from 'lucide-react';
import { playClick } from '../utils/sounds';

const GeetBot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { sender: 'bot', text: 'Hello. I am Geet Bot. How can I help you?' }
    ]);
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    const faq = [
        { q: "What services do you offer?", a: "We work on building design, interior design, and Vaastu planning." },
        { q: "What is your process?", a: "Our process has 4 steps: talk, design, build, and handover." },
        { q: "Do you take projects outside Odisha?", a: "Yes. We can discuss projects in other cities too." },
        { q: "How can I contact you?", a: "You can click the Contact button or use WhatsApp." }
    ];

    const handleSend = (question, answer) => {
        setMessages(prev => [...prev, { sender: 'user', text: question }]);
        setIsTyping(true);

        setTimeout(() => {
            setMessages(prev => [...prev, { sender: 'bot', text: answer }]);
            setIsTyping(false);
        }, 750);
    };

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isTyping]);

    return (
        <>
            {/* FAB */}
            <button
                onClick={() => { playClick(); setIsOpen(true); }}
                className={`fixed bottom-6 right-6 md:bottom-10 md:right-10 z-[900] flex h-14 w-14 items-center justify-center rounded-full border border-white/20 bg-primary text-white shadow-[0_18px_36px_rgba(16,39,82,0.28)] transition-all duration-400 hover:scale-[1.04] hover:bg-black ${isOpen ? 'scale-90 opacity-0 pointer-events-none' : 'scale-100 opacity-100 pointer-events-auto'}`}
                aria-label="Open live chat"
            >
                <MessageSquare size={22} />
                <span className="absolute -right-0.5 -top-0.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-accent animate-pulse"></span>
            </button>

            {/* Chat Window */}
            <div className={`fixed bottom-24 right-3 z-[1000] flex max-h-[min(72vh,34rem)] w-[min(21rem,calc(100vw-1.5rem))] flex-col overflow-hidden rounded-[1.75rem] border border-black/6 bg-white/92 shadow-[0_28px_90px_rgba(0,0,0,0.18)] backdrop-blur-xl transition-all duration-400 origin-bottom-right md:bottom-28 md:right-10 md:w-[22rem] ${isOpen ? 'translate-y-0 scale-100 opacity-100 pointer-events-auto' : 'translate-y-4 scale-95 opacity-0 pointer-events-none'}`}>

                {/* Header */}
                <div className="relative z-10 flex items-center justify-between border-b border-black/5 bg-primary px-4 py-3.5 text-white shadow-lg">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full border border-white/16 bg-white/10 backdrop-blur-sm">
                            <Bot size={18} className="text-accent" />
                        </div>
                        <div>
                            <h3 className="font-serif text-lg font-bold leading-tight">Live Chat</h3>
                            <p className="mt-0.5 font-sans text-[10px] uppercase tracking-[0.2em] text-accent">Online • Quick Help</p>
                        </div>
                    </div>
                    <button onClick={() => setIsOpen(false)} className="rounded-full p-2 text-white/72 transition-colors hover:bg-white/10 hover:text-white" aria-label="Close live chat">
                        <X size={18} />
                    </button>
                </div>

                {/* Chat Area */}
                <div className="scrollbar-hide flex-1 space-y-3 overflow-y-auto bg-white/90 px-4 py-4">
                    {messages.map((msg, idx) => (
                        <div key={idx} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[84%] rounded-[1.2rem] px-3.5 py-3 text-[13px] font-sans leading-6 transition-all ${msg.sender === 'user' ? 'rounded-br-sm bg-primary text-white shadow-[0_10px_22px_rgba(16,39,82,0.12)]' : 'rounded-bl-sm border border-black/5 bg-[#faf8f5] text-primary shadow-[0_6px_18px_rgba(0,0,0,0.04)]'}`}>
                                {msg.text}
                            </div>
                        </div>
                    ))}
                    {isTyping && (
                        <div className="flex justify-start">
                            <div className="flex gap-1.5 rounded-[1.2rem] rounded-bl-sm border border-black/5 bg-[#faf8f5] px-4 py-3 shadow-[0_6px_18px_rgba(0,0,0,0.04)]">
                                <span className="h-2 w-2 rounded-full bg-primary/40 animate-bounce [animation-delay:-0.3s]"></span>
                                <span className="h-2 w-2 rounded-full bg-primary/40 animate-bounce [animation-delay:-0.15s]"></span>
                                <span className="h-2 w-2 rounded-full bg-primary/40 animate-bounce"></span>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* FAQ Quick Replies */}
                <div className="relative z-10 border-t border-black/5 bg-white/95 px-4 py-3.5 shadow-[0_-10px_30px_rgba(0,0,0,0.03)]">
                    <p className="mb-3 pl-1 font-sans text-[10px] font-bold uppercase tracking-[0.22em] text-primary/38">Quick Questions</p>
                    <div className="flex flex-wrap gap-2">
                        {faq.map((item, idx) => (
                            <button
                                key={idx}
                                onClick={() => handleSend(item.q, item.a)}
                                disabled={isTyping}
                                className="group inline-flex items-center gap-2 rounded-full border border-primary/10 bg-[#faf8f5] px-3.5 py-2 text-left text-[12px] font-medium text-primary transition-all hover:border-primary/20 hover:bg-white hover:shadow-sm disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                <span className="max-w-[220px] truncate">{item.q}</span>
                                <Send size={13} className="shrink-0 text-primary/22 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                            </button>
                        ))}
                    </div>
                </div>

            </div>
        </>
    );
};
export default GeetBot;
