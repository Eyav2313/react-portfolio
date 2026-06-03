import React from "react";
import { Clock, Sparkles } from 'lucide-react';

const ComingSoonCard = () => {
    return (
        <div className="group bg-black/20 backdrop-blur-md border-2 border-dashed border-gray-600 rounded-xl overflow-hidden hover:shadow-2xl hover:shadow-white/5 transition-all duration-500 hover:-translate-y-1">
            <div className="h-48 bg-gradient-to-br from-gray-900 to-black flex items-center justify-center overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-purple-900/20"></div>
                <div className="relative z-10 flex flex-col items-center justify-center space-y-4">
                    <Sparkles className="w-12 h-12 text-gray-400 animate-pulse" />
                    <div className="text-2xl font-thin text-white/60">Coming Soon</div>
                </div>
            </div>
            <div className="p-8">
                <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg font-medium text-white group-hover:text-white/90 transition-colors">
                        Next Big Thing
                    </h3>
                    <span className="px-3 py-1 text-xs font-medium text-blue-300 border border-blue-500/50 rounded-full bg-blue-500/10 animate-pulse">
                        <Clock className="w-3 h-3 inline mr-1" />
                        Researching
                    </span>
                </div>
                <p className="text-gray-300 mb-6 text-sm leading-relaxed">
                    Something revolutionary is in the works. Stay tuned for groundbreaking innovations that will redefine the industry.
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                    <span className="px-3 py-1 bg-white/5 backdrop-blur-sm text-white/60 rounded-full text-xs font-medium border border-white/10">
                        Innovation
                    </span>
                    <span className="px-3 py-1 bg-white/5 backdrop-blur-sm text-white/60 rounded-full text-xs font-medium border border-white/10">
                        Research
                    </span>
                    <span className="px-3 py-1 bg-white/5 backdrop-blur-sm text-white/60 rounded-full text-xs font-medium border border-white/10">
                        Future
                    </span>
                </div>
                <div className="flex items-center justify-center">
                    <div className="flex items-center text-gray-400 text-sm font-medium">
                        <Clock className="w-4 h-4 mr-2" />
                        In Development
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ComingSoonCard;