import React, { useState } from "react";
import { Send, MessageSquare, Sparkles } from "lucide-react";

const Feedback = () => {
    const [feedback, setFeedback] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!feedback.trim()) return;

        setIsSubmitting(true);

        // Simulate API call
        setTimeout(() => {
            setIsSubmitting(false);
            setIsSubmitted(true);
            setFeedback("");

            // Reset success message after 3 seconds
            setTimeout(() => {
                setIsSubmitted(false);
            }, 3000);
        }, 1000);
    };

    return (
        <section id="feedback" className="py-16 px-6 bg-black">
            <div className="max-w-4xl mx-auto">
                <div className="transition-all duration-1000 delay-700 opacity-100 translate-y-0">
                    <div className="text-center mb-12">
                        <div className="inline-flex items-center space-x-2 bg-white/5 px-4 py-2 rounded-full mb-6">
                            <Sparkles className="w-4 h-4 text-blue-400" />
                            <span className="text-xs font-medium text-gray-300 uppercase tracking-wider">Share Your Thoughts</span>
                        </div>
                        <h2 className="text-2xl md:text-3xl font-thin text-white mb-4">Quick Feedback</h2>
                        <p className="text-sm text-gray-400 max-w-2xl mx-auto font-light leading-relaxed">
                            Have a project idea, feature suggestion, or just want to share your thoughts? Drop a quick note below.
                        </p>
                    </div>

                    <div className="max-w-2xl mx-auto">
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="relative">
                                <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 hover:border-white/20 transition-all duration-300 focus-within:border-blue-400/50 focus-within:bg-white/10">
                                    <div className="flex items-center space-x-3 mb-4">
                                        <MessageSquare className="w-5 h-5 text-gray-400" />
                                        <label className="text-sm font-medium text-gray-300">
                                            Quick Thought or Project Idea
                                        </label>
                                    </div>
                                    <textarea
                                        value={feedback}
                                        onChange={(e) => setFeedback(e.target.value)}
                                        placeholder="What's on your mind? Share your ideas, feedback, or project concepts..."
                                        className="w-full bg-transparent border-none outline-none text-gray-200 placeholder-gray-500 text-sm leading-relaxed resize-none min-h-[120px] font-light"
                                        rows={4}
                                        maxLength={500}
                                        disabled={isSubmitting}
                                    />
                                    <div className="flex justify-between items-center mt-4 pt-4 border-t border-white/10">
                                        <span className="text-xs text-gray-500">
                                            {feedback.length}/500 characters
                                        </span>
                                        <button
                                            type="submit"
                                            disabled={!feedback.trim() || isSubmitting}
                                            className={`inline-flex items-center px-6 py-2.5 rounded-lg font-medium text-sm transition-all duration-300 ${
                                                feedback.trim() && !isSubmitting
                                                    ? 'bg-blue-600 hover:bg-blue-700 text-white hover:shadow-lg hover:scale-105'
                                                    : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                                            }`}
                                        >
                                            {isSubmitting ? (
                                                <>
                                                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></div>
                                                    Sending...
                                                </>
                                            ) : (
                                                <>
                                                    <Send className="w-4 h-4 mr-2" />
                                                    Send to MechanicZ Lab
                                                </>
                                            )}
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {isSubmitted && (
                                <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-4 text-center">
                                    <div className="text-green-400 font-medium text-sm mb-1">Thank you!</div>
                                    <div className="text-green-300/80 text-xs">Your feedback has been sent to MechanicZ Lab</div>
                                </div>
                            )}
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Feedback;
