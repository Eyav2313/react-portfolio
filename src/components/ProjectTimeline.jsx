import React from 'react';
import { Github, ExternalLink, Calendar } from 'lucide-react';
import { projects } from '../data/projects';

const ProjectTimeline = ({ hasAnimated }) => {
  // Use first 6 projects for timeline demo, add estimated dates
  const timelineProjects = projects.slice(0, 6).map((project, index) => ({
    ...project,
    date: ['2023-01', '2023-06', '2023-10', '2024-02', '2024-05', '2024-09'][index],
    isEven: index % 2 === 0,
  }));

  return (
    <section id="timeline" className="py-24 px-6 bg-black overflow-hidden font-sans">
      <div className="max-w-6xl mx-auto">
        <div className={`transition-all duration-1000 ${hasAnimated?.timeline ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>

          {/* Header */}
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-light tracking-tight text-white mb-6">Project Timeline</h2>
            <div className="w-16 h-px bg-white/10 mx-auto mb-6"></div>
            <p className="text-base md:text-lg text-gray-400 max-w-xl mx-auto font-light leading-relaxed">
              Journey through my most significant projects, showcasing evolution in technology and problem-solving approach.
            </p>
          </div>

          {/* Vertical Timeline Container - Glassmorphic Line */}
          <div className="relative max-w-4xl mx-auto">
            {/* Central Glassmorphic Line */}
            <div className="absolute left-1/2 top-0 w-px h-full bg-gradient-to-b from-white/20 via-white/10 to-transparent transform -translate-x-1/2 z-0" />

            <div className="space-y-12">
              {timelineProjects.map((project, index) => (
                <div
                  key={index}
                  className={`relative flex flex-col ${
                    project.isEven ? 'md:flex-row-reverse md:items-end' : 'md:flex-row md:items-start'
                  } gap-6 z-10`}
                >
                  {/* Timeline Dot */}
                  <div className="w-5 h-5 bg-white/20 rounded-full border-2 border-white/30 shadow-lg flex-shrink-0 mx-4 md:mx-0 transform translate-y-0 md:translate-x-[-50%] absolute left-1/2 top-4 md:top-auto -translate-x-1/2 md:translate-x-0 z-20" />

                  {/* Date Badge - Matches AskAI text-[10px] */}
                  <div className="flex-shrink-0 order-2 md:order-1">
                    <div className="bg-white/5 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/10 text-[10px] font-medium uppercase tracking-widest text-gray-500 min-w-[80px] text-center shadow-sm">
                      <Calendar className="w-2.5 h-2.5 inline ml-1 mb-[-1px]" />
                      {project.date}
                    </div>
                  </div>

                  {/* Project Card - Matches AskAI/ProjectCard glassmorphism */}
                  <div className={`group bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 md:p-8 shadow-xl hover:shadow-2xl hover:shadow-white/10 transition-all duration-500 hover:-translate-y-2 hover:bg-white/10 max-w-sm ${
                    project.isEven ? 'ml-auto' : ''
                  } order-1 md:order-none`}>

                    {/* Title */}
                    <h3 className="text-xl md:text-2xl font-medium text-white group-hover:text-white/90 mb-3 pr-8">
                      {project.title}
                    </h3>

                    {/* Description */}
                    <p className="text-gray-300 text-sm leading-relaxed mb-5">
                      {project.description}
                    </p>

                    {/* Tech Stack - Compact */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.tech.slice(0, 3).map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-2.5 py-1 bg-white/5 backdrop-blur-sm text-white/80 text-xs font-medium rounded-full border border-white/20 group-hover:border-white/30 transition-all"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Links */}
                    <div className="flex space-x-4">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center text-gray-400 hover:text-white transition-all duration-300 group-hover:translate-y-[-1px] text-sm font-medium"
                        aria-label={`View ${project.title} source code`}
                      >
                        <Github className="w-3.5 h-3.5 mr-1.5" />
                        Code
                      </a>
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center text-gray-400 hover:text-white transition-all duration-300 group-hover:translate-y-[-1px] text-sm font-medium"
                        aria-label={`View ${project.title} demo`}
                      >
                        <ExternalLink className="w-3.5 h-3.5 mr-1.5" />
                        Live
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-24">
            <p className="text-sm text-gray-400 mb-8 font-light max-w-md mx-auto">
              This timeline showcases key milestones. More innovative projects are actively in development.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center px-8 py-3.5 bg-white text-black rounded-full hover:bg-gray-100 transition-all duration-300 font-medium text-sm shadow-lg hover:shadow-xl hover:-translate-y-0.5"
            >
              View Complete Portfolio
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectTimeline;
