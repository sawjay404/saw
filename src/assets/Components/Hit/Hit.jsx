import React, { useState, useEffect, useRef } from 'react';

// --- SVGs for Steps ---
const IconLightbulb = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
    </svg>
);
const IconCode = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
    </svg>
);
const IconRocket = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 008.73 8.38 14.97 14.97 0 002.57 20.5a14.96 14.96 0 0012.12-6.13z" />
    </svg>
);

const EntranceAnimator = ({ children, delay, className, direction = "translate-y-10" }) => {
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

const steps = [
    {
        number: "01",
        title: "The Strategy Call",
        description: "We dive deep into your brand's DNA. No generic templates—just a roadmap built for your specific growth goals.",
        icon: IconLightbulb,
        accent: "bg-emerald-500",
        delay: 0,
    },
    {
        number: "02",
        title: "High-Octane Build",
        description: "Our engineers craft your site for speed. We focus on Core Web Vitals from day one, ensuring a 90+ performance score.",
        icon: IconCode,
        accent: "bg-slate-900",
        delay: 200,
    },
    {
        number: "03",
        title: "Approval & Launch",
        description: "Review your site on our staging server. We don't ship until you're obsessed with the result. Satisfaction, guaranteed.",
        icon: IconRocket,
        accent: "bg-emerald-500",
        delay: 400,
    },
];

const HowItWorks = () => {
    return (
        <section id="how-it-works" className="bg-white py-24 lg:py-40 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Header Section */}
                <div className="text-center mb-32">
                    <EntranceAnimator delay={0}>
                        <span className="text-emerald-600 font-black tracking-widest uppercase text-sm">Execution</span>
                        <h2 style={{ fontFamily: "'Outfit', sans-serif" }} 
                            className="mt-6 text-5xl md:text-7xl font-black text-slate-900 tracking-tight leading-none">
                            Our 3-Step <span className="text-slate-300">Process.</span>
                        </h2>
                    </EntranceAnimator>
                </div>
                
                <div className="relative">
                    {/* The Background Number Watermark (Desktop only) */}
                    <div className="hidden lg:block absolute inset-0 pointer-events-none overflow-hidden">
                         <div className="flex justify-between items-center h-full opacity-[0.03] text-[20rem] font-black select-none px-10">
                            <span>01</span>
                            <span>02</span>
                            <span>03</span>
                         </div>
                    </div>

                    {/* Step Cards Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 relative z-10">
                        {steps.map((step, index) => (
                            <EntranceAnimator 
                                key={index} 
                                delay={step.delay} 
                                className="group h-full"
                            >
                                <div className="relative p-8 rounded-[2.5rem] bg-slate-50 border border-slate-100 hover:bg-white hover:border-emerald-200 transition-all duration-500 h-full flex flex-col shadow-sm hover:shadow-2xl hover:-translate-y-2">
                                    
                                    {/* Icon Badge */}
                                    <div className={`${step.accent} w-16 h-16 rounded-2xl flex items-center justify-center mb-10 shadow-lg shadow-slate-200`}>
                                        <step.icon className="w-8 h-8 text-white" />
                                    </div>
                                    
                                    {/* Step Label */}
                                    <span className="text-emerald-600 font-black text-xs uppercase tracking-widest mb-4 block">
                                        Step {step.number}
                                    </span>
                                    
                                    <h3 style={{ fontFamily: "'Outfit', sans-serif" }} 
                                        className="text-3xl font-black text-slate-900 mb-6 tracking-tight group-hover:text-emerald-600 transition-colors">
                                        {step.title}
                                    </h3>
                                    
                                    <p className="text-slate-500 font-medium leading-relaxed text-lg">
                                        {step.description}
                                    </p>

                                    {/* Bottom Decorative Line */}
                                    <div className="mt-auto pt-10">
                                        <div className="w-12 h-1 bg-slate-200 group-hover:w-full group-hover:bg-emerald-500 transition-all duration-700 rounded-full" />
                                    </div>
                                </div>
                            </EntranceAnimator>
                        ))}
                    </div>
                </div>

                {/* Bottom CTA for the process */}
                <EntranceAnimator delay={600} direction="translate-y-4">
                    <div className="mt-20 text-center">
                        <a href="https://calendly.com/jvbenitez404/30min" className="inline-flex items-center gap-4 text-slate-900 font-black uppercase tracking-widest group">
                            <span className="w-12 h-px bg-slate-200 group-hover:w-20 group-hover:bg-emerald-500 transition-all duration-500" />
                            Book your strategy call
                            <span className="w-12 h-px bg-slate-200 group-hover:w-20 group-hover:bg-emerald-500 transition-all duration-500" />
                        </a>
                    </div>
                </EntranceAnimator>
            </div>
        </section>
    );
};

export default HowItWorks;