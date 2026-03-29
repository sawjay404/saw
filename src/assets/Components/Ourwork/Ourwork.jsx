import React, { useState, useEffect, useRef } from 'react';

// --- Entrance Animator for Scroll Effects ---
const EntranceAnimator = ({ children, delay, className, direction = 'translate-y-10' }) => {
    const [isVisible, setIsVisible] = useState(false);
    const elementRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) setIsVisible(true);
        }, { threshold: 0.1 });
        if (elementRef.current) observer.observe(elementRef.current);
        return () => observer.disconnect();
    }, []);

    return (
        <div ref={elementRef} 
            className={`${className} transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-y-0' : `opacity-0 ${direction}`}`}
            style={{ transitionDelay: `${delay}ms` }}>
            {children}
        </div>
    );
};

const OurWork = () => {
    const projects = [
        {
            title: "Fix it pro",
            category: "Handyman Services",
            image: "/mobilefix.jpg",
            stats: "99 Score",
            link: "https://fixitpro.vercel.app/"
        },
        {
            title: "Seasonal Pros",
            category: "Lawncare and snow removal",
            image: "/seasonal.jpg",
            stats: "1.2s Load",
            link: "https://seasonal-pros.vercel.app/"
        },
        {
            title: "Simply Websites",
            category: "Web Creation",
            image: "/simplyfast.jpg",
            stats: "SEO Optimized",
            link: "https://simply-websites.vercel.app/"
        }
    ];

    return (
        <section id="work" className="bg-slate-950 py-24 lg:py-40 relative overflow-hidden">
            
            {/* Background Glows for Depth */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-emerald-500/5 rounded-full blur-[120px]" />
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-emerald-900/10 rounded-full blur-[120px]" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 lg:mb-24 gap-8">
                    <EntranceAnimator delay={0} direction="translate-y-10" className="max-w-2xl">
                        <span className="text-emerald-500 font-black tracking-[0.3em] uppercase text-xs">Showcase</span>
                        <h2 style={{ fontFamily: "'Outfit', sans-serif" }} 
                            className="mt-6 text-5xl md:text-7xl font-black text-white tracking-tight leading-none">
                            Recent <span className="text-slate-700">Launches.</span>
                        </h2>
                    </EntranceAnimator>
                    
                    <EntranceAnimator delay={200} direction="translate-y-10">
                        <p className="text-xl text-slate-400 font-medium max-w-xs border-l-4 border-emerald-500 pl-6">
                            Clean code. <br />High conversion. <br />Zero bloat.
                        </p>
                    </EntranceAnimator>
                </div>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                    {projects.map((project, index) => (
                        <EntranceAnimator key={project.title} delay={index * 200} direction="translate-y-20">
                            <div className="group relative bg-slate-900 rounded-[3rem] overflow-hidden aspect-[4/5] cursor-pointer border border-white/5 transition-all duration-500 hover:border-emerald-500/30 shadow-2xl">
                                
                                {/* Image with zoom & subtle grayscale */}
                                <img 
                                    src={project.image} 
                                    alt={project.title}
                                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-60 group-hover:opacity-100"
                                />
                                
                                {/* Deep Gradient Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent opacity-90 transition-opacity" />

                                {/* Project Info */}
                                <div className="absolute bottom-0 left-0 w-full p-10 z-20">
                                    <div className="space-y-4">
                                        <div className="flex justify-between items-start">
                                            <span className="text-emerald-400 text-[10px] font-black uppercase tracking-[0.2em] bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
                                                {project.category}
                                            </span>
                                            <div className="text-white/40 text-[10px] font-black uppercase tracking-widest">
                                                {project.stats}
                                            </div>
                                        </div>
                                        
                                        <h3 style={{ fontFamily: "'Outfit', sans-serif" }} className="text-3xl font-black text-white tracking-tighter">
                                            {project.title}
                                        </h3>

                                        {/* Visit Button - Slides Up on Hover */}
                                        <div className="h-0 opacity-0 group-hover:h-12 group-hover:opacity-100 transition-all duration-500 ease-in-out">
                                            <a href={project.link} className="inline-flex items-center gap-3 text-white font-black text-sm uppercase tracking-widest mt-4 group/btn">
                                                Live Preview
                                                <div className="bg-emerald-500 p-2 rounded-full text-slate-950 group-hover/btn:scale-110 transition-transform">
                                                    <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                                    </svg>
                                                </div>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </EntranceAnimator>
                    ))}
                </div>

                {/* Bottom CTA */}
                <EntranceAnimator delay={800} direction="translate-y-10">
                    <div className="mt-32 pt-20 border-t border-white/5 flex flex-col items-center text-center">
                        <h4 className="text-2xl md:text-3xl font-bold text-white mb-8 tracking-tight">
                            Want a site that performs like these?
                        </h4>
                        <a href="#contact" className="px-10 py-5 bg-white text-slate-950 font-black uppercase tracking-widest rounded-2xl hover:bg-emerald-500 transition-all hover:scale-105 active:scale-95 shadow-xl shadow-white/5">
                            Start My Build
                        </a>
                    </div>
                </EntranceAnimator>
            </div>
        </section>
    );
};

export default OurWork;