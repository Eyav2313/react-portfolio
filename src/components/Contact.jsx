import React from "react";
import { Mail, Github, Linkedin, Youtube, Clock, CheckCircle, Globe, Facebook } from "lucide-react";
import { contactLinks, contactInfo } from '../data/contact';

const Contact = ({ hasAnimated }) => {
    const getIcon = (iconName) => {
        switch (iconName) {
            case 'Mail': return <Mail className="w-5 h-5" />;
            case 'Github': return <Github className="w-5 h-5" />;
            case 'Linkedin': return <Linkedin className="w-5 h-5" />;
            case 'Facebook': return <Facebook className="w-5 h-5" />;
            case 'Youtube': return <Youtube className="w-5 h-5" />;
            default: return <Mail className="w-5 h-5" />;
        }
    };

    return (
        <section id="contact" className="py-24 px-6 bg-black">
            <div className="max-w-6xl mx-auto">
                <div className={`transition-all duration-1000 delay-500 ${hasAnimated.contact ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-thin mb-6 text-white">{contactInfo.title}</h2>
                        <div className="w-24 h-px bg-white/20 mx-auto mb-8"></div>
                        <p className="text-sm md:text-base text-gray-300 mb-6 max-w-3xl mx-auto font-light leading-relaxed">
                            {contactInfo.subtitle}
                        </p>
                        <p className="text-xs text-gray-400 mb-12 max-w-4xl mx-auto font-light leading-relaxed">
                            {contactInfo.description}
                        </p>
                    </div>

                    {/* Availability Status */}
                    <div className="grid md:grid-cols-3 gap-6 mb-16 max-w-4xl mx-auto">
                        <div className="bg-white/5 backdrop-blur-md p-6 rounded-xl border border-white/10 text-center hover:border-white/20 transition-all duration-300">
                            <CheckCircle className="w-8 h-8 text-green-400 mx-auto mb-4" />
                            <h3 className="font-medium text-white mb-2">Status</h3>
                            <p className="text-sm text-gray-300">{contactInfo.availability.status}</p>
                        </div>
                        <div className="bg-white/5 backdrop-blur-md p-6 rounded-xl border border-white/10 text-center hover:border-white/20 transition-all duration-300">
                            <Clock className="w-8 h-8 text-blue-400 mx-auto mb-4" />
                            <h3 className="font-medium text-white mb-2">Response Time</h3>
                            <p className="text-sm text-gray-300">{contactInfo.availability.response}</p>
                        </div>
                        <div className="bg-white/5 backdrop-blur-md p-6 rounded-xl border border-white/10 text-center hover:border-white/20 transition-all duration-300">
                            <Globe className="w-8 h-8 text-purple-400 mx-auto mb-4" />
                            <h3 className="font-medium text-white mb-2">Timezone</h3>
                            <p className="text-sm text-gray-300">{contactInfo.availability.timezone}</p>
                        </div>
                    </div>

                    {/* Services */}
                    <div className="mb-16">
                        <h3 className="text-xl font-light text-white text-center mb-8">What I Can Help You With</h3>
                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
                            {contactInfo.services.map((service, index) => (
                                <div key={index} className="bg-white/5 backdrop-blur-md p-4 rounded-lg border border-white/10 text-center hover:border-white/20 transition-all duration-300">
                                    <p className="text-xs text-gray-300 font-light">{service}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Contact Links */}
                    <div className="text-center">
                        <h3 className="text-xl font-light text-white mb-8">Get In Touch</h3>
                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
                            {contactLinks.map((link, index) => (
                                <a
                                    key={index}
                                    href={link.href}
                                    className={`group flex flex-col items-center p-6 bg-white/5 backdrop-blur-md rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300 hover:shadow-lg hover:shadow-white/5 hover:scale-105`}
                                >
                                    <div className="mb-4 text-gray-400 group-hover:text-white transition-colors">
                                        {getIcon(link.icon)}
                                    </div>
                                    <h4 className="font-medium text-white mb-2">{link.label}</h4>
                                    <p className="text-xs text-gray-300 text-center font-light">{link.description}</p>
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;