
import { getGithubProjects, getLeetCodeStats } from "@/lib/api";
import { ProjectCarousel } from "@/components/ProjectCarousel";
import { LeetCodeCard } from "@/components/LeetCodeCard";
import { FadeIn } from "@/components/animations/FadeIn";
import { TypeWriter } from "@/components/animations/TypeWriter";
import { Download, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default async function Home() {
  const projects = await getGithubProjects();
  const stats = await getLeetCodeStats();

  return (
    <div className="space-y-32 pb-20">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex flex-row items-center justify-between gap-12 pt-20">
        <FadeIn className="space-y-6 max-w-3xl z-10 flex-1">
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
            Building <span className="text-emerald-green"><TypeWriter words={["digital experiences", "innovative solutions", "scalable apps", "AI-powered tools"]} /></span> that matter.
          </h1>
          <p className="text-xl text-white/60 leading-relaxed max-w-2xl">
            I'm <span className="text-emerald-green font-semibold">Pranjal Upadhyay</span>, a Full Stack Developer passionate about solving complex problems and creating intuitive user interfaces.
          </p>

          <div className="flex items-center gap-4 pt-4">
            <a
              href="/resume.pdf"
              download
              className="flex items-center gap-2 px-6 py-3 bg-emerald-green text-dark-evergreen font-bold rounded-full hover:scale-105 transition-transform"
            >
              <Download className="w-5 h-5" /> Download Resume
            </a>
            <Link
              href="#projects"
              className="flex items-center gap-2 px-6 py-3 border border-white/20 rounded-full hover:bg-white/5 transition-colors"
            >
              View Projects <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </FadeIn>

        {/* Profile Sticker Image */}
        <FadeIn delay={0.2} className="hidden lg:block relative z-10">
          <div className="relative">
            <Image
              src="/profile-sticker.png"
              alt="Pranjal Upadhyay"
              width={400}
              height={500}
              className="object-contain drop-shadow-[0_0_30px_rgba(16,185,129,0.3)] hover:drop-shadow-[0_0_50px_rgba(16,185,129,0.5)] transition-all duration-300 hover:scale-105"
              priority
            />
          </div>
        </FadeIn>

        {/* Abstract Background Decoration */}
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-green/10 rounded-full blur-[120px] -z-10" />
      </section>

      {/* Stats Section */}
      <section id="stats" className="scroll-mt-24">
        <FadeIn>
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl font-bold">Coding Stats</h2>
            <div className="h-px bg-white/10 flex-grow" />
          </div>
          <LeetCodeCard stats={stats} />
        </FadeIn>
      </section>

      {/* Projects Section */}
      <section id="projects" className="scroll-mt-24">
        <FadeIn>
          <div className="flex items-center gap-4 mb-12">
            <h2 className="text-3xl font-bold">Featured Projects</h2>
            <div className="h-px bg-white/10 flex-grow" />
          </div>

          <ProjectCarousel projects={projects} />

          <div className="flex justify-center mt-12">
            <a
              href="https://github.com/lalbear"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-green hover:underline underline-offset-4 flex items-center gap-2"
            >
              View all projects on GitHub <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
