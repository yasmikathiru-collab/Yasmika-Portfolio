"use client";

import { motion } from "framer-motion";
import { Brain, CheckCircle2, Workflow } from "lucide-react";

import { AnimatedSection } from "@/components/animated-section";
import { SectionHeading } from "@/components/section-heading";
import { aboutHighlights } from "@/data/portfolio";

const focusAreas = [
  {
    title: "Artificial Intelligence",
    detail: "Building useful AI systems with clear product value.",
    Icon: Brain,
  },
  {
    title: "Automation",
    detail: "Creating workflows that reduce repetitive work.",
    Icon: Workflow,
  },
  {
    title: "Problem Solving",
    detail: "Turning real problems into maintainable software.",
    Icon: CheckCircle2,
  },
];

export function About() {
  return (
    <AnimatedSection id="about" direction="up">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About"
          title="AI systems built for real use."
          description="I focus on AI, automation, computer vision, and full-stack engineering."
        />

        <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div
            className="premium-card rounded-lg p-6 sm:p-8"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.28 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-lg leading-9 text-slate-700">
              I build practical AI and full-stack solutions for real-world
              problems, with a focus on computer vision, agentic AI, automation,
              REST APIs, and deployable ML applications.
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {aboutHighlights.map((item, index) => (
                <motion.div
                  key={item}
                  className="flex gap-3 rounded-lg border border-slate-200/80 bg-white/70 p-4 transition duration-300 hover:-translate-y-0.5 hover:border-indigo-accent/20 hover:bg-white"
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ delay: index * 0.04, duration: 0.45 }}
                >
                  <CheckCircle2 className="mt-0.5 size-5 flex-none text-emerald-500" />
                  <p className="text-sm leading-6 text-slate-600">{item}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {focusAreas.map(({ title, detail, Icon }, index) => (
              <motion.div
                key={title}
                className="premium-card group rounded-lg p-5 transition duration-300 hover:-translate-y-1 hover:shadow-lift"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ delay: index * 0.07, duration: 0.5 }}
              >
                <span className="mb-4 grid size-11 place-items-center rounded-full bg-indigo-accent/10 text-indigo-accent transition duration-300 group-hover:bg-indigo-accent group-hover:text-white">
                  <Icon className="size-5 transition duration-300 group-hover:scale-110" />
                </span>
                <h3 className="text-base font-semibold text-ink">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
