"use client";

import { motion } from "framer-motion";
import { BriefcaseBusiness, MapPin } from "lucide-react";

import { AnimatedSection } from "@/components/animated-section";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { experiences } from "@/data/portfolio";

export function Experience() {
  return (
    <AnimatedSection id="experience" direction="right">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Internship experience across AI automation and MERN development."
          description="Hands-on work building intelligent automation systems, computer vision ideas, AI agents, REST APIs, and responsive full-stack applications."
        />

        <div className="relative mx-auto max-w-4xl">
          <div className="relative">
            <motion.div
              className="absolute left-4 top-0 hidden w-px origin-top bg-gradient-to-b from-sky-200 via-violet-200 to-cyan-200 sm:block"
              initial={{ scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
              style={{ height: "100%" }}
            />
            <div className="space-y-6">
              {experiences.map((experience, index) => (
                <motion.article
                  key={experience.company}
                  className="premium-card relative rounded-lg p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lift sm:ml-14"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ delay: index * 0.08, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="absolute -left-[4.45rem] top-7 hidden size-9 place-items-center rounded-full border border-white bg-white text-indigo-accent shadow-soft sm:grid">
                    <BriefcaseBusiness className="size-5" />
                  </span>

                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <Badge tone="cyan">{experience.period}</Badge>
                      <h3 className="mt-4 text-2xl font-semibold text-ink">
                        {experience.role}
                      </h3>
                      <p className="mt-1 text-base font-semibold text-slate-600">
                        {experience.company}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-2 text-sm font-medium text-muted">
                      <MapPin className="size-4" />
                      {experience.location}
                    </span>
                  </div>

                  <p className="mt-5 text-sm leading-7 text-slate-600">
                    {experience.summary}
                  </p>

                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {experience.highlights.map((highlight) => (
                      <div
                        key={highlight}
                        className="rounded-lg border border-slate-200/80 bg-white/64 p-4 text-sm leading-6 text-slate-600 transition duration-300 hover:border-indigo-accent/20 hover:bg-white"
                      >
                        {highlight}
                      </div>
                    ))}
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AnimatedSection>
  );
}
