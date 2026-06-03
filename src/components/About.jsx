import React from "react";
import { Github, Linkedin, Mail, Code, Palette, Smartphone, ExternalLink, Award, Users, Zap } from 'lucide-react';

const About = ({ hasAnimated }) => {
    const features = [
        {
            icon: <Code className="w-8 h-8 mb-4 text-blue-500" />,
            title: "Clean Code",
            description: "Writing maintainable, scalable code following best practices"
        },
        {
            icon: <Palette className="w-8 h-8 mb-4 text-purple-500" />,
            title: "UI/UX Design",
            description: "Creating intuitive interfaces with attention to detail"
        },
        {
            icon: <Smartphone className="w-8 h-8 mb-4 text-green-500" />,
            title: "Responsive",
            description: "Mobile-first approach ensuring great experience on all devices"
        },
        {
            icon: <ExternalLink className="w-8 h-8 mb-4 text-orange-500" />,
            title: "Performance",
            description: "Optimizing for fast load times and smooth interactions"
        }
    ];

    const achievements = [
        {
            icon: <Award className="w-6 h-6 text-yellow-500" />,
            title: "50+ Projects Completed",
            description: "Successfully delivered projects for clients worldwide"
        },
        {
            icon: <Users className="w-6 h-6 text-blue-500" />,
            title: "100% Client Satisfaction",
            description: "Building lasting relationships through quality work"
        },
        {
            icon: <Zap className="w-6 h-6 text-green-500" />,
            title: "24/7 Support",
            description: "Always available to help with your projects"
        }
    ];

    return (
        <section id="about" className="py-24 px-6 bg-black">
            <div className="max-w-7xl mx-auto">
                <div className={`transition-all duration-1000 delay-200 ${hasAnimated.about ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                    <div className="text-center mb-20">
                        <h2 className="text-3xl md:text-4xl font-thin mb-6 text-white">About Me</h2>
                        <div className="w-24 h-px bg-gray-600 mx-auto"></div>
                    </div>

                    {/* Developer Photo and Intro */}
                    <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
                        <div className="relative">
                            <div className="relative w-80 h-80 mx-auto">
                                <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-600 rounded-full opacity-10 animate-liquid-float"></div>
                                <div className="relative w-full h-full bg-gray-800 rounded-full flex items-center justify-center overflow-hidden glass-effect">
                                    <img src="/src/assets/img/logo.jpg" alt="Developer Logo" className="w-full h-full object-cover rounded-full" />
                                </div>
                            </div>
                            <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-white/10 rounded-full shadow-lg flex items-center justify-center glass-effect hover-liquid">
                                <Code className="w-10 h-10 text-gray-300" />
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div>
                                <h3 className="text-2xl font-light text-white mb-4">Hi, I'm MechanicZ</h3>
                                <p className="text-sm text-gray-300 leading-relaxed font-light mb-4">
                                    I specialize in full-stack development, crafting modern web applications with React, Node.js, and AI-driven workflows.
                                    Every project is built with speed, accessibility, and clean structure in mind.
                                </p>
                                <div className="grid grid-cols-2 gap-4 text-sm">
                                    <div className="bg-white/5 p-3 rounded-lg border border-white/10">
                                        <div className="text-blue-400 font-medium">5+ Years</div>
                                        <div className="text-gray-400">Experience</div>
                                    </div>
                                    <div className="bg-white/5 p-3 rounded-lg border border-white/10">
                                        <div className="text-purple-400 font-medium">50+ Projects</div>
                                        <div className="text-gray-400">Completed</div>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 gap-4">
                                {achievements.map((achievement, index) => (
                                    <div key={index} className="flex items-center space-x-4 p-4 bg-white/5 rounded-lg shadow-sm border border-white/10">
                                        <div className="flex-shrink-0">
                                            {achievement.icon}
                                        </div>
                                        <div>
                                            <h4 className="font-medium text-white">{achievement.title}</h4>
                                            <p className="text-xs text-gray-400">{achievement.description}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Detailed Story */}
                    <div className="max-w-4xl mx-auto mb-20">
                        <div className="grid md:grid-cols-2 gap-12">
                            <div className="space-y-6">
                                <h3 className="text-2xl font-light text-white">My Journey</h3>
                                <p className="text-sm text-gray-300 leading-relaxed font-light">
                                    My journey began with curiosity about how websites work, evolving into a passion for crafting
                                    pixel-perfect interfaces that users love to interact with. I believe in writing clean, maintainable code
                                    and staying up-to-date with the latest industry trends and best practices.
                                </p>
                                <div className="space-y-3">
                                    <div className="flex items-center space-x-3">
                                        <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                                        <span className="text-sm text-gray-300">Started with HTML/CSS fundamentals</span>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                        <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                                        <span className="text-sm text-gray-300">Mastered React and modern JavaScript</span>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                        <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                                        <span className="text-sm text-gray-300">Built scalable backend systems</span>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                        <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
                                        <span className="text-sm text-gray-300">Integrated AI and automation</span>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-6">
                                <h3 className="text-2xl font-light text-white">Expertise Areas</h3>
                                <p className="text-sm text-gray-300 leading-relaxed font-light">
                                    I specialize in full-stack development, crafting modern web apps with React, Node.js, database systems, and AI-driven workflows.
                                    Every project is built with speed, accessibility, and clean structure in mind.
                                </p>
                                <div className="grid grid-cols-1 gap-3">
                                    <div className="bg-white/5 p-4 rounded-lg border border-white/10">
                                        <h4 className="text-white font-medium mb-2">Frontend Development</h4>
                                        <p className="text-xs text-gray-400">React, TypeScript, Next.js, Tailwind CSS, responsive design</p>
                                    </div>
                                    <div className="bg-white/5 p-4 rounded-lg border border-white/10">
                                        <h4 className="text-white font-medium mb-2">Backend Development</h4>
                                        <p className="text-xs text-gray-400">Node.js, Python, REST APIs, GraphQL, database design</p>
                                    </div>
                                    <div className="bg-white/5 p-4 rounded-lg border border-white/10">
                                        <h4 className="text-white font-medium mb-2">AI Integration</h4>
                                        <p className="text-xs text-gray-400">Machine learning, automation, intelligent systems</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Skills Grid */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {features.map((feature, index) => (
                            <div key={index} className="bg-white/5 p-8 rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300 hover:shadow-lg hover-liquid">
                                <div className="text-center">
                                    {feature.icon}
                                    <h3 className="font-medium mb-3 text-white text-lg">{feature.title}</h3>
                                    <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Social Links */}
                    <div className="text-center mt-16">
                        <p className="text-lg text-gray-400 mb-8 font-light">Let's connect and build something amazing together</p>
                        <div className="flex justify-center space-x-8">
                            <Github className="w-8 h-8 text-gray-400 hover:text-white cursor-pointer transition-all duration-300 hover:scale-110" />
                            <Linkedin className="w-8 h-8 text-gray-400 hover:text-white cursor-pointer transition-all duration-300 hover:scale-110" />
                            <Mail className="w-8 h-8 text-gray-400 hover:text-white cursor-pointer transition-all duration-300 hover:scale-110" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;