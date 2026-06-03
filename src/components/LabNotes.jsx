import React from 'react';
import { Cpu, Terminal, Activity, Clock, Circle } from 'lucide-react';

const LabNotes = ({ hasAnimated }) => {
  const notes = [
    {
      id: 1,
      timestamp: 'v1.2.3',
      icon: Cpu,
      title: 'Optimizing DevOSx Kernel',
      description: 'Implemented advanced memory management with zero-copy I/O patterns. Reduced boot time by 47% through lazy module loading and predictive caching algorithms. Current focus: real-time scheduling improvements.',
      badges: ['Rust', 'Linux', 'Kernel'],
      isLive: true
    },
    {
      id: 2,
      timestamp: '13-APR-2026',
      icon: Terminal,
      title: 'Micro-typography System v2',
      description: 'Refactored font rendering pipeline to support sub-pixel positioning and variable font axes. Achieved perfect kerning across 12pt-10px ranges matching Apple SF Pro metrics.',
      badges: ['CSS', 'Tailwind', 'Typography'],
      isLive: false
    },
    {
      id: 3,
      timestamp: 'v0.9.8',
      icon: Activity,
      title: 'Liquid Glass Shader Pipeline',
      description: 'Developed WebGL2 fragment shaders for backdrop-blur with 30px radius. Optimized for 120fps on mid-range GPUs using compute shaders and temporal anti-aliasing.',
      badges: ['WebGL', 'Shaders', 'Three.js'],
      isLive: false
    },
    {
      id: 4,
      timestamp: '10-APR-2026',
      icon: Cpu,
      title: 'React Compiler Integration',
      description: 'Migrated to React Compiler RC with full static analysis. Achieved 62% bundle reduction and eliminated 98% of closure allocations through escape analysis.',
      badges: ['React 19', 'Vite', 'SWC'],
      isLive: false
    },
    {
      id: 5,
      timestamp: 'v1.0.1',
      icon: Terminal,
      title: 'VSCode Extension v2',
      description: 'Built AI-powered code agent with diff-based editing and MCP protocol support. Features parallel tool execution and live terminal integration.',
      badges: ['TypeScript', 'VSCode API', 'WebSocket'],
      isLive: false
    }
  ];

  return (
    <section id="labnotes" className="relative py-24 px-6 bg-black overflow-hidden font-sans">
      {/* Subtle background glows */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-emerald-500/20 rounded-full blur-[80px] pointer-events-none"></div>
        <div className="absolute bottom-1/3 right-1/4 w-72 h-72 bg-blue-500/20 rounded-full blur-[80px] pointer-events-none"></div>
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <div className={`transition-all duration-1000 ${hasAnimated?.labnotes ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>

          {/* Header */}
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-light tracking-tight text-white mb-6">Lab Notes</h2>
            <div className="w-16 h-px bg-white/10 mx-auto mb-8"></div>
            <p className="text-lg text-gray-400 max-w-lg mx-auto font-light leading-relaxed">
              Daily technical updates from the development laboratory.
            </p>
          </div>

          {/* Vertical Feed */}
          <div className="space-y-6">
            {notes.map((note) => {
              const IconComponent = note.icon;
              return (
                <article
                  key={note.id}
                  className="group bg-white/[0.03] backdrop-blur-[30px] border border-white/10 rounded-2xl p-6 hover:border-white/20 hover:shadow-2xl hover:shadow-white/10 transition-all duration-300 relative overflow-hidden"
                >
                  {/* Live Indicator */}
                  {note.isLive && (
                    <div className="absolute -top-2 -right-2 z-10">
                      <div className="relative">
                        <div className="w-3 h-3 bg-green-400 rounded-full shadow-lg shadow-green-400/50 animate-ping"></div>
                        <Circle className="w-3 h-3 text-green-400 absolute inset-0" fill="currentColor" />
                      </div>
                    </div>
                  )}

                  {/* Header Row */}
                  <div className="flex items-center space-x-3 mb-4 pt-1">
                    <IconComponent className="w-4 h-4 text-gray-400 group-hover:text-white transition-colors" />
                    <span className="text-[11px] text-gray-400 font-mono font-light">{note.timestamp}</span>
                    <span className="text-[10px] font-medium uppercase tracking-widest text-gray-500 ml-auto">Update</span>
                  </div>

                  {/* Content */}
                  <h3 className="text-lg font-medium text-white mb-3 leading-tight group-hover:text-white transition-colors">{note.title}</h3>
                  <p className="text-[13px] text-gray-300 leading-relaxed mb-6">{note.description}</p>

                  {/* Tech Badges */}
                  <div className="flex flex-wrap gap-2">
                    {note.badges.map((badge, badgeIndex) => (
                      <span
                        key={badgeIndex}
                        className="px-2.5 py-1 bg-white/5 backdrop-blur-sm text-xs text-white/80 rounded-full border border-white/10 group-hover:bg-white/10 transition-all"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default LabNotes;
