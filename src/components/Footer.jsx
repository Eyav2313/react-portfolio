import React from "react";

const Footer = () => {
    return (
        <footer className="py-16 px-6 bg-black border-t border-white/10">
            <div className="max-w-7xl mx-auto">
                <div className="grid gap-10 lg:grid-cols-[1.5fr_1fr_1fr] mb-12">
                    <div className="rounded-[32px] border border-white/10 bg-white/5 p-8 glass-effect">
                        <p className="text-xs uppercase tracking-[0.35em] text-gray-400 mb-4">MechanicZ</p>
                        <h3 className="text-3xl font-thin text-white mb-4">Premium digital design with AI-powered insight.</h3>
                        <p className="text-sm text-gray-300 leading-relaxed mb-6">
                            Crafted for modern brands and technology leaders, combining clean interface design, reliable engineering, and thoughtful product guidance.
                        </p>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                                <p className="text-white font-medium mb-1">Response Time</p>
                                <p className="text-gray-400">Within 24 hours</p>
                            </div>
                            <div>
                                <p className="text-white font-medium mb-1">Availability</p>
                                <p className="text-gray-400">Mon-Fri, 9AM-6PM EST</p>
                            </div>
                        </div>
                    </div>
                    <div>
                        <p className="text-xs uppercase tracking-[0.35em] text-gray-400 mb-4">Explore</p>
                        <ul className="space-y-3 text-sm text-gray-300">
                            <li><a href="#about" className="footer-link hover:text-white transition-colors duration-200">About</a></li>
                            <li><a href="#projects" className="footer-link hover:text-white transition-colors duration-200">Projects</a></li>
                            <li><a href="#ask-ai" className="footer-link hover:text-white transition-colors duration-200">Ask AI</a></li>
                            <li><a href="#skills" className="footer-link hover:text-white transition-colors duration-200">Skills</a></li>
                            <li><a href="#community" className="footer-link hover:text-white transition-colors duration-200">Community</a></li>
                            <li><a href="#contact" className="footer-link hover:text-white transition-colors duration-200">Contact</a></li>
                            <li><a href="#feedback" className="footer-link hover:text-white transition-colors duration-200">Feedback</a></li>
                        </ul>
                    </div>
                    <div>
                        <p className="text-xs uppercase tracking-[0.35em] text-gray-400 mb-4">Contact</p>
                        <p className="text-sm text-gray-300 mb-2">contact@mechanicz.dev</p>
                        <p className="text-sm text-gray-300 mb-4">+1 (555) 0100 123</p>
                        <div className="space-y-2 text-sm text-gray-300">
                            <p className="text-white font-medium mb-2">Office Hours</p>
                            <p>Monday - Friday: 9:00 AM - 6:00 PM EST</p>
                            <p>Saturday: 10:00 AM - 2:00 PM EST</p>
                            <p>Sunday: Closed</p>
                        </div>
                    </div>
                    <div>
                        <p className="text-xs uppercase tracking-[0.35em] text-gray-400 mb-4">Services</p>
                        <div className="space-y-3 text-sm text-gray-300">
                            <p className="font-medium text-white">Development Services</p>
                            <p>Full-Stack Web Development</p>
                            <p>AI Integration & Automation</p>
                            <p>E-commerce Solutions</p>
                            <p>Mobile App Development</p>
                            <p>API Development</p>
                            <p>Database Architecture</p>
                        </div>
                    </div>
                </div>
                <div className="border-t border-white/10 pt-8 text-sm text-gray-400 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <p>© 2026 MechanicZ. Designed with attention to detail and responsive interaction.</p>
                    <div className="flex flex-wrap items-center gap-6 text-gray-400">
                        <span className="hover:text-white transition-colors cursor-pointer">Privacy Policy</span>
                        <span className="hover:text-white transition-colors cursor-pointer">Terms of Service</span>
                        <span className="hover:text-white transition-colors cursor-pointer">Cookie Policy</span>
                        <span className="hover:text-white transition-colors cursor-pointer">Accessibility</span>
                        <span className="hover:text-white transition-colors cursor-pointer">Sitemap</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;