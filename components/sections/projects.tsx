"use client";

import {
  BarChart3,
  Bot,
  Camera,
  ExternalLink,
  FileText,
  Github,
  GraduationCap,
  HeartPulse,
  Hospital,
  MailCheck,
  Music,
  Network,
  ShoppingCart,
  Smile,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { motion } from "framer-motion";
import type { PointerEvent } from "react";

import { AnimatedSection } from "@/components/animated-section";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { projects } from "@/data/portfolio";

const visualIcons: Record<string, LucideIcon> = {
  vision: Camera,
  agent: Bot,
  automation: MailCheck,
  commerce: ShoppingCart,
  health: HeartPulse,
  education: GraduationCap,
  analytics: BarChart3,
  resume: FileText,
  network: Network,
  hospital: Hospital,
  music: Music,
  mood: Smile,
};

function ProjectVisual({
  type,
  title,
  category,
}: {
  type?: string;
  title: string;
  category: string;
}) {
  const Icon = visualIcons[type ?? ""] ?? Sparkles;

  return (
    <div className="relative h-56 overflow-hidden rounded-lg border border-white/80 bg-[linear-gradient(135deg,rgba(255,255,255,0.9),rgba(224,242,254,0.72),rgba(238,242,255,0.88))] p-4">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.06)_1px,transparent_1px)] bg-[size:34px_34px] opacity-45" />

      <div className="absolute inset-0 origin-center bg-[radial-gradient(circle_at_32%_22%,rgba(255,255,255,0.92),transparent_24%),radial-gradient(circle_at_78%_72%,rgba(79,70,229,0.16),transparent_32%)] transition duration-700 group-hover:scale-110" />

      <div className="relative flex items-center justify-between">
        <Badge tone="blue">{category}</Badge>

        <span className="grid size-10 place-items-center rounded-full bg-white/86 text-indigo-accent shadow-soft transition duration-300 group-hover:scale-105">
          <Icon className="size-5 transition duration-300 group-hover:rotate-3 group-hover:scale-110" />
        </span>
      </div>

      <div className="relative mt-8 rounded-lg border border-white/90 bg-white/78 p-4 shadow-soft backdrop-blur-xl transition duration-700 group-hover:-translate-y-1 group-hover:scale-[1.025]">
        <div className="mb-4 flex items-center gap-2">
          <span className="size-2 rounded-full bg-rose-300" />
          <span className="size-2 rounded-full bg-amber-300" />
          <span className="size-2 rounded-full bg-emerald-300" />
        </div>

        <div className="grid grid-cols-[1.2fr_0.8fr] gap-3">
          <div className="space-y-2">
            <div className="h-3 rounded-full bg-slate-900/80" />
            <div className="h-2.5 w-5/6 rounded-full bg-sky-300/80" />
            <div className="h-2.5 w-2/3 rounded-full bg-violet-300/80" />
          </div>

          <div className="grid place-items-center rounded-lg bg-indigo-accent/10 p-3">
            <Icon className="size-10 text-indigo-accent" />
          </div>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2">
          <span className="h-12 rounded-lg bg-cyan-100/90" />
          <span className="h-12 rounded-lg bg-violet-100/90" />
          <span className="h-12 rounded-lg bg-emerald-100/90" />
        </div>
      </div>

      <p className="absolute bottom-4 left-4 right-4 truncate text-sm font-semibold text-slate-700">
        {title}
      </p>
    </div>
  );
}

export function Projects() {
  const setGlowPosition = (event: PointerEvent<HTMLElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();

    const x = ((event.clientX - bounds.left) / bounds.width) * 100;
    const y = ((event.clientY - bounds.top) / bounds.height) * 100;

    event.currentTarget.style.setProperty("--glow-x", `${x}%`);
    event.currentTarget.style.setProperty("--glow-y", `${y}%`);
  };

  return (
    <AnimatedSection id="projects" direction="up">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Projects"
          title="AI, Data Science, analytics, and intelligent applications."
          description="A selection of projects spanning AI/ML, Generative AI, healthcare, education, behavioral analytics, and data-driven applications."
        />

        <div className="grid gap-5 lg:grid-cols-2">
          {projects.map((project, index) => {
            const tech = Array.isArray(project.tech) ? project.tech : [];
            const highlights = Array.isArray(project.highlights)
              ? project.highlights
              : [];

            return (
              <motion.article
                key={project.title}
                className="premium-card animated-border group rounded-lg p-4 transition duration-300"
                onPointerMove={setGlowPosition}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.18 }}
                transition={{
                  delay: index * 0.04,
                  duration: 0.55,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={{
                  y: -8,
                  boxShadow: "0 28px 90px rgba(79, 70, 229, 0.15)",
                }}
              >
                <ProjectVisual
                  type={project.visual}
                  title={project.title}
                  category={project.category}
                />

                <div className="p-2 pt-5">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <Badge tone="lavender">{project.category}</Badge>

                      <h3 className="mt-3 text-2xl font-semibold text-ink">
                        {project.title}
                      </h3>

                      {project.status && (
                        <span className="mt-2 inline-flex rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                          {project.status}
                        </span>
                      )}
                    </div>

                    <div className="flex gap-2">
                      {project.github && (
                        <Button asChild variant="outline" size="icon">
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`${project.title} GitHub`}
                          >
                            <Github />
                          </a>
                        </Button>
                      )}

                      {project.live && (
                        <Button asChild variant="glass" size="icon">
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`${project.title} live demo`}
                          >
                            <ExternalLink />
                          </a>
                        </Button>
                      )}
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-7 text-slate-600">
                    {project.description}
                  </p>

                  {tech.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {tech.map((item) => (
                        <span
                          key={item}
                          className="rounded-full border border-slate-200 bg-white/76 px-3 py-1.5 text-xs font-semibold text-slate-600 shadow-sm"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  )}

                  {highlights.length > 0 && (
                    <div className="mt-5 space-y-2">
                      {highlights.map((highlight) => (
                        <p
                          key={highlight}
                          className="flex gap-2 text-sm leading-6 text-slate-600"
                        >
                          <Sparkles className="mt-1 size-4 flex-none text-indigo-accent" />
                          {highlight}
                        </p>
                      ))}
                    </div>
                  )}

                  <div className="mt-6 flex flex-wrap gap-3">
                    {project.github && (
                      <Button asChild variant="outline" size="sm">
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <Github />
                          GitHub
                        </a>
                      </Button>
                    )}

                    {project.live && (
                      <Button asChild variant="glass" size="sm">
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noreferrer"
                        >
                          <ExternalLink />
                          Live Demo
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}