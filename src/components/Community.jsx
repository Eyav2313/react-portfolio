import React from "react";
import { Facebook, Users } from "lucide-react";

const Community = () => {
    return (
        <section id="community" className="py-24 px-6 bg-black">
            <div className="max-w-6xl mx-auto">
                <div className="transition-all duration-1000 delay-600 opacity-100 translate-y-0">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-thin mb-6 text-white">Join the Community</h2>
                        <div className="w-16 h-px bg-white/20 mx-auto mb-6"></div>
                        <p className="text-sm md:text-base text-gray-400 max-w-2xl mx-auto font-light leading-relaxed">
                            Connect with fellow developers, share ideas, and stay updated with the latest in technology and development.
                        </p>
                    </div>

                    <div className="flex flex-col lg:flex-row gap-8 items-center justify-center max-w-4xl mx-auto">
                        {/* Facebook Community Card */}
                        <div className="flex-1 max-w-md">
                            <div className="bg-white/5 backdrop-blur-md p-8 rounded-2xl border border-white/10 hover:border-white/20 transition-all duration-300 group">
                                <div className="text-center">
                                    <div className="w-16 h-16 bg-blue-600/20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-600/30 transition-colors">
                                        <Facebook className="w-8 h-8 text-blue-400" />
                                    </div>
                                    <h3 className="text-xl font-medium text-white mb-4">Follow the Journey on Facebook</h3>
                                    <p className="text-sm text-gray-400 mb-6 leading-relaxed">
                                        Join our growing community of developers, entrepreneurs, and tech enthusiasts. Get exclusive updates, behind-the-scenes content, and connect with like-minded professionals.
                                    </p>
                                    <a
                                        href="https://facebook.com/mechanicz"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium text-sm transition-all duration-300 hover:shadow-lg hover:scale-105"
                                    >
                                        <Facebook className="w-4 h-4 mr-2" />
                                        Join MechanicZ
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* Live Stats Badge */}
                        <div className="flex-1 max-w-md">
                            <div className="bg-gradient-to-br from-purple-900/20 to-blue-900/20 backdrop-blur-md p-8 rounded-2xl border border-purple-500/20 hover:border-purple-500/30 transition-all duration-300">
                                <div className="text-center">
                                    <div className="inline-flex items-center space-x-2 bg-purple-500/10 px-4 py-2 rounded-full mb-6">
                                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                                        <span className="text-xs font-medium text-purple-300 uppercase tracking-wider">Live Stats</span>
                                    </div>
                                    <div className="space-y-4">
                                        <div className="text-3xl font-light text-white">2,500+</div>
                                        <div className="text-sm text-gray-400">Community Members</div>
                                    </div>
                                    <div className="mt-6 pt-6 border-t border-white/10">
                                        <div className="text-sm text-gray-400 mb-2">Next Update</div>
                                        <div className="text-lg font-medium text-white">DevOSx 2.0</div>
                                        <div className="text-xs text-gray-500 mt-1">Coming Soon</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Community;
