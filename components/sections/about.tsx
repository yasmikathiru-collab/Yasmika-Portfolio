import { Brain, CheckCircle2, Workflow } from "lucide-react";

import { AnimatedSection } from "@/components/animated-section";
import { SectionHeading } from "@/components/section-heading";
import { aboutHighlights } from "@/data/portfolio";

const focusAreas = [
  {
    title: "Artificial Intelligence",
    detail: "Building intelligent systems that connect models, workflows, and real product constraints.",
    Icon: Brain,
  },
  {
    title: "Automation",
    detail: "Designing AI-assisted pipelines that reduce repetitive work and improve operational speed.",
    Icon: Workflow,
  },
  {
    title: "Problem Solving",
    detail: "Turning real industrial problems into practical, maintainable software solutions.",
    Icon: CheckCircle2,
  },
];

export function About() {
  return (
    <AnimatedSection id="about" direction="up">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About"
          title="AI systems with practical engineering judgment."
          description="I work at the intersection of artificial intelligence, computer vision, machine learning, automation, backend engineering, and product-focused problem solving."
        />

        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-lg border border-white/80 bg-white/72 p-6 shadow-glass backdrop-blur-2xl sm:p-8">
            <p className="text-lg leading-9 text-slate-700">
              I am a motivated Artificial Intelligence and Data Science student
              passionate about addressing real-world challenges through
              intelligent systems and data-driven insights. My work is focused
              on production-ready AI systems, not just experimental notebooks:
              computer vision pipelines, agentic AI workflows, automation
              systems, REST API integrations, and deployable ML applications.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {aboutHighlights.map((item) => (
                <div
                  key={item}
                  className="flex gap-3 rounded-lg border border-slate-200/80 bg-white/70 p-4"
                >
                  <CheckCircle2 className="mt-0.5 size-5 flex-none text-emerald-500" />
                  <p className="text-sm leading-6 text-slate-600">{item}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {focusAreas.map(({ title, detail, Icon }) => (
              <div
                key={title}
                className="rounded-lg border border-white/80 bg-white/68 p-5 shadow-soft backdrop-blur-xl"
              >
                <Icon className="mb-4 size-6 text-indigo-accent" />
                <h3 className="text-base font-semibold text-ink">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
