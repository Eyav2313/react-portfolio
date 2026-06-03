import React from "react";
import { Github, ExternalLink } from 'lucide-react';

const ProjectCard = ({ project }) => {
    return (
        <div className="group bg-black/20 backdrop-blur-md border border-white/10 rounded-xl overflow-hidden hover:shadow-2xl hover:shadow-white/5 transition-all duration-500 hover:-translate-y-1">
            <div className="h-48 bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center overflow-hidden">
                {project.image ? (
                    <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                ) : (
                    <div className="text-4xl font-thin text-white/60">{project.title.charAt(0)}</div>
                )}
            </div>
            <div className="p-8">
                <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg font-medium text-white group-hover:text-white/90 transition-colors">
                        {project.title}
                    </h3>
                    {project.title === 'DevOSx' && (
                        <span className="px-3 py-1 text-xs font-medium text-gray-300 border border-gray-600 rounded-full">
                            Launch: Post SSC 2027
                        </span>
                    )}
                </div>
                <p className="text-gray-300 mb-6 text-sm leading-relaxed">
                    {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech, techIndex) => (
                        <span key={techIndex} className="px-3 py-1 bg-white/10 backdrop-blur-sm text-white/80 rounded-full text-xs font-medium border border-white/20">
                            {tech}
                        </span>
                    ))}
                </div>
                <div className="flex space-x-6">
                    <a href={project.github} className="flex items-center text-gray-400 hover:text-white transition-colors text-sm font-medium">
                        <Github className="w-4 h-4 mr-2" />
                        Code
                    </a>
                    <a href={project.demo} className="flex items-center text-gray-400 hover:text-white transition-colors text-sm font-medium">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Demo
                    </a>
                </div>
            </div>
        </div>
    )
}

export default ProjectCard;