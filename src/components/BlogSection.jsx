import React, { useState } from 'react';

const content = {
    en: {
        tag: "From the Studio",
        heading: "World-Class Design.\nRight at Your Doorstep.",
        body: [
            "If you are from Odisha — especially Western Odisha — you no longer need to travel to Bhubaneswar, Hyderabad, or other big cities just to find a proper architect or an interior designer. The days of settling for second-best locally are over.",
            "At Geet Agarwal Architects, we bring the same quality of work you would expect from a top metropolitan studio — straight to your home, right here in Junagarh and across all of Odisha. From Sambalpur to Balangir, from Bhawanipatna to your very own village — we serve you, at your doorstep.",
            "World-class architecture, Vaastu-compliant planning, and luxury interiors — at a price that respects your hard-earned money. Because good design should not be a privilege of only the big cities."
        ],
        cta: "Connect With Us",
        lang: "Language",
    },
    hi: {
        tag: "स्टूडियो से",
        heading: "विश्वस्तरीय डिज़ाइन।\nआपके दरवाज़े पर।",
        body: [
            "अगर आप ओडिशा से हैं — ख़ासकर पश्चिम ओडिशा से — तो अब आपको एक अच्छे आर्किटेक्ट या इंटीरियर डिज़ाइनर के लिए भुवनेश्वर, हैदराबाद या किसी बड़े शहर तक जाने की ज़रूरत नहीं है।",
            "गीत अग्रवाल आर्किटेक्ट्स में, हम वही गुणवत्ता लेकर आते हैं जो आप किसी बड़े मेट्रो स्टूडियो से उम्मीद करते हैं — सीधे आपके घर तक, जुनागढ़ और पूरे ओडिशा में। संबलपुर से बलांगीर, भवानीपटना से आपके अपने गाँव तक — हम आपकी सेवा में हैं।",
            "विश्वस्तरीय स्थापत्य, वास्तु-सम्मत नियोजन, और लग्जरी इंटीरियर — एक ऐसी कीमत पर जो आपकी मेहनत की कमाई का सम्मान करे।"
        ],
        cta: "हमसे जुड़ें",
        lang: "भाषा",
    },
    or: {
        tag: "ଷ୍ଟୁଡ଼ିଓ ରୁ",
        heading: "ବିଶ୍ୱମାନର ଡିଜ଼ାଇନ।\nଆପଣଙ୍କ ଦ୍ୱାରରେ।",
        body: [
            "ଯଦି ଆପଣ ଓଡ଼ିଶାର — ବିଶେଷ କରି ପଶ୍ଚିମ ଓଡ଼ିଶାର — ଆଉ ଆପଣଙ୍କୁ ଏକ ଭଲ ଆର୍କିଟେକ୍ଟ ବା ଇଣ୍ଟେରିୟର ଡିଜ଼ାଇନର ଖୋଜ ପାଇଁ ଭୁବନେଶ୍ୱର, ହୈଦ୍ରାବାଦ ବା ଅନ୍ୟ ବଡ ସହର ଯିବାକୁ ପଡ଼ିବ ନାହିଁ।",
            "ଗୀତ ଅଗ୍ରୱାଲ ଆର୍କିଟେକ୍ଟସ ଆପଣଙ୍କ ପାଖରେ ସେହି ମାନ ଆଣୁଛି ଯାହା ଆପଣ ଏକ ବଡ ମେଟ୍ରୋ ଷ୍ଟୁଡ଼ିଓ ଠାରୁ ଆଶା କରନ୍ତି — ସିଧା ଆପଣଙ୍କ ଘରକୁ, ଜୁନାଗଡ ଓ ସାରା ଓଡ଼ିଶାରେ।",
            "ବିଶ୍ୱମାନର ସ୍ଥାପତ୍ୟ, ବାସ୍ତୁ-ସମ୍ମତ ଯୋଜନା, ଏବଂ ଲଗ୍ଜ଼ୁରୀ ଇଣ୍ଟେରିୟର — ଏକ ସଠିକ ମୂଲ୍ୟରେ।"
        ],
        cta: "ଆମ ସହ ଯୋଗ ଦିଅନ୍ତୁ",
        lang: "ଭାଷା",
    }
};

const langs = [
    { key: 'en', label: 'EN', full: 'English' },
    { key: 'hi', label: 'HI', label2: 'हिन्दी' },
    { key: 'or', label: 'OD', label2: 'ଓଡ଼ିଆ' },
];

const BlogSection = () => {
    const [lang, setLang] = useState('en');
    const [animating, setAnimating] = useState(false);

    const switchLang = (key) => {
        if (key === lang) return;
        setAnimating(true);
        setTimeout(() => {
            setLang(key);
            setAnimating(false);
        }, 280);
    };

    const c = content[lang];

    return (
        <section className="bg-[#FAFAFA] py-24 lg:py-36 px-6 sm:px-8 lg:px-20 border-t border-black/5 relative overflow-hidden">
            {/* Background large ghost text */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 text-[18rem] font-serif italic text-black/[0.025] leading-none pointer-events-none select-none hidden lg:block">
                Od
            </div>

            <div className="max-w-5xl mx-auto">

                {/* Top row: tag + lang switcher */}
                <div className="flex items-center justify-between mb-12 flex-wrap gap-4">
                    <div className="flex items-center gap-4">
                        <span className="w-10 h-[1px] bg-accent"></span>
                        <span className="text-accent font-sans uppercase tracking-[0.3em] text-xs font-bold">{c.tag}</span>
                    </div>

                    {/* Language Switcher Pills */}
                    <div className="flex items-center gap-2 bg-black/5 p-1 rounded-full">
                        {langs.map(l => (
                            <button
                                key={l.key}
                                onClick={() => switchLang(l.key)}
                                className={`px-4 py-1.5 rounded-full text-[11px] font-mono font-bold tracking-widest uppercase transition-all duration-400 ${lang === l.key
                                        ? 'bg-primary text-white shadow-sm'
                                        : 'text-primary/50 hover:text-primary hover:bg-black/5'
                                    }`}
                            >
                                {l.label2 || l.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Content with crossfade */}
                <div
                    className="transition-all duration-300"
                    style={{ opacity: animating ? 0 : 1, transform: animating ? 'translateY(8px)' : 'translateY(0)' }}
                >
                    <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-primary leading-[1.1] tracking-tight mb-10 whitespace-pre-line">
                        {c.heading}
                    </h2>

                    <div className="space-y-6 max-w-3xl">
                        {c.body.map((para, i) => (
                            <p key={i} className={`font-sans leading-relaxed text-primary/70 ${i === 0 ? 'text-xl font-medium text-primary/80' : 'text-lg'}`}>
                                {para}
                            </p>
                        ))}
                    </div>

                    {/* CTA */}
                    <div className="mt-14 flex flex-wrap items-center gap-6">
                        <a
                            href="https://wa.me/919060408408"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group relative bg-primary text-white px-8 py-4 rounded-full text-sm font-sans font-bold tracking-[0.2em] uppercase overflow-hidden hover:shadow-[0_10px_40px_rgba(0,0,0,0.2)] transition-all duration-500"
                        >
                            <span className="absolute inset-0 bg-accent translate-y-full group-hover:translate-y-0 transition-transform duration-500 rounded-full"></span>
                            <span className="relative z-10">{c.cta}</span>
                        </a>

                        {/* Location badge */}
                        <div className="flex items-center gap-2 text-primary/40 text-xs font-mono uppercase tracking-widest">
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                            Junagarh, Odisha
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
};
export default BlogSection;
