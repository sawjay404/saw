import React, { useState, useEffect, useRef } from 'react';

// --- Icons ---
const IconArrowRight = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
    </svg>
);

const IconLightning = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
        <path d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
    </svg>
);

const IconDeviceMobile = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
        <path d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3m0 0V2.25A.75.75 0 0111.25 1.5h1.5a.75.75 0 01.75.75V3m-3 0h3M9 21h6" />
    </svg>
);

// --- Animation Wrapper ---
const EntranceAnimator = ({ children, delay, className }) => {
    const [isVisible, setIsVisible] = useState(false);
    const elementRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => setIsVisible(entry.isIntersecting), { threshold: 0.1 });
        if (elementRef.current) observer.observe(elementRef.current);
        return () => observer.disconnect();
    }, []);

    return (
        <div ref={elementRef} className={`${className} transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`} style={{ transitionDelay: `${delay}ms` }}>
            {children}
        </div>
    );
};

const Hero = () => {
    return (
        <section id="home" className="relative bg-white pt-20 pb-32 overflow-hidden lg:min-h-screen lg:flex lg:items-center">
            {/* Background Blob */}
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[600px] h-[600px] bg-emerald-50 rounded-full blur-3xl -z-10" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                    
                    {/* Left Column: Typography */}
                    <div>
                        <EntranceAnimator delay={100}>
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-100 mb-6">
                                <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
                                <span className="text-xs font-bold text-emerald-700 uppercase tracking-widest font-sans">Available for March 2026</span>
                            </div>
                            <h1 style={{ fontFamily: "'Outfit', sans-serif" }} className="text-6xl lg:text-8xl font-black tracking-tight text-slate-900 leading-[0.9] mb-8">
                                Simple. <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-emerald-400">High-Performance.</span>
                            </h1>
                        </EntranceAnimator>

                        <EntranceAnimator delay={300}>
                            <p style={{ fontFamily: "'Inter', sans-serif" }} className="text-xl text-slate-500 leading-relaxed mb-10 max-w-lg">
                                We craft custom, lightning-fast web experiences optimized for speed and conversion. <span className="text-slate-900 font-bold">Stop losing customers to slow designs.</span>
                            </p>
                        </EntranceAnimator>

                        <EntranceAnimator delay={500}>
                            <div className="flex flex-col sm:flex-row items-center gap-6">
                                <a href="https://calendly.com/jvbenitez404/30min" className="w-full sm:w-auto px-10 py-5 bg-slate-900 text-white font-black text-lg rounded-2xl shadow-2xl hover:bg-emerald-600 hover:-translate-y-1 transition-all flex items-center justify-center gap-3 group">
                                    Start Your Project
                                    <IconArrowRight />
                                </a>
                                <div className="flex items-center gap-3">
                                    <div className="flex -space-x-3">
                                        {[1, 2, 3].map(i => <img key={i} className="w-10 h-10 rounded-full border-2 border-white" src={`https://i.pravatar.cc/100?u=${i}`} alt="user" />)}
                                    </div>
                                    <p className="text-sm font-bold text-slate-600">40+ Built this year</p>
                                </div>
                            </div>
                        </EntranceAnimator>
                    </div>

                    {/* Right Column: The Premium Paradox */}
                    <div className="relative perspective-1000 group">
                        <EntranceAnimator delay={400} className="relative py-20">
                            
                            {/* Main Desktop Frame */}
                            <div className="relative bg-slate-900 p-1.5 rounded-[2.5rem] shadow-[0_50px_100px_-20px_rgba(0,0,0,0.3)] transform -rotate-3 -translate-x-8 group-hover:rotate-0 group-hover:translate-x-0 transition-all duration-700 ease-out border border-white/10">
                                <div className="bg-white rounded-[2rem] overflow-hidden">
                                    <div className="flex gap-1.5 p-4 bg-slate-50/50 border-b border-slate-100">
                                        <div className="w-2.5 h-2.5 rounded-full bg-slate-200" />
                                        <div className="w-2.5 h-2.5 rounded-full bg-slate-200" />
                                    </div>
                                    <img src="/salon1.jpg" alt="Desktop" className="w-[500px] h-auto aspect-[4/3] object-cover" />
                                </div>
                            </div>

                            {/* Paradox Mobile Frame */}
                            <div className="absolute -right-4 lg:-right-12 top-1/2 -translate-y-1/2 w-48 lg:w-64 transform rotate-6 group-hover:rotate-2 group-hover:translate-x-4 transition-all duration-700 delay-75 z-30">
                                <div className="bg-slate-950 p-2 rounded-[3rem] shadow-2xl border border-white/10">
                                    <div className="bg-white rounded-[2.5rem] overflow-hidden aspect-[9/19] relative">
                                        <img src="/salon1.jpg" alt="Mobile" className="w-full h-full object-cover" />
                                        <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent pointer-events-none" />
                                    </div>
                                </div>
                            </div>

                            {/* Floating Glass Card */}
                            <div className="absolute -top-10 -left-10 z-40 transform -rotate-6 group-hover:-rotate-2 transition-all duration-700 delay-150">
                                <div className="backdrop-blur-xl bg-white/80 p-5 rounded-2xl shadow-2xl border border-white flex items-center gap-4 w-64">
                                    <div className="p-3 bg-emerald-500 rounded-xl text-white shadow-lg shadow-emerald-500/30">
                                        <IconLightning className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <p className="font-black text-slate-900 text-sm">Blazing Fast</p>
                                        <p className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest mt-0.5">99/100 Speed</p>
                                    </div>
                                </div>
                            </div>

                            {/* Trust Badge */}
                            <div className="absolute -bottom-10 right-0 z-50 transform rotate-2 group-hover:rotate-0 transition-all duration-700">
                                <div className="bg-slate-900 text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3 border border-white/5">
                                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                                    <p className="text-xs font-bold uppercase tracking-[0.2em]">Approval Before Payment</p>
                                </div>
                            </div>

                        </EntranceAnimator>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;