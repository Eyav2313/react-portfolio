import React, { useState, useEffect, useRef, useCallback } from "react";
import { Send, Bot, User, ArrowDown, Facebook, Paperclip, Trash2, Copy, Code, Zap, Bug, BrainCircuit, X, File, MoreHorizontal } from "lucide-react";
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';

// VS Code Dark Plus থিম ইমপোর্ট করা হলো
import { tomorrow as blackboxTheme } from 'react-syntax-highlighter/dist/esm/styles/prism';

const AskAI = () => {
    const [messages, setMessages] = useState([
        {
            id: 1,
            text: "Hello! I'm Vertex AI your AI assistant. How can I help you with coding, technology, or get help with your projects?",
            sender: "ai",
            timestamp: new Date()
        }
    ]);
    const [input, setInput] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    const [files, setFiles] = useState([]);
    const [showDeleteModal, setShowDeleteModal] = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const fileInputRef = useRef(null);
    const scrollRef = useRef(null);

    const handleFileAttach = (e) => {
        if (isLoading || isTyping || !e.target.files) return;
        const newFiles = Array.from(e.target.files).slice(0, 5 - files.length).map(file => ({
            name: file.name,
            size: (file.size / 1024).toFixed(1) + ' KB',
            file: file
        }));
        setFiles(prev => [...prev, ...newFiles]);
        e.target.value = '';
    };

    const removeFile = (indexToRemove) => {
        setFiles(prev => prev.filter((_, index) => index !== indexToRemove));
    };

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, isTyping, isLoading]);

    useEffect(() => {
        // Simulate nav-click loading wait
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 1500);
        return () => clearTimeout(timer);
    }, []);

    const clearChat = () => {
        setMessages([{
            id: 1,
            text: "Hello! I'm Vertex AI your AI assistant. How can I help you with coding, technology, or get help with your projects?",
            sender: "ai",
            timestamp: new Date()
        }]);
    };

    const copyToClipboard = useCallback((code) => {
        navigator.clipboard.writeText(code).then(() => {
            // Feedback can be added later
        });
    }, []);

    // কোড ব্লকের ডিজাইন আরও প্রফেশনাল এবং macOS + VS Code স্টাইল করা হয়েছে
    const renderMessage = (text) => {
        const codeBlockRegex = /```(\w+)?\n([\s\S]*?)```/g;
        const parts = [];
        let lastIndex = 0;
        let match;

        while ((match = codeBlockRegex.exec(text)) !== null) {
            if (match.index > lastIndex) {
                parts.push(<div key={parts.length} className="mb-2 whitespace-pre-wrap">{text.slice(lastIndex, match.index)}</div>);
            }

            const language = match[1] || 'javascript';
            const code = match[2].trim();

                    parts.push(
                        // Green hover effect removed, replaced with subtle border/shadow
                        <div key={`code-${parts.length}`} className="bg-[#0d0d0d] border border-neutral-800/50 rounded-2xl my-5 overflow-hidden shadow-2xl ring-1 ring-black/50 hover:border-white/10 group">
                            <div className="bg-neutral-900/80 px-4 py-1.5 flex justify-between items-center text-xs font-mono uppercase text-neutral-300 border-b border-neutral-800/50">
                                <span data-lang={language}>{language.toUpperCase()}</span>
                                <button
                                    onClick={() => copyToClipboard(code)}
                                    // Green text hover removed, replaced with standard white
                                    className="p-1.5 hover:bg-neutral-800/50 rounded text-neutral-400 hover:text-white transition-all"
                                    title="Copy code"
                                >
                                    <Copy className="w-3.5 h-3.5" />
                                </button>
                            </div>
                            <div className="relative">
                                <SyntaxHighlighter
                                    language={language}
                                    style={blackboxTheme}
                                    customStyle={{
                                        margin: 0,
                                        padding: '1rem 1.25rem',
                                        maxHeight: '400px',
                                        overflowY: 'auto',
                                        fontSize: '12px',
                                        lineHeight: '1.6',
                                        borderRadius: '0 0 12px 12px',
                                        backgroundColor: 'transparent'
                                    }}
                                    showLineNumbers={true}
                                    wrapLines={true}
                                >
                                    {code}
                                </SyntaxHighlighter>
                            </div>
                        </div>
                    );

            lastIndex = match.index + match[0].length;
        }

        if (lastIndex < text.length) {
            parts.push(<div key={parts.length} className="whitespace-pre-wrap">{text.slice(lastIndex)}</div>);
        }

        return parts.length > 0 ? parts : <div>{text}</div>;
    };

    const handleSend = async () => {
        if (!input.trim() || isTyping || isLoading) return;

        const filesText = files.length > 0 ? files.map(f => `[File: ${f.name} (${f.size})]`).join(' ') : '';
        const displayInput = filesText ? `${input} ${filesText}`.trim() : input;

        const userMessage = {
            id: Date.now(),
            text: displayInput,
            sender: "user",
            timestamp: new Date()
        };

        setMessages(prev => [...prev, userMessage]);
        const userInput = filesText ? `${input} ${filesText}`.trim() : input;
        setInput("");
        setFiles([]);
        setIsTyping(true);

        try {
            const githubToken = import.meta.env.VITE_GITHUB_TOKEN;

            if (!githubToken || githubToken === "GITHUB_TOKEN") {
                throw new Error("Missing VITE_GITHUB_TOKEN");
            }

            const response = await fetch("https://models.inference.ai.azure.com/chat/completions", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${githubToken}`
                },
                body: JSON.stringify({
                    messages: [
                        {
                            role: "system",
                            content: "You are Nuren Zarif Haque's AI assistant - Programming/MIT/Tech expert. Answer ONLY technical queries. Refuse non-tech (football etc) with 'I focus on code & tech only.'. For uploaded files, provide detailed technical analysis, code reviews, solutions. Use markdown code blocks (```lang\\ncode\\n```)."
                        },
                        { role: "user", content: userInput }
                    ],
                    model: "gpt-4o",
                    temperature: 0.7
                })
            });

            const data = await response.json();
            if (!response.ok) throw new Error(data.error?.message || "API failed");

            const aiText = data.choices[0].message.content;

            setMessages(prev => [...prev, {
                id: Date.now() + 1,
                text: aiText,
                sender: "ai",
                timestamp: new Date()
            }]);
        } catch {
            setMessages(prev => [...prev, {
                id: Date.now() + 1,
                text: "Connection error. Try again.",
                sender: "ai",
                timestamp: new Date()
            }]);
        } finally {
            setIsTyping(false);
        }
    };

    return (
        <section id="ask-ai" className="relative py-24 px-6 bg-black overflow-hidden font-sans">
            <div className="absolute inset-0 opacity-[0.03]">
                <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-blue-700/30 rounded-full blur-[100px] pointer-events-none"></div>
                <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-purple-700/30 rounded-full blur-[100px] pointer-events-none"></div>
            </div>

            {/* Full Screen Blur Delete Modal (Dark Glassmorphism) */}
            {showDeleteModal && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/60 backdrop-blur-xl transition-all duration-300" onClick={() => setShowDeleteModal(false)}>
                    <div className="bg-white/5 backdrop-blur-3xl border border-white/20 rounded-[28px] max-w-[320px] w-full shadow-[0_0_50px_rgba(0,0,0,0.5)] overflow-hidden animate-in zoom-in-95 duration-200" onClick={(e) => e.stopPropagation()}>
                        <div className="p-7 text-center">
                            <h3 className="text-[18px] font-semibold text-white mb-2 tracking-wide">Clear Chat?</h3>
                            <p className="text-[13px] text-gray-300/80 font-light leading-relaxed">This will permanently delete your current conversation.</p>
                        </div>
                        <div className="flex border-t border-white/10">
                            <button
                                onClick={() => setShowDeleteModal(false)}
                                className="flex-1 py-4 text-[15px] font-medium text-gray-300 hover:bg-white/10 transition-colors border-r border-white/10"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={() => { clearChat(); setShowDeleteModal(false); }}
                                className="flex-1 py-4 text-[15px] font-semibold text-red-500 hover:bg-red-500/10 transition-colors"
                            >
                                Delete
                            </button>
                        </div>
                    </div>
                </div>
            )}

            <div className="max-w-6xl mx-auto relative z-10">
                <div className="transition-all duration-1000">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-light tracking-tight text-white mb-6">Ask AI</h2>
                        <div className="w-16 h-px bg-white/10 mx-auto mb-6"></div>
                        <p className="text-base md:text-lg text-gray-400 max-w-xl mx-auto font-light leading-relaxed">
                            Immediate technical guidance powered by GPT-4o.
                        </p>
                    </div>

                    <div className="flex flex-col lg:flex-row gap-10 items-stretch justify-center max-w-5xl mx-auto">
                        <div className="flex-[2] relative max-w-2xl w-full">

                            {/* === CHANGE HERE ===
                              WhatsApp-like Background Pattern added via inline CSS.
                              - 'bg-black' remains the base color.
                              - Inline style adds an SVG pattern (very faint grey/white) that tiles.
                              - 'opacity-5' ensures it's subtle and not distracting.
                            */}
                            <div
                                className="h-[550px] bg-black rounded-xl border border-white/10 overflow-hidden shadow-xl relative"
                                style={{
                                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.05' fill-rule='evenodd'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43 0c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm29 22c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM10 22c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zm66 34c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM44 80c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 80c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zm68-28c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zm-12 12c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM71 19c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm-48 6c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm-16 66c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm52-32c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm5-18c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-15-24c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zm-26 10c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zm30 18c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zm20-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-14-11c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm-11 50c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm-14-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-22-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5z'/%3E%3C/g%3E%3C/svg%3E")`,
                                }}
                            >

                                {/* Header: Switched to absolute so messages scroll behind it */}
                                <div className="absolute top-0 left-0 w-full z-[30] bg-black/60 backdrop-blur-xl px-6 py-4 border-b border-white/10 flex items-center justify-between">
                                    <div className="flex items-center space-x-3.5">
                                        <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center border border-white/10 shadow-inner">
                                            <Bot className="w-4 h-4 text-gray-300" />
                                        </div>
                                        <div>
                                             <h3 className="text-white/95 font-semibold text-[15px] tracking-tight leading-none">Vertex AI</h3>
                                            <p className="text-white/50 text-[11px] font-medium tracking-wide mt-1">Powered by GitHub Copilot</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <div className="relative">
                                            <button
                                                onClick={() => setDropdownOpen(!dropdownOpen)}
                                                className="p-2.5 w-11 h-11 flex items-center justify-center hover:bg-white/10 rounded-xl text-gray-400 hover:text-white transition-all shadow-lg"
                                                title="Settings"
                                            >
                                                <MoreHorizontal className="w-4.5 h-4.5" />
                                            </button>
                                           {dropdownOpen && (
  <div className="absolute top-full right-0 mt-2 w-52 z-[100]">

    <div className="
      rounded-2xl overflow-hidden
      bg-white/10 backdrop-blur-3xl
      border border-white/10
      shadow-lg
      animate-[fadeIn_.15s_ease]
    ">

      {/* Clear */}
      <button
        onClick={() => {
          setShowDeleteModal(true);
          setDropdownOpen(false);
        }}
        className="
          w-full flex items-center gap-2.5
          px-3 py-2 text-sm
          text-white/80 hover:text-white
          hover:bg-white/10
          transition
        "
      >
        <Trash2 className="w-4 h-4 text-red-400" />
        Clear chat
      </button>

      {/* Export */}
      <button
        onClick={() => {
          const allText = messages.map(m => `${m.sender}: ${m.text}`).join('\n\n');
          navigator.clipboard.writeText(allText);
          setDropdownOpen(false);
        }}
        className="
          w-full flex items-center gap-2.5
          px-3 py-2 text-sm
          text-white/80 hover:text-white
          hover:bg-white/10
          transition
        "
      >
        <Copy className="w-4 h-4" />
        Export chat
      </button>

      {/* Divider */}
      <div className="mx-2 my-1 h-px bg-white/10" />

      {/* Label */}
      <div className="px-3 py-1 text-[10px] text-white/40 uppercase tracking-wide">
        Model
      </div>

      {/* Model */}
      <button className="
        w-full text-left px-3 py-2 text-sm
        text-white/80 hover:text-white
        hover:bg-white/10 transition
      ">
        GPT-4o
      </button>

    </div>
  </div>
)}
                                        </div>
                                    </div>
                                </div>

                                {/* Message Container: Uses absolute inset-0 to cover full height and padding to avoid hiding behind header/footer */}
                                <div ref={scrollRef} className="absolute inset-0 overflow-y-auto p-6 pt-24 pb-28 space-y-6 custom-scrollbar bg-transparent z-10">
                                    {!isLoading && messages.map((message) => (
                                        <div key={message.id} className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                            <div className={`flex items-end space-x-3 ${message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                                                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[9px] font-bold ${message.sender === 'ai' ? 'bg-white/10 text-gray-300 border border-white/10' : 'bg-gray-200 text-black'}`}>
                                                    {message.sender === 'ai' ? 'VX' : 'UR'}
                                                </div>
                                                <div className={`px-4 py-2.5 rounded-2xl text-[13px] leading-[1.6] max-w-[280px] md:max-w-md ${
                                                    message.sender === 'user' ? 'bg-white text-black border border-white/10' : 'bg-white/5 backdrop-blur-3xl border border-white/15 text-gray-100'
                                                }`}>
                                                    {renderMessage(message.text)}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
{(isLoading || isTyping) && (
                                        <div className="flex justify-start animate-pulse">
                                            <div className="bg-white/10 px-4 py-2 rounded-2xl border border-white/5 flex space-x-1 items-center">
                                                <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                                                <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                                                <div className="w-1 h-1 bg-gray-400 rounded-full"></div>
                                            </div>
                                        </div>
                                    )}

                                </div>

                                {/* Footer: Switched to absolute so messages scroll behind it */}
                                <div className="absolute bottom-0 left-0 w-full z-[30] p-4 bg-black/60 backdrop-blur-xl border-t border-white/10 space-y-3">
                                    {files.length > 0 && (
                                        <div className="mb-3 max-h-24 overflow-y-auto space-y-1.5 p-2.5 bg-gray-900/50 border border-gray-700/50 rounded-xl shadow-sm">
                                            {files.map((file, index) => (
                                                <div key={index} className="group flex items-center gap-2 text-xs text-gray-300 py-1.5 px-2.5 rounded-lg hover:bg-gray-800/50 transition-colors">
                                                    <File className="w-3.5 h-3.5 text-gray-500 flex-shrink-0" />
                                                    <div className="flex-1 min-w-0">
                                                        <p className="font-mono truncate text-gray-200">{file.name}</p>
                                                        <p className="text-gray-500">{file.size}</p>
                                                    </div>
                                                    <button
                                                        onClick={() => removeFile(index)}
                                                        className="p-1.5 hover:bg-gray-700/50 rounded-lg text-gray-400 hover:text-gray-200 transition-all opacity-0 group-hover:opacity-100"
                                                        title="Remove file"
                                                    >
                                                        <X className="w-3.5 h-3.5" />
                                                    </button>
                                                </div>
                                            ))}
                                            {files.length > 1 && (
                                                <div className="text-[11px] text-gray-500 mt-1 pt-1 border-t border-gray-700/30 text-center">
                                                    {files.length} files attached
                                                </div>
                                            )}
                                        </div>
                                    )}

                                    <div className="relative flex items-center gap-2">
                                        <label
                                            htmlFor="file-upload"
                                            className={`p-2 rounded-lg border border-white/10 hover:bg-white/5 transition-all cursor-pointer flex items-center justify-center ${(isLoading || isTyping) ? 'opacity-50 cursor-not-allowed' : ''}`}
                                        >
                                            <Paperclip className="w-4 h-4 text-gray-400" />
                                            <input
                                                id="file-upload"
                                                ref={fileInputRef}
                                                type="file"
                                                multiple
                                                onChange={handleFileAttach}
                                                disabled={isLoading || isTyping}
                                                className="sr-only"
                                                accept=".js,.jsx,.ts,.tsx,.py,.cpp,.c,.java,.html,.css,.json,.md,.txt"
                                            />
                                        </label>

                                        <input
                                            type="text"
                                            value={input}
                                            onChange={(e) => ! (isLoading || isTyping) && setInput(e.target.value)}
                                            onKeyDown={(e) => {
                                                if (e.key === "Enter" && !(isLoading || isTyping)) handleSend();
                                            }}
                                            disabled={isLoading || isTyping}
                                            placeholder={isLoading || isTyping ? "Loading..." : "Ask anything..."}
                                            className="w-full bg-black border border-white/10 rounded-lg pl-4 pr-12 py-3 text-white text-sm focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                                        />
                                        <button
                                            onClick={handleSend}
                                            disabled={isLoading || isTyping}
                                            className="absolute right-2 p-2 border border-white/20 hover:bg-white/10 hover:border-white/40 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                                        >
                                            <Send className="w-4 h-4 text-white/70" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="lg:w-72 flex flex-col gap-5">
                            <div className="bg-black rounded-xl p-6 border border-white/10 relative overflow-hidden"
                                style={{
                                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.03' fill-rule='evenodd'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43 0c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3z'/%3E%3C/g%3E%3C/svg%3E")`,
                                }}
                            >
                                <h4 className="text-white font-medium text-sm mb-4 relative z-10">Capabilities</h4>
                                <ul className="space-y-4 text-[12px] text-gray-300 font-light relative z-10">
                                    <li className="flex items-center gap-2">• Code Analysis</li>
                                    <li className="flex items-center gap-2">• Architecture Strategy</li>
                                    <li className="flex items-center gap-2">• Logic Debugging</li>
                                    <li className="flex items-center gap-2">• Concept Explanations</li>
                                </ul>
                            </div>

                            <div className="bg-white/5 rounded-xl p-6 text-gray-200 border border-white/10 relative overflow-hidden">
                                <h4 className="font-medium text-sm mb-3 relative z-10">Professional Collaboration</h4>
                                <p className="text-[11px] text-gray-400 leading-relaxed mb-4 relative z-10">MechanicZ is available for advanced software development and strategic consulting.</p>
                                <button className="w-full py-2.5 bg-white text-black rounded-lg text-[11px] font-medium uppercase tracking-widest hover:bg-gray-100 transition-colors relative z-10">
                                    Get a Quote
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AskAI;
