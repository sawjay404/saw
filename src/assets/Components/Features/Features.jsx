import React, { useState, useEffect, useRef } from 'react';

// --- Icons (Emerald strokes for Dark Mode) ---
const IconLightning = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
);

const IconDeviceMobile = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
    </svg>
);

const IconSearch = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
);

const IconShieldCheck = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

const EntranceAnimator = ({ children, delay, className, direction = 'translate-y-[40px]' }) => {
    const [isVisible, setIsVisible] = useState(false);
    const elementRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) setIsVisible(true);
            else setIsVisible(false);
        }, { threshold: 0.1 });
        if (elementRef.current) observer.observe(elementRef.current);
        return () => observer.disconnect();
    }, []);
    
    return (
        <div ref={elementRef} 
            className={`${className} transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-x-0 translate-y-0' : `opacity-0 ${direction}`}`}
            style={{ transitionDelay: `${delay}ms` }}>
            {children}
        </div>
    );
};

const featureData = [
    { icon: IconLightning, title: "Blazing Speed", description: "Sub-second load times that keep your bounce rates near zero.", delay: 100 },
    { icon: IconDeviceMobile, title: "Mobile First", description: "Design that flows perfectly from the smallest phone to the widest ultra-wide.", delay: 200 },
    { icon: IconSearch, title: "SEO Primed", description: "Clean code structure that Google's crawlers absolutely love.", delay: 300 },
    { icon: IconShieldCheck, title: "Risk-Free", description: "We build it first. You approve it. Then—and only then—you pay.", delay: 400 },
];

const Features = () => {
    return (
        <section id="features" className="bg-slate-950 py-24 lg:py-40 relative overflow-hidden">
            
            {/* Subtle Top Glow to transition from the White Hero */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                
                {/* Header Section */}
                <div className="text-center mb-24">
                    <EntranceAnimator delay={0} direction="translate-y-4">
                        <p className="text-emerald-400 font-black tracking-[0.3em] uppercase text-xs mb-4">The Standard</p>
                        <h2 style={{ fontFamily: "'Outfit', sans-serif" }} 
                            className="text-5xl md:text-7xl font-black text-white tracking-tight">
                            Engineered for <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-emerald-600">Pure Performance.</span>
                        </h2>
                    </EntranceAnimator>
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8">
                    
                    {/* LEFT COLUMN: THE "POWER" CARD */}
                    <div className="lg:col-span-4">
                        <EntranceAnimator delay={200} direction="translate-x-[-30px]" className="h-full">
                            <div className="bg-emerald-600 rounded-[2.5rem] p-10 md:p-12 text-slate-950 h-full flex flex-col justify-between relative group overflow-hidden">
                                {/* Geometric Overlay */}
                                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-black/10 rounded-full scale-150 blur-3xl group-hover:bg-black/20 transition-all duration-700" />
                                
                                <div>
                                    <h3 style={{ fontFamily: "'Outfit', sans-serif" }} className="text-4xl font-black leading-none mb-6">
                                        The <br />Simple <br />Pillars.
                                    </h3>
                                    <p className="text-emerald-950/80 font-bold leading-relaxed">
                                        We don't just build websites; we build high-conversion engines that look incredible on every screen.
                                    </p>
                                </div>

                                <div className="mt-12">
                                    <div className="flex flex-col gap-3">
                                        {['0.8s Load Time', 'SEO Optimized', 'Mobile Native'].map((stat) => (
                                            <div key={stat} className="flex items-center gap-2">
                                                <div className="w-1.5 h-1.5 rounded-full bg-slate-950" />
                                                <span className="text-sm font-black uppercase tracking-widest">{stat}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </EntranceAnimator>
                    </div>
                    
                    {/* RIGHT COLUMN: DARK FEATURE TILES */}
                    <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                        {featureData.map((feature, index) => (
                            <EntranceAnimator 
                                key={index} 
                                delay={feature.delay} 
                                direction="translate-y-10"
                                className="h-full"
                            >
                                <div className="group bg-slate-900/50 hover:bg-slate-900 p-8 rounded-[2.5rem] border border-white/5 hover:border-emerald-500/30 transition-all duration-500 h-full flex flex-col shadow-2xl relative overflow-hidden">
                                    
                                    {/* Subtle Icon Background Glow */}
                                    <div className="w-16 h-16 bg-emerald-500/10 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500 border border-emerald-500/20">
                                        <feature.icon />
                                    </div>
                                    
                                    <h3 style={{ fontFamily: "'Outfit', sans-serif" }} 
                                        className="text-2xl font-black text-white mb-4 tracking-tight">
                                        {feature.title}
                                    </h3> 
                                    <p className="text-slate-400 font-medium leading-relaxed mb-4">
                                        {feature.description}
                                    </p> 

                                    {/* Interactive Arrow that appears on hover */}
                                    <div className="mt-auto pt-4 opacity-0 group-hover:opacity-100 translate-x-[-10px] group-hover:translate-x-0 transition-all duration-500">
                                        <span className="text-emerald-400 text-xs font-black uppercase tracking-widest flex items-center gap-2">
                                            Learn More <span className="text-lg">→</span>
                                        </span>
                                    </div>
                                </div>
                            </EntranceAnimator>
                        ))}
                    </div>

                </div>
            </div>

            {/* Background Decor: A subtle radial glow in the corner */}
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />
        </section>
    );
};

export default Features;