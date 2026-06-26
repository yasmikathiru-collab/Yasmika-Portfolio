"use client";

import {
  Bot,
  Camera,
  ExternalLink,
  Github,
  HeartPulse,
  MailCheck,
  ShoppingCart,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { motion } from "framer-motion";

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
};

function ProjectVisual({
  type,
  title,
  category,
}: {
  type: string;
  title: string;
  category: string;
}) {
  const Icon = visualIcons[type] ?? Sparkles;

  return (
    <div className="relative h-56 overflow-hidden rounded-lg border border-white/80 bg-[linear-gradient(135deg,rgba(255,255,255,0.9),rgba(224,242,254,0.72),rgba(238,242,255,0.88))] p-4">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.06)_1px,transparent_1px)] bg-[size:34px_34px] opacity-45" />
      <div className="relative flex items-center justify-between">
        <Badge tone="blue">{category}</Badge>
        <span className="grid size-10 place-items-center rounded-full bg-white/86 text-indigo-accent shadow-soft">
          <Icon className="size-5" />
        </span>
      </div>

      <div className="relative mt-8 rounded-lg border border-white/90 bg-white/78 p-4 shadow-soft backdrop-blur-xl">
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
  return (
    <AnimatedSection id="projects" direction="up">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Projects"
          title="AI, automation, and full-stack projects built around real use cases."
          description="Each project is shaped around a concrete problem: monitoring, emergency response, workflow automation, recommendation systems, or clinical prediction."
        />

        <div className="grid gap-5 lg:grid-cols-2">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              className="group rounded-lg border border-white/80 bg-white/72 p-4 shadow-soft backdrop-blur-2xl"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ delay: index * 0.04, duration: 0.55 }}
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
                  </div>
                  <div className="flex gap-2">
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
                    <Button asChild variant="glass" size="icon">
                      <a href={project.live} aria-label={`${project.title} demo`}>
                        <ExternalLink />
                      </a>
                    </Button>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-7 text-slate-600">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-slate-200 bg-white/76 px-3 py-1.5 text-xs font-semibold text-slate-600"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-5 space-y-2">
                  {project.highlights.map((highlight) => (
                    <p
                      key={highlight}
                      className="flex gap-2 text-sm leading-6 text-slate-600"
                    >
                      <Sparkles className="mt-1 size-4 flex-none text-indigo-accent" />
                      {highlight}
                    </p>
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <Button asChild variant="outline" size="sm">
                    <a href={project.github} target="_blank" rel="noreferrer">
                      <Github />
                      GitHub
                    </a>
                  </Button>
                  <Button asChild variant="glass" size="sm">
                    <a href={project.live}>
                      <ExternalLink />
                      Live Demo
                    </a>
                  </Button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
