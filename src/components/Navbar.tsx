
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Download } from "lucide-react";

export function Navbar() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <nav
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
                scrolled
                    ? "bg-dark-evergreen/80 backdrop-blur-md border-b border-white/10 py-4"
                    : "bg-transparent py-6"
            )}
        >
            <div className="container mx-auto px-6 flex items-center justify-between">
                <Link href="/" className="text-2xl font-bold bg-gradient-to-r from-mint-whisper to-emerald-green bg-clip-text text-transparent">
                    Pranjal.
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center space-x-8">
                    <Link href="#projects" className="text-white/80 hover:text-emerald-green transition-colors">
                        Projects
                    </Link>
                    <Link href="#stats" className="text-white/80 hover:text-emerald-green transition-colors">
                        Stats
                    </Link>
                    <a
                        href="/resume.pdf"
                        download
                        className="flex items-center space-x-2 px-4 py-2 bg-emerald-green text-dark-evergreen font-semibold rounded-full hover:bg-emerald-green/90 transition-transform active:scale-95"
                    >
                        <span>Resume</span>
                        <Download className="w-4 h-4" />
                    </a>
                </div>
            </div>
        </nav>
    );
}
