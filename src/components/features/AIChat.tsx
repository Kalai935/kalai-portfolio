"use client";

import { useState, useRef, useEffect } from "react";
import { useChat } from "@ai-sdk/react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Bot, User } from "lucide-react";

export default function AIChat() {
    const [isOpen, setIsOpen] = useState(false);
    const [input, setInput] = useState("");
    const { messages, status, sendMessage, error } = useChat({
        // @ts-ignore
        streamProtocol: 'text',
        onError: (err) => {
            console.error("Chat Error:", err);
            // alert("Chat Error: " + err.message); // Optional: alert for immediate visibility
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

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    return (
        <>
            {/* Toggle Button */}
            <motion.button
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(!isOpen)}
                className="fixed bottom-6 right-6 z-50 p-4 bg-primary text-black rounded-full shadow-[0_0_20px_rgba(0,242,234,0.5)] hover:shadow-[0_0_30px_rgba(0,242,234,0.8)] transition-shadow"
            >
                {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
            </motion.button>

            {/* Chat Window */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="fixed bottom-24 right-6 z-50 w-[90vw] md:w-[400px] h-[500px] bg-black/90 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
                    >
                        {/* Header */}
                        <div className="p-4 border-b border-white/10 bg-white/5 flex items-center gap-3">
                            <div className="p-2 bg-primary/20 rounded-full">
                                <Bot size={20} className="text-primary" />
                            </div>
                            <div>
                                <h3 className="font-heading font-bold text-white">Kalai's Assistant</h3>
                                <p className="text-xs text-gray-400 flex items-center gap-1">
                                    <span className={`w-2 h-2 rounded-full animate-pulse ${status === 'error' ? 'bg-red-500' : 'bg-green-500'}`} />
                                    {status === 'error' ? 'Error' : 'Online'}
                                </p>
                            </div>
                        </div>

                        {/* Messages */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
                            {messages.length === 0 && (
                                <div className="text-center text-gray-500 mt-10">
                                    <Bot size={40} className="mx-auto mb-4 opacity-50" />
                                    <p>Ask me anything about Kalai's projects, skills, or experience!</p>
                                </div>
                            )}

                            {messages.map((m: any) => (
                                <div
                                    key={m.id}
                                    className={`flex gap-3 ${m.role === "user" ? "justify-end" : "justify-start"
                                        }`}
                                >
                                    {m.role === "assistant" && (
                                        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                                            <Bot size={14} className="text-primary" />
                                        </div>
                                    )}
                                    <div
                                        className={`p-3 rounded-2xl max-w-[80%] text-sm ${m.role === "user"
                                            ? "bg-primary text-black rounded-tr-none"
                                            : "bg-white/10 text-gray-200 rounded-tl-none"
                                            }`}
                                    >
                                        {m.content}
                                    </div>
                                    {m.role === "user" && (
                                        <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0">
                                            <User size={14} className="text-white" />
                                        </div>
                                    )}
                                </div>
                            ))}
                            {isLoading && (
                                <div className="flex justify-start gap-3">
                                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                                        <Bot size={14} className="text-primary" />
                                    </div>
                                    <div className="bg-white/10 p-3 rounded-2xl rounded-tl-none">
                                        <div className="flex gap-1">
                                            <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                                            <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-100" />
                                            <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-200" />
                                        </div>
                                    </div>
                                </div>
                            )}
                            {error && (
                                <div className="flex justify-start gap-3">
                                    <div className="w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center">
                                        <Bot size={14} className="text-red-500" />
                                    </div>
                                    <div className="bg-red-500/10 text-red-200 p-3 rounded-2xl rounded-tl-none text-sm border border-red-500/20">
                                        <p className="font-bold">Error</p>
                                        <p>{error.message}</p>
                                        <p className="text-xs mt-2 opacity-70">
                                            Try restarting the dev server if you just added the API Key.
                                        </p>
                                    </div>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input */}
                        <form onSubmit={handleSubmit} className="p-4 border-t border-white/10 bg-white/5">
                            <div className="relative">
                                <input
                                    value={input}
                                    onChange={handleInputChange}
                                    placeholder="Type a message..."
                                    className="w-full bg-black/50 border border-white/10 rounded-full py-3 pl-4 pr-12 text-white focus:outline-none focus:border-primary/50 transition-colors"
                                />
                                <button
                                    type="submit"
                                    disabled={isLoading || !input.trim()}
                                    className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-primary text-black rounded-full hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
                                >
                                    <Send size={16} />
                                </button>
                            </div>
                        </form>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
