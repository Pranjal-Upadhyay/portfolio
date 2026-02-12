"use client";

import { useState } from "react";
import { Card } from "./ui/Card";
import { GitHubRepo, getProjectReadme } from "@/lib/api";
import { Star, ExternalLink, Github, BookOpen } from "lucide-react";
import Link from "next/link";
import { ProjectModal } from "./ProjectModal";

export function ProjectCard({ repo }: { repo: GitHubRepo }) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [readme, setReadme] = useState<string>("");
    const [isLoadingReadme, setIsLoadingReadme] = useState(false);

    const handleReadMore = async () => {
        setIsLoadingReadme(true);
        setIsModalOpen(true);

        // Fetch README if not already loaded
        if (!readme) {
            const content = await getProjectReadme(repo.name);
            setReadme(content);
        }

        setIsLoadingReadme(false);
    };

    // Extract first 100 characters from description for preview
    const descriptionPreview = repo.description
        ? (repo.description.length > 100
            ? repo.description.substring(0, 100) + "..."
            : repo.description)
        : "No description provided.";

    return (
        <>
            <Card className="flex flex-col h-full bg-white/5 border-white/10 hover:border-emerald-green/50 hover:-translate-y-1 transition-all duration-300">
                <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold text-white group-hover:text-emerald-green transition-colors">
                        {repo.name}
                    </h3>
                    <div className="flex gap-2">
                        {repo.homepage && (
                            <Link href={repo.homepage} target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-emerald-green">
                                <ExternalLink className="w-5 h-5" />
                            </Link>
                        )}
                        <Link href={repo.html_url} target="_blank" rel="noopener noreferrer" className="text-white/50 hover:text-white">
                            <Github className="w-5 h-5" />
                        </Link>
                    </div>
                </div>

                <p className="text-white/70 text-sm flex-grow mb-4">
                    {descriptionPreview}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                    {repo.topics.slice(0, 4).map((topic) => (
                        <span key={topic} className="px-2 py-1 text-xs rounded-full bg-emerald-green/10 text-emerald-green/80 border border-emerald-green/20">
                            {topic}
                        </span>
                    ))}
                    {repo.language && (
                        <span className="px-2 py-1 text-xs rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                            {repo.language}
                        </span>
                    )}
                </div>

                <div className="flex items-center justify-between gap-4 mt-auto pt-4 border-t border-white/5">
                    <span className="flex items-center gap-1 text-xs text-white/50">
                        <Star className="w-3 h-3" /> {repo.stargazers_count}
                    </span>

                    <button
                        onClick={handleReadMore}
                        className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-emerald-green hover:text-white bg-emerald-green/10 hover:bg-emerald-green/20 border border-emerald-green/20 hover:border-emerald-green/40 rounded-full transition-all"
                    >
                        <BookOpen className="w-3.5 h-3.5" />
                        Read More
                    </button>
                </div>
            </Card>

            <ProjectModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                projectName={repo.name}
                readme={isLoadingReadme ? "Loading README..." : readme}
            />
        </>
    );
}
