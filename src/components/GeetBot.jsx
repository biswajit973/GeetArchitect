import React, { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send, Bot } from 'lucide-react';
import { playClick } from '../utils/sounds';

const GeetBot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { sender: 'bot', text: 'Hello! I am Geet Bot 🤖. How can I assist you in crafting your perfect space today?' }
    ]);
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    const faq = [
        { q: "What services do you offer?", a: "We specialize in end-to-end luxury architectural design, interior design, and 100% Vaastu-compliant structural planning." },
        { q: "What is your typical process?", a: "Our process has 4 steps: Briefing, Design, Execution, and Handover. We handle everything in-house for absolute perfection." },
        { q: "Do you take international projects?", a: "Yes, we consult globally for architectural design and provide comprehensive 3D remote workflows so you are always connected to the build." },
        { q: "How can I book a consultation?", a: "You can click the 'Connect' button in our navigation or reach out to us via the WhatsApp floating icon on the left!" }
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
                className={`fixed bottom-6 right-6 md:bottom-12 md:right-12 z-[900] bg-primary text-white p-4 lg:p-5 rounded-full shadow-2xl hover:bg-black transition-transform duration-500 hover:scale-[1.05] flex items-center justify-center ${isOpen ? 'scale-0 opacity-0 pointer-events-none' : 'scale-100 opacity-100 pointer-events-auto'}`}
            >
                <MessageSquare size={30} className="md:w-8 md:h-8" />
                <span className="absolute -top-1 -right-1 md:-top-2 md:-right-2 w-4 h-4 md:w-5 md:h-5 bg-accent rounded-full animate-pulse border-2 border-white"></span>
            </button>

            {/* Chat Window */}
            <div className={`fixed bottom-0 right-0 w-full h-[85vh] md:h-auto md:w-[420px] md:bottom-28 md:right-12 z-[1000] bg-[#FAFAFA] md:rounded-[2rem] shadow-[0_20px_80px_rgba(0,0,0,0.2)] border border-black/5 flex flex-col overflow-hidden transition-all duration-500 md:origin-bottom-right ${isOpen ? 'translate-y-0 md:scale-100 opacity-100 pointer-events-auto' : 'translate-y-full md:translate-y-0 md:scale-75 opacity-0 pointer-events-none'}`}>

                {/* Header */}
                <div className="bg-primary text-white p-6 flex items-center justify-between shadow-lg relative z-10">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/20">
                            <Bot size={24} className="text-accent" />
                        </div>
                        <div>
                            <h3 className="font-serif font-bold text-xl leading-tight">Geet Bot</h3>
                            <p className="text-[10px] uppercase tracking-[0.2em] text-accent font-sans mt-0.5">Online • Ready</p>
                        </div>
                    </div>
                    <button onClick={() => setIsOpen(false)} className="text-white/70 hover:text-white hover:bg-white/10 p-2.5 rounded-full transition-colors">
                        <X size={24} />
                    </button>
                </div>

                {/* Chat Area */}
                <div className="flex-1 bg-white p-6 overflow-y-auto max-h-[60vh] md:max-h-[min(500px,60vh)] scrollbar-hide space-y-5">
                    {messages.map((msg, idx) => (
                        <div key={idx} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[85%] p-4 lg:p-5 rounded-[1.5rem] text-sm lg:text-base font-sans leading-relaxed transition-all animate-in fade-in slide-in-from-bottom-2 ${msg.sender === 'user' ? 'bg-primary text-white rounded-br-sm shadow-md' : 'bg-[#FAFAFA] border border-black/5 text-primary shadow-sm rounded-bl-sm'}`}>
                                {msg.text}
                            </div>
                        </div>
                    ))}
                    {isTyping && (
                        <div className="flex justify-start">
                            <div className="bg-[#FAFAFA] border border-black/5 p-5 rounded-[1.5rem] rounded-bl-sm flex gap-1.5 shadow-sm">
                                <span className="w-2.5 h-2.5 bg-primary/40 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                                <span className="w-2.5 h-2.5 bg-primary/40 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                                <span className="w-2.5 h-2.5 bg-primary/40 rounded-full animate-bounce"></span>
                            </div>
                        </div>
                    )}
                    <div ref={messagesEndRef} />
                </div>

                {/* FAQ Quick Replies */}
                <div className="p-5 bg-white border-t border-black/5 relative z-10 shadow-[0_-10px_30px_rgba(0,0,0,0.03)]">
                    <p className="text-xs font-sans text-primary/40 uppercase tracking-[0.2em] font-bold mb-4 pl-1">Quick Questions</p>
                    <div className="flex flex-col gap-2.5">
                        {faq.map((item, idx) => (
                            <button
                                key={idx}
                                onClick={() => handleSend(item.q, item.a)}
                                disabled={isTyping}
                                className="text-left py-3.5 px-5 rounded-2xl border border-primary/10 text-sm font-sans text-primary hover:bg-[#FAFAFA] hover:shadow-sm hover:border-primary/20 transition-all flex items-center justify-between group disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <span className="truncate pr-4 font-medium">{item.q}</span>
                                <Send size={16} className="text-primary/20 group-hover:text-accent group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all shrink-0" />
                            </button>
                        ))}
                    </div>
                </div>

            </div>
        </>
    );
};
export default GeetBot;
