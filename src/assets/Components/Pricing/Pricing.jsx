import React, { useState, useEffect, useRef } from 'react';

// --- SVGs ---
const IconCheck = ({ color = "text-emerald-500" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={`w-5 h-5 ${color}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
);

const EntranceAnimator = ({ children, delay, className, direction = 'translate-y-10' }) => {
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
            className={`${className} transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0 translate-x-0' : `opacity-0 ${direction}`}`}
            style={{ transitionDelay: `${delay}ms` }}>
            {children}
        </div>
    );
};

const Pricing = () => {
    return (
        <section id="pricing" className="bg-white py-24 lg:py-40 relative overflow-hidden">
            
            {/* Subtle Gradient background element */}
            <div className="absolute top-0 left-0 w-full h-64 bg-gradient-to-b from-slate-50 to-transparent" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                
                {/* Header */}
                <div className="text-center max-w-3xl mx-auto mb-24">
                    <EntranceAnimator delay={0}>
                        <span className="text-emerald-600 font-black tracking-[0.3em] uppercase text-xs">Investment</span>
                        <h2 style={{ fontFamily: "'Outfit', sans-serif" }} 
                            className="mt-8 text-5xl md:text-7xl font-black text-slate-900 tracking-tight leading-none">
                            Transparent <br />
                            <span className="text-slate-300">Value.</span>
                        </h2>
                        <p className="mt-8 text-xl text-slate-500 font-medium">
                            No subscription traps. No hidden costs. Just high-performance code.
                        </p>
                    </EntranceAnimator>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
                    
                    {/* Plan 1: Starter */}
                    <EntranceAnimator delay={200} direction="translate-x-[-20px]">
                        <div className="bg-slate-50 p-10 rounded-[2.5rem] border border-slate-100 flex flex-col h-[550px] transition-all duration-500 hover:shadow-xl group">
                            <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-2">Starter</h3>
                            <div className="flex items-baseline gap-1 mb-8 text-slate-900">
                                <span className="text-5xl font-black">$200</span>
                                <span className="text-slate-400 font-bold">/once</span>
                            </div>
                            
                            <ul className="space-y-5 mb-10">
                                {['3-Page Custom Build', 'Responsive Design', 'Basic SEO Setup', 'Speed Optimized'].map((feat) => (
                                    <li key={feat} className="flex items-center gap-3 text-slate-600 font-bold text-sm">
                                        <IconCheck /> {feat}
                                    </li>
                                ))}
                            </ul>
                            
                            <a href="https://calendly.com/jvbenitez404/30min" className="mt-auto block w-full text-center py-5 bg-white text-slate-900 font-black rounded-2xl hover:bg-slate-900 hover:text-white transition-all active:scale-95 border border-slate-200 shadow-sm">
                                Get Started
                            </a>
                        </div>
                    </EntranceAnimator>

                    {/* Plan 2: PRO (The Hero Card) */}
                    <EntranceAnimator delay={400} direction="translate-y-12">
                        <div className="relative bg-slate-900 p-10 md:p-12 rounded-[3rem] shadow-2xl flex flex-col h-[620px] lg:-translate-y-4 overflow-hidden group">
                            
                            <div className="absolute top-6 right-8 bg-emerald-500 text-slate-900 text-[10px] font-black px-4 py-1.5 rounded-full tracking-widest uppercase">
                                Most Popular
                            </div>
                            
                            <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-2">Professional</h3>
                            <div className="flex items-baseline gap-1 mb-8 text-white">
                                <span className="text-6xl font-black">$300</span>
                                <span className="text-slate-500 font-bold">/once</span>
                            </div>
                            
                            <ul className="space-y-5 mb-10">
                                {[
                                    '6-Page Custom Build', 
                                    'Advanced Performance Pack', 
                                    'Priority Support', 
                                    'Advanced SEO Strategy', 
                                    'Custom Animations'
                                ].map((feat) => (
                                    <li key={feat} className="flex items-center gap-3 text-slate-200 font-bold text-sm">
                                        <IconCheck color="text-emerald-400" /> {feat}
                                    </li>
                                ))}
                            </ul>
                            
                            <a href="https://calendly.com/jvbenitez404/30min" className="mt-auto block w-full text-center py-5 bg-emerald-500 text-slate-900 font-black rounded-2xl hover:bg-white transition-all active:scale-95 shadow-lg shadow-emerald-500/20">
                                Build My Site
                            </a>
                        </div>
                    </EntranceAnimator>

                    {/* Plan 3: Enterprise */}
                    <EntranceAnimator delay={600} direction="translate-x-[20px]">
                        <div className="bg-slate-50 p-10 rounded-[2.5rem] border border-slate-100 flex flex-col h-[550px] transition-all duration-500 hover:shadow-xl group">
                            <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-2">Enterprise</h3>
                            <div className="flex items-baseline gap-1 mb-8 text-slate-900">
                                <span className="text-4xl font-black uppercase tracking-tighter">Custom</span>
                            </div>
                            
                            <ul className="space-y-5 mb-10">
                                {[
                                    'Unlimited Pages', 
                                    'E-commerce Integration', 
                                    'Custom Functionality', 
                                    'Dedicated Maintenance'
                                ].map((feat) => (
                                    <li key={feat} className="flex items-center gap-3 text-slate-600 font-bold text-sm">
                                        <IconCheck /> {feat}
                                    </li>
                                ))}
                            </ul>
                            
                            <a href="https://calendly.com/jvbenitez404/30min" className="mt-auto block w-full text-center py-5 bg-white text-slate-900 font-black rounded-2xl hover:bg-slate-900 hover:text-white transition-all active:scale-95 border border-slate-200 shadow-sm">
                                Let's Talk
                            </a>
                        </div>
                    </EntranceAnimator>
                </div>

                {/* Final Trust Signal */}
                <EntranceAnimator delay={800} direction="translate-y-4">
                    <div className="mt-24 flex flex-col items-center">
                        <p className="text-slate-400 text-sm font-bold uppercase tracking-widest mb-4">Secure & Risk Free</p>
                        <div className="h-px w-20 bg-slate-200" />
                        <p className="mt-4 text-slate-500 text-lg font-medium text-center max-w-md italic">
                            "The project only completes when you say it's perfect."
                        </p>
                    </div>
                </EntranceAnimator>

            </div>
        </section>
    );
};

export default Pricing;