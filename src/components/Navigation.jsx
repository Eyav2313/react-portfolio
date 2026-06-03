import React, { useState } from "react";
import { Menu, X, Home, User, Briefcase, Bot, Code, Mail, Users, MessageSquare } from "lucide-react";
import { heroData } from '../data/hero';

const Navigation = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    const closeMobileMenu = () => {
        setIsMobileMenuOpen(false);
    };

    const scrollToSection = (href) => {
        const element = document.querySelector(href);
        if (element) {
            const navHeight = 40; // Approximate nav height for correct offset
            const elementPosition = element.offsetTop - navHeight;
            window.scrollTo({
                top: elementPosition,
                behavior: 'smooth'
            });
        }
        closeMobileMenu(); // Close mobile menu after clicking
    };

    const navItems = [
        { href: '#about', label: 'About', icon: <User className="w-3.5 h-3.5" /> },
        { href: '#projects', label: 'Projects', icon: <Briefcase className="w-3.5 h-3.5" /> },
        { href: '#ask-ai', label: 'Ask AI', icon: <Bot className="w-3.5 h-3.5" /> }, // Updated icon and label logic here
        { href: '#skills', label: 'Skills', icon: <Code className="w-3.5 h-3.5" /> },
        { href: '#community', label: 'Community', icon: <Users className="w-3.5 h-3.5" /> },
        { href: '#contact', label: 'Contact', icon: <Mail className="w-3.5 h-3.5" /> },
        { href: '#feedback', label: 'Feedback', icon: <MessageSquare className="w-3.5 h-3.5" /> },
    ];

    return (
        <nav className="fixed top-0 w-full z-50 transition-all duration-300 bg-black/75 backdrop-blur-2xl border-b border-white/10 py-2">
            <div className="max-w-7xl mx-auto px-6 py-2">
                <div className="relative flex items-center h-2">
                    {/* Brand Name / Logo */}
                    <div className={`text-sm font-normal transition-colors cursor-pointer hover:opacity-80 text-white`} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                        {heroData.name}
                    </div>

                    { /* Desktop Menu - Centered with fixed spacing */ }
                    <div className="hidden md:flex absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 items-center space-x-10">
                        {navItems.map((item) => (
                            <a key={item.href} href={item.href} className={`flex items-center space-x-2 transition-all duration-300 text-[12px] font-normal tracking-wide text-gray-300 hover:text-white group h-6`} onClick={(e) => {
                                e.preventDefault();
                                scrollToSection(item.href);
                            }}>
                                <span className="group-hover:scale-110 transition-transform">
                                    {item.icon}
                                </span>
                                {/* Ensure text stays on a single line */}
                                <span className="whitespace-nowrap">{item.label}</span>
                            </a>
                        ))}
                    </div>

                    { /* Mobile Menu Button */ }
                    <button onClick={toggleMobileMenu} className={`md:hidden ml-auto p-2 transition-colors cursor-pointer text-gray-300 hover:text-white`}>
                        {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
                    </button>
                </div>

                { /* Mobile Menu */}
                <div className={`md:hidden transition-all duration-300 ease-in-out ${isMobileMenuOpen ? 'max-h-64 opacity-100 mt-3' : 'max-h-0 opacity-0 overflow-hidden'}`}>
                    <div className="space-y-1">
                        {navItems.map((item) => (
                            <a key={item.href} href={item.href} onClick={(e) => {
                                e.preventDefault();
                                scrollToSection(item.href);
                            }} className="flex items-center space-x-3 text-gray-300 hover:text-white transition-all duration-300 py-2.5 text-sm font-normal hover:bg-white/5 rounded-lg px-3">
                                {item.icon}
                                <span>{item.label}</span>
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navigation;
