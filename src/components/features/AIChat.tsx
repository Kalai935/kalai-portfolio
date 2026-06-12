"use client";

import { useState, useRef, useEffect } from "react";
import { useChat } from "@ai-sdk/react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Sparkles, User } from "lucide-react";

export default function AIChat() {
    const [isOpen, setIsOpen] = useState(false);
    const [input, setInput] = useState("");
    const { messages, status, sendMessage, error } = useChat({
        // @ts-ignore
        streamProtocol: 'text',
        onError: (err) => {
            console.error("Chat Error:", err);
        }
    });
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const isLoading = status === "submitted" || status === "streaming";

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setInput(e.target.value);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim()) return;
        try {
            // @ts-ignore
            await sendMessage({ content: input, role: 'user' });
            setInput("");
        } catch (err) {
            console.error("SendMessage Error:", err);
        }
    };

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    return (
        <>
            {/* Toggle */}
            <motion.button
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 2.8, type: "spring", stiffness: 200, damping: 18 }}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
                onClick={() => setIsOpen(!isOpen)}
                aria-label="Toggle AI assistant"
                className="fixed bottom-6 right-6 z-50 p-4 bg-primary text-black rounded-full shadow-[0_0_28px_rgba(226,185,111,0.45)] hover:shadow-[0_0_44px_rgba(226,185,111,0.65)] transition-shadow cursor-pointer"
            >
                {isOpen ? <X size={22} /> : <MessageSquare size={22} />}
            </motion.button>

            {/* Window */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 24, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 24, scale: 0.96 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="fixed bottom-24 right-6 z-50 w-[90vw] md:w-[400px] h-[520px] bg-surface/95 backdrop-blur-2xl border border-white/10 rounded-3xl shadow-2xl flex flex-col overflow-hidden"
                    >
                        {/* Header */}
                        <div className="p-5 border-b border-white/[0.07] flex items-center gap-3">
                            <div className="p-2.5 bg-primary-dim border border-primary/20 rounded-full">
                                <Sparkles size={17} className="text-primary" />
                            </div>
                            <div>
                                <h3 className="font-display italic text-lg text-gold-gradient leading-none">
                                    Kalai&apos;s Assistant
                                </h3>
                                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted mt-1.5 flex items-center gap-1.5">
                                    <span className={`w-1.5 h-1.5 rounded-full animate-pulse ${status === 'error' ? 'bg-red-400' : 'bg-emerald-400'}`} />
                                    {status === 'error' ? 'Error' : 'Online'}
                                </p>
                            </div>
                        </div>

                        {/* Messages */}
                        <div className="flex-1 overflow-y-auto p-5 space-y-4 no-scrollbar">
                            {messages.length === 0 && (
                                <div className="text-center text-muted mt-12 px-6">
                                    <Sparkles size={32} className="mx-auto mb-4 text-primary/40" />
                                    <p className="text-sm leading-relaxed">
                                        Ask anything about Kalai&apos;s projects, RAG pipelines,
                                        voice agents, or availability.
                                    </p>
                                </div>
                            )}

                            {messages.map((m: any) => (
                                <div
                                    key={m.id}
                                    className={`flex gap-3 ${m.role === "user" ? "justify-end" : "justify-start"}`}
                                >
                                    {m.role === "assistant" && (
                                        <div className="w-8 h-8 rounded-full bg-primary-dim border border-primary/20 flex items-center justify-center shrink-0">
                                            <Sparkles size={13} className="text-primary" />
                                        </div>
                                    )}
                                    <div
                                        className={`p-3.5 rounded-2xl max-w-[80%] text-sm leading-relaxed ${m.role === "user"
                                            ? "bg-primary text-black rounded-tr-sm"
                                            : "bg-white/[0.05] text-foreground/85 rounded-tl-sm border border-white/[0.06]"
                                            }`}
                                    >
                                        {m.content}
                                    </div>
                                    {m.role === "user" && (
                                        <div className="w-8 h-8 rounded-full bg-white/[0.06] flex items-center justify-center shrink-0">
                                            <User size={13} className="text-foreground/70" />
                                        </div>
                                    )}
                                </div>
                            ))}
                            {isLoading && (
                                <div className="flex justify-start gap-3">
                                    <div className="w-8 h-8 rounded-full bg-primary-dim border border-primary/20 flex items-center justify-center">
                                        <Sparkles size={13} className="text-primary" />
                                    </div>
                                    <div className="bg-white/[0.05] p-3.5 rounded-2xl rounded-tl-sm border border-white/[0.06]">
                                        <div className="flex gap-1.5">
                                            <span className="w-1.5 h-1.5 bg-primary/60 rounded-full animate-bounce" />
                                            <span className="w-1.5 h-1.5 bg-primary/60 rounded-full animate-bounce [animation-delay:120ms]" />
                                            <span className="w-1.5 h-1.5 bg-primary/60 rounded-full animate-bounce [animation-delay:240ms]" />
                                        </div>
                                    </div>
                                </div>
                            )}
                            {error && (
                                <div className="bg-red-500/10 text-red-200 p-3.5 rounded-2xl text-sm border border-red-500/20">
                                    <p className="font-medium mb-1">Something went wrong</p>
                                    <p className="text-xs opacity-80">{error.message}</p>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input */}
                        <form onSubmit={handleSubmit} className="p-4 border-t border-white/[0.07]">
                            <div className="relative">
                                <input
                                    value={input}
                                    onChange={handleInputChange}
                                    placeholder="Ask about Kalai's work..."
                                    className="w-full bg-black/40 border border-white/10 rounded-full py-3.5 pl-5 pr-13 text-sm text-foreground placeholder:text-muted/60 focus:outline-none focus:border-primary/40 transition-colors"
                                />
                                <button
                                    type="submit"
                                    aria-label="Send message"
                                    disabled={isLoading || !input.trim()}
                                    className="absolute right-2 top-1/2 -translate-y-1/2 p-2.5 bg-primary text-black rounded-full hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed transition-opacity cursor-pointer"
                                >
                                    <Send size={14} />
                                </button>
                            </div>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
