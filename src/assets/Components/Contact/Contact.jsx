import React, { useState, useEffect, useRef } from 'react';

// --- Entrance Animator ---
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

const Contact = () => {
    return (
        <section id="contact" className="bg-slate-950 py-24 lg:py-40 relative overflow-hidden">
            
            {/* Dark Mode Background Accents */}
            <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-[120px] -mr-40 -mb-40" />
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                
                {/* Header Section */}
                <div className="max-w-3xl mb-20">
                    <EntranceAnimator delay={0} direction="translate-x-[-20px]">
                        <span className="text-emerald-500 font-black tracking-[0.3em] uppercase text-xs">Reach Out</span>
                        <h2 style={{ fontFamily: "'Outfit', sans-serif" }} 
                            className="mt-6 text-5xl md:text-7xl font-black text-white tracking-tight leading-none">
                            Ready to <span className="text-slate-700">Start?</span>
                        </h2>
                        <p className="mt-8 text-xl text-slate-400 font-medium max-w-xl">
                            I’m currently accepting new projects. Send a message to discuss your vision or schedule a strategy call.
                        </p>
                    </EntranceAnimator>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-stretch">
                    
                    {/* Left Column: The Form */}
                    <EntranceAnimator delay={200} direction="translate-y-10">
                        <div className="bg-slate-900/50 backdrop-blur-xl p-8 md:p-12 rounded-[2.5rem] border border-white/5 shadow-2xl h-full flex flex-col justify-center transition-all duration-500 hover:border-emerald-500/30">
                            <h3 className="text-2xl font-black text-white mb-8 tracking-tight">Project Inquiry</h3>
                            
                            <form action="https://formspree.io/f/yourFormIdHere" method="POST" className="space-y-6">
                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">Full Name</label>
                                    <input 
                                        type="text" name="name" required 
                                        placeholder="John Doe"
                                        className="w-full bg-slate-950 border border-white/5 rounded-2xl p-4 text-white placeholder-slate-700 focus:ring-2 focus:ring-emerald-500 focus:outline-none transition-all"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">Email Address</label>
                                    <input 
                                        type="email" name="_replyto" required 
                                        placeholder="john@example.com"
                                        className="w-full bg-slate-950 border border-white/5 rounded-2xl p-4 text-white placeholder-slate-700 focus:ring-2 focus:ring-emerald-500 focus:outline-none transition-all"
                                    />
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 ml-1">Project Details</label>
                                    <textarea 
                                        name="message" required rows="4" 
                                        placeholder="Tell me about your needs..."
                                        className="w-full bg-slate-950 border border-white/5 rounded-2xl p-4 text-white placeholder-slate-700 focus:ring-2 focus:ring-emerald-500 focus:outline-none transition-all resize-none"
                                    ></textarea>
                                </div>

                                <button type="submit" className="w-full py-5 bg-emerald-500 text-slate-950 font-black uppercase tracking-widest rounded-2xl hover:bg-white transition-all active:scale-[0.98] shadow-xl shadow-emerald-500/20">
                                    Send Inquiry
                                </button>
                            </form>
                        </div>
                    </EntranceAnimator>

                    {/* Right Column: Map & Info */}
                    <div className="flex flex-col gap-8">
                        {/* The Map */}
                        <EntranceAnimator delay={400} direction="translate-y-10" className="flex-grow">
                            <div className="w-full h-full min-h-[350px] rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/5 transition-all duration-700 group ">
                                <iframe 
                                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d123652.1932152843!2d120.84439148404768!3d14.417336215324204!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x33962660d5c07883%3A0xc32a689b1404646!2sCavite%2C%20Philippines!5e0!3m2!1sen!2sph!4v1710330000000!5m2!1sen!2sph" 
                                    width="100%" 
                                    height="100%" 
                                    style={{ border: 0 }} 
                                    allowFullScreen="" 
                                    loading="lazy" 
                                    title="Office Location"
                                    className="scale-105 group-hover:scale-100 transition-transform duration-1000 opacity-70 group-hover:opacity-100"
                                ></iframe>
                            </div>
                        </EntranceAnimator>

                        {/* Quick Contact Info */}
                        <EntranceAnimator delay={600} direction="translate-y-10">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="bg-slate-900/50 p-7 rounded-[2.5rem] border border-white/5 hover:border-emerald-500/30 transition-colors">
                                    <p className="text-[10px] font-black uppercase tracking-widest text-emerald-500 mb-2">Direct Mail</p>
                                    <p className="text-white font-bold tracking-tight">jvbenitez404@gmail.com</p>
                                </div>
                                <div className="bg-slate-900/50 p-7 rounded-[2.5rem] border border-white/5 hover:border-emerald-500/30 transition-colors">
                                    <p className="text-[10px] font-black uppercase tracking-widest text-emerald-500 mb-2">Based In</p>
                                    <p className="text-white font-bold tracking-tight">Cavite, Philippines</p>
                                </div>
                            </div>
                        </EntranceAnimator>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Contact;