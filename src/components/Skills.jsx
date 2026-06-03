import React from "react";
import { skills } from '../data/skills';

const Skills = ({ hasAnimated }) => {
    return (
        <section id="skills" className="py-24 px-6 bg-black">
            <div className="max-w-6xl mx-auto">
                <div className={`transition-all duration-1000 delay-400 ${hasAnimated.skills ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-thin mb-6 text-white">Technical Expertise</h2>
                        <div className="w-16 h-px bg-white/20 mx-auto mb-6"></div>
                        <p className="text-sm md:text-base text-gray-400 max-w-2xl mx-auto font-light leading-relaxed">
                            Proficient in modern development technologies with a focus on creating scalable, maintainable, and performant applications.
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {skills.map((skillGroup, index) => (
                            <div key={index} className="bg-white/5 p-8 rounded-2xl border border-white/10 hover:border-white/20 transition-all duration-300 hover-liquid">
                                <h3 className="text-lg font-medium mb-6 text-white text-center">
                                    {skillGroup.category}
                                </h3>
                                <div className="flex flex-wrap gap-2 justify-center">
                                    {skillGroup.items.map((skill, skillIndex) => (
                                        <span key={skillIndex} className="px-3 py-1 bg-white/10 text-gray-300 text-sm font-light rounded-full border border-white/20 hover:border-white/30 transition-colors">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Skills;