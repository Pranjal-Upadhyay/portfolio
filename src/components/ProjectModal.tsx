"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { createPortal } from "react-dom";

interface ProjectModalProps {
    isOpen: boolean;
    onClose: () => void;
    projectName: string;
    readme: string;
}

export function ProjectModal({ isOpen, onClose, projectName, readme }: ProjectModalProps) {
    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };

        if (isOpen) {
            document.addEventListener("keydown", handleEscape);
            document.body.style.overflow = "hidden";
        }

        return () => {
            document.removeEventListener("keydown", handleEscape);
            document.body.style.overflow = "unset";
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    const modalContent = (
        <div
            className="fixed inset-0 z-[9999] flex items-center justify-center p-6 bg-black/90 backdrop-blur-xl animate-in fade-in duration-200"
            onClick={onClose}
            style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0 }}
        >
            <div
                className="relative w-full max-w-4xl max-h-[90vh] bg-dark-evergreen border border-emerald-green/30 rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header with Close Button */}
                <div className="sticky top-0 z-10 flex items-center justify-between px-8 py-6 bg-dark-evergreen/95 backdrop-blur-md border-b border-white/10">
                    <h2 className="text-3xl font-bold text-white">{projectName}</h2>
                    <button
                        onClick={onClose}
                        className="p-2.5 hover:bg-white/10 rounded-full transition-all hover:rotate-90 duration-300"
                        aria-label="Close modal"
                    >
                        <X className="w-7 h-7 text-white/80 hover:text-white" />
                    </button>
                </div>

                {/* Scrollable Content */}
                <div className="overflow-y-auto max-h-[calc(90vh-100px)] px-8 py-6">
                    <div className="prose prose-invert prose-emerald prose-lg max-w-none">
                        <ReactMarkdown
                            components={{
                                h1: ({ children }) => <h1 className="text-4xl font-bold text-emerald-green mb-6 mt-0">{children}</h1>,
                                h2: ({ children }) => <h2 className="text-3xl font-bold text-white mt-10 mb-5">{children}</h2>,
                                h3: ({ children }) => <h3 className="text-2xl font-semibold text-white/90 mt-8 mb-4">{children}</h3>,
                                p: ({ children }) => <p className="text-white/70 text-lg leading-relaxed mb-5">{children}</p>,
                                a: ({ href, children }) => (
                                    <a href={href} target="_blank" rel="noopener noreferrer" className="text-emerald-green hover:underline font-medium">
                                        {children}
                                    </a>
                                ),
                                code: ({ children, className }) => {
                                    const isInline = !className;
                                    return isInline ? (
                                        <code className="px-2 py-1 bg-white/10 text-emerald-green rounded text-base font-mono">{children}</code>
                                    ) : (
                                        <code className="block p-6 bg-white/5 border border-white/10 rounded-lg overflow-x-auto text-base font-mono leading-relaxed my-4">
                                            {children}
                                        </code>
                                    );
                                },
                                ul: ({ children }) => <ul className="list-disc list-outside text-white/70 text-lg space-y-3 mb-5 ml-6">{children}</ul>,
                                ol: ({ children }) => <ol className="list-decimal list-outside text-white/70 text-lg space-y-3 mb-5 ml-6">{children}</ol>,
                                li: ({ children }) => <li className="text-white/70 leading-relaxed">{children}</li>,
                            }}
                        >
                            {readme}
                        </ReactMarkdown>
                    </div>
                </div>
            </div>
        </div>
    );

    // Use portal to render at document body level to avoid parent constraints
    return typeof window !== 'undefined' ? createPortal(modalContent, document.body) : null;
}
