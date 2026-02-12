"use client";

import { useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ProjectCard } from "./ProjectCard";
import { GitHubRepo } from "@/lib/api";
import { ChevronLeft, ChevronRight } from "lucide-react";

export function ProjectCarousel({ projects }: { projects: GitHubRepo[] }) {
    const [emblaRef, emblaApi] = useEmblaCarousel({
        loop: true,
        align: "start",
        slidesToScroll: 1,
    });

    const scrollPrev = useCallback(() => {
        if (emblaApi) emblaApi.scrollPrev();
    }, [emblaApi]);

    const scrollNext = useCallback(() => {
        if (emblaApi) emblaApi.scrollNext();
    }, [emblaApi]);

    return (
        <div className="relative">
            {/* Carousel Container */}
            <div className="overflow-hidden" ref={emblaRef}>
                <div className="flex gap-6">
                    {projects.map((repo) => (
                        <div key={repo.id} className="flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_33.333%] min-w-0">
                            <ProjectCard repo={repo} />
                        </div>
                    ))}
                </div>
            </div>

            {/* Navigation Buttons */}
            <button
                onClick={scrollPrev}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 w-12 h-12 bg-emerald-green/20 backdrop-blur-md border border-emerald-green/30 rounded-full flex items-center justify-center hover:bg-emerald-green/30 transition-colors"
                aria-label="Previous"
            >
                <ChevronLeft className="w-6 h-6 text-emerald-green" />
            </button>
            <button
                onClick={scrollNext}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 w-12 h-12 bg-emerald-green/20 backdrop-blur-md border border-emerald-green/30 rounded-full flex items-center justify-center hover:bg-emerald-green/30 transition-colors"
                aria-label="Next"
            >
                <ChevronRight className="w-6 h-6 text-emerald-green" />
            </button>
        </div>
    );
}
