import React from "react";
import { projects } from '../data/projects';
import ProjectCard from "./ProjectCard";
import ComingSoonCard from "./ComingSoonCard";

const Projects = ({ hasAnimated }) => {
    return (
        <section id="projects" className="py-24 px-6 bg-black">
            <div className="max-w-6xl mx-auto">
                <div className={`transition-all duration-1000 delay-300 ${hasAnimated.projects ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-thin mb-6 text-white">Featured Projects</h2>
                        <div className="w-16 h-px bg-white/20 mx-auto mb-6"></div>
                        <p className="text-sm md:text-base text-gray-400 max-w-2xl mx-auto font-light leading-relaxed">
                            A showcase of innovative solutions built with modern technologies, focusing on performance, user experience, and scalable architecture.
                        </p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <ComingSoonCard />
                        {projects.map((project, index) => (
                            <ProjectCard key={index} project={project} />
                        ))}
                    </div>
                    <div className="text-center mt-16">
                        <p className="text-sm text-gray-400 mb-6 font-light">
                            These are just a few highlights from my portfolio. Each project represents a unique challenge
                            and showcases different aspects of modern web development.
                        </p>
                        <a href="#contact" className="inline-flex items-center px-8 py-3 bg-white text-black rounded-full hover:bg-gray-200 transition-all duration-300 font-medium text-sm">
                            Let's Build Something Together
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Projects;