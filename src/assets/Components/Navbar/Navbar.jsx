import React, { useState, useEffect } from 'react';

// Outfit for the brand, Inter for the links
const fontLink = "https://fonts.googleapis.com/css2?family=Inter:wght@600&family=Outfit:wght@900&display=swap";

const IconRocket = ({ dark = false }) => (
    <div className={`${dark ? 'bg-slate-900' : 'bg-emerald-500'} p-2 rounded-xl -rotate-6 group-hover:rotate-0 transition-all duration-300 shadow-lg`}>
        <svg xmlns="http://www.w3.org/2000/svg" className={`w-5 h-5 ${dark ? 'text-emerald-400' : 'text-slate-900'}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
            <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
        </svg>
    </div>
);

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    // Prevent scrolling when mobile menu is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [isOpen]);

    const navLinks = [
        { name: 'Home', href: '#home' },
        { name: 'Features', href: '#features' },
        { name: 'Pricing', href: '#pricing' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <>
            <style>{`@import url('${fontLink}');`}</style>
            
            <header className="bg-slate-950/95 backdrop-blur-md sticky top-0 z-50 border-b border-white/5">
                <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-24">
                        
                        {/* Logo */}
                        <a href="#" className="flex items-center gap-4 group">
                            <IconRocket />
                            <div className="flex flex-col -space-y-1">
                                <span style={{ fontFamily: "'Outfit', sans-serif" }} className="font-black text-2xl md:text-3xl tracking-tighter text-white leading-none group-hover:text-emerald-400 transition-colors">
                                    SIMPLE
                                </span>
                                <span style={{ fontFamily: "'Inter', sans-serif" }} className="text-[11px] font-extrabold tracking-[0.25em] text-emerald-500 uppercase">
                                    Affordable Websites
                                </span>
                            </div>
                        </a>

                        {/* Desktop Nav */}
                        <div className="hidden md:flex items-center space-x-10">
                            <div className="flex items-center space-x-8">
                                {navLinks.map((item) => (
                                    <a key={item.name} href={item.href} className="text-slate-400 font-bold text-sm hover:text-white transition-all tracking-wide relative group/link">
                                        {item.name}
                                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-emerald-500 transition-all group-hover/link:w-full"></span>
                                    </a>
                                ))}
                            </div>
                            
                            <a href="https://calendly.com/jvbenitez404/30min" target="_blank" rel="noopener noreferrer" className="inline-flex items-center px-7 py-3 bg-emerald-500 text-slate-950 font-black text-xs uppercase tracking-widest rounded-xl hover:bg-white transition-all shadow-lg shadow-emerald-500/20">
                                Book a Call
                            </a>
                        </div>

                        {/* Mobile Menu Toggle Button */}
                        <div className="md:hidden">
                            <button 
                                onClick={() => setIsOpen(true)} 
                                className="text-white p-2"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="w-9 h-9" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </nav>

                {/* --- FULL SCREEN MOBILE MENU (WHITE BACKGROUND) --- */}
                <div 
                    className={`fixed inset-0 bg-white z-[9999] flex flex-col transition-transform duration-500 ease-in-out md:hidden ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
                    style={{ height: '100vh', width: '100vw' }}
                >
                    {/* Menu Header */}
                    <div className="flex justify-between items-center h-24 px-6 border-b border-slate-100">
                        <div className="flex items-center gap-4">
                            <IconRocket dark={true} />
                            <span style={{ fontFamily: "'Outfit', sans-serif" }} className="font-black text-2xl text-slate-900 tracking-tighter">
                                SIMPLE
                            </span>
                        </div>
                        <button 
                            onClick={() => setIsOpen(false)} 
                            className="text-slate-900 p-2 focus:outline-none"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    {/* Menu Links */}
                    <div className="flex-grow flex flex-col items-center justify-center space-y-10">
                        {navLinks.map((item) => (
                            <a 
                                key={item.name} 
                                href={item.href} 
                                onClick={() => setIsOpen(false)}
                                className="text-5xl font-black text-slate-900 hover:text-emerald-600 transition-all tracking-tighter"
                                style={{ fontFamily: "'Outfit', sans-serif" }}
                            >
                                {item.name.toUpperCase()}
                            </a>
                        ))}
                    </div>

                    {/* Menu Footer */}
                    <div className="p-8 pb-12">
                        <a 
                            href="https://calendly.com/jvbenitez404/30min" 
                            onClick={() => setIsOpen(false)}
                            className="block w-full text-center py-6 bg-emerald-500 text-slate-900 font-black text-xl uppercase tracking-widest rounded-[2rem] shadow-xl shadow-emerald-500/30"
                        >
                            Book a Call
                        </a>
                    </div>
                </div>
            </header>
        </>
    );
};

export default Navbar;