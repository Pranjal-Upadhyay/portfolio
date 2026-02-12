
import { Github, Linkedin, Mail } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-dark-evergreen border-t border-white/10 py-12 mt-20">
            <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between">
                <p className="text-white/60 text-sm">
                    © {new Date().getFullYear()} Pranjal Upadhyay. All rights reserved.
                </p>

                <div className="flex items-center space-x-6 mt-4 md:mt-0">
                    <a
                        href="https://github.com/lalbear"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white/60 hover:text-emerald-green transition-colors"
                    >
                        <Github className="w-5 h-5" />
                    </a>
                    <a
                        href="https://linkedin.com/in/pranjal-upadhyay" // Placeholder if not provided
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white/60 hover:text-emerald-green transition-colors"
                    >
                        <Linkedin className="w-5 h-5" />
                    </a>
                    <a
                        href="mailto:contact@pranjal.dev" // Placeholder
                        className="text-white/60 hover:text-emerald-green transition-colors"
                    >
                        <Mail className="w-5 h-5" />
                    </a>
                </div>
            </div>
        </footer>
    );
}
