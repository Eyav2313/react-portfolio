import React, { useState, useEffect } from "react";
import { AArrowDown, ArrowDown, Github, Linkedin, Mail, Facebook, Youtube } from "lucide-react";
import { heroData } from '../data/hero';

const Hero = ({ hasAnimated }) => {
    const [currentTextIndex, setCurrentTextIndex] = useState(0);
    const [currentText, setCurrentText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);
    const [typingSpeed, setTypingSpeed] = useState(150);

    const { roles } = heroData;

    useEffect(() => {
        const currentRole = roles[currentTextIndex];

        if (!isDeleting) {
            // Typing effect
            if (currentText.length < currentRole.length) {
                const timeout = setTimeout(() => {
                    setCurrentText(currentRole.slice(0, currentText.length + 1));
                }, typingSpeed);
                return () => clearTimeout(timeout);
            } else {
                // Wait before starting to delete
                const timeout = setTimeout(() => {
                    setIsDeleting(true);
                    setTypingSpeed(100);
                }, 2000);
                return () => clearTimeout(timeout);
            }
        } else {
            // Deleting effect
            if (currentText.length > 0) {
                const timeout = setTimeout(() => {
                    setCurrentText(currentText.slice(0, currentText.length - 1));
                }, typingSpeed);
                return () => clearTimeout(timeout);
            } else {
                // Move to next word
                setIsDeleting(false);
                setCurrentTextIndex((prev) => (prev + 1) % roles.length);
                setTypingSpeed(150);
            }
        }
    }, [currentText, currentTextIndex, isDeleting, typingSpeed, roles]);

    const scrollToAbout = () => {
        document.getElementById('about').scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black pt-16">
            {/* Subtle background pattern */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute top-20 left-20 w-32 h-32 bg-white rounded-full"></div>
                <div className="absolute bottom-20 right-20 w-24 h-24 bg-gray-400 rounded-full"></div>
                <div className="absolute top-1/2 left-1/3 w-16 h-16 bg-gray-600 rounded-full"></div>
            </div>

            {/* Subtle grid pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:20px_20px]"></div>

            <div className="relative z-10 max-w-5xl mx-auto px-6 text-center h-full flex flex-col justify-center">
                <div className={`transition-all duration-1000 ${hasAnimated.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} id="hero">
                    {/* Greeting */}
                    <div className="mb-6">
                        <span className="inline-block text-sm text-gray-400 font-medium tracking-wide uppercase">
                            {heroData.greeting}
                        </span>
                    </div>

                    {/* Name */}
                    <h1 className="text-4xl md:text-6xl font-thin leading-none mb-6 text-white tracking-tight animate-liquid-float">
                        {heroData.name}
                    </h1>

                    {/* Typewriter Role */}
                    <div className="h-16 mb-8 flex items-center justify-center">
                        <h2 className="text-lg md:text-xl font-light text-gray-300">
                            I'm a{' '}
                            <span className="relative font-normal text-white">
                                {currentText}
                                <span className="animate-pulse text-blue-400">|</span>
                            </span>
                        </h2>
                    </div>

                    {/* Description */}
                    <p className="text-sm md:text-base text-gray-400 mb-8 max-w-3xl mx-auto leading-relaxed font-light">
                        {heroData.description}
                    </p>

                    {/* Professional Services */}
                    <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
                        <div className="text-center p-4 rounded-lg bg-white/5 border border-white/10">
                            <div className="text-2xl font-light text-blue-400 mb-2">Full-Stack</div>
                            <div className="text-xs text-gray-400 uppercase tracking-wide">Development</div>
                        </div>
                        <div className="text-center p-4 rounded-lg bg-white/5 border border-white/10">
                            <div className="text-2xl font-light text-purple-400 mb-2">AI-Powered</div>
                            <div className="text-xs text-gray-400 uppercase tracking-wide">Solutions</div>
                        </div>
                        <div className="text-center p-4 rounded-lg bg-white/5 border border-white/10">
                            <div className="text-2xl font-light text-green-400 mb-2">Modern</div>
                            <div className="text-xs text-gray-400 uppercase tracking-wide">Technologies</div>
                        </div>
                    </div>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
                        {heroData.ctaButtons.map((button, index) => (
                            <a key={index} href={button.href} className={`group px-8 py-3 rounded-full transition-all duration-300 font-medium text-sm border border-white/20 hover:border-white/40 ${button.variant === 'primary' ? 'bg-white text-black hover:bg-gray-200' : button.variant === 'secondary' ? 'bg-white/10 text-white hover:bg-white/20' : 'bg-transparent text-white hover:bg-white/10'}`}>
                                {button.text}
                            </a>
                        ))}
                    </div>

                    {/* Social Links */}
                    <div className="flex justify-center space-x-8 mb-16">
                        {heroData.socialLinks.slice(0, 3).map((social, index) => {
                            const IconComponent = social.icon === 'Github' ? Github : social.icon === 'Linkedin' ? Linkedin : social.icon === 'Facebook' ? Facebook : social.icon === 'Youtube' ? Youtube : Mail;
                            return (
                                <a key={index} href={social.url} className="group p-4 rounded-full border border-white/20 hover:border-white/40 transition-all duration-300 transform hover:scale-105">
                                    <IconComponent className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                                </a>
                            );
                        })}
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-8 max-w-lg mx-auto">
                        {heroData.stats.slice(0, 3).map((stat, index) => (
                            <div key={index} className="text-center">
                                <div className="text-3xl font-light text-white mb-2">{stat.number}</div>
                                <div className="text-xs text-gray-400 uppercase tracking-wide">{stat.label}</div>
                            </div>
                        ))}
                    </div>

                    {/* Scroll Indicator */}
                    <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
                        <button onClick={scrollToAbout} className="group flex flex-col items-center text-gray-400 hover:text-white transition-colors cursor-pointer">
                            <span className="text-xs mb-2 uppercase tracking-wider">Scroll</span>
                            <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center">
                                <div className="w-1 h-3 bg-white/40 rounded-full mt-2 group-hover:bg-white transition-colors"></div>
                            </div>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;