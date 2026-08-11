"use client";

import { motion } from "framer-motion";
import { BriefcaseBusiness } from "lucide-react";
import { experiences } from "@/data/portfolio";
import { AnimatedSection } from "@/components/animated-section";
import { SectionHeading } from "@/components/section-heading";

export function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <AnimatedSection>
          <SectionHeading
            eyebrow="Experience"
            title="Where I've Worked"
            description="My industry experience across Business Analysis, Data Science, and Generative AI."
          />
        </AnimatedSection>

        <div className="relative mt-14">
          <div className="absolute left-4 top-0 hidden h-full w-px bg-border md:block" />

          <div className="space-y-10">
            {experiences.map((experience, index) => (
              <motion.article
                key={`${experience.company}-${experience.role}`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative md:pl-14"
              >
                <div className="absolute left-0 top-1 hidden h-9 w-9 items-center justify-center rounded-full border border-border bg-background text-primary md:flex">
                  <BriefcaseBusiness size={16} />
                </div>

                <div className="rounded-2xl border border-border/60 bg-card/50 p-6 backdrop-blur-sm sm:p-8">
                  <div className="flex flex-col justify-between gap-3 md:flex-row">
                    <div>
                      <p className="text-sm font-medium text-primary">
                        {experience.company}
                      </p>
                      <h3 className="mt-1 text-xl font-semibold">
                        {experience.role}
                      </h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {experience.location}
                      </p>
                    </div>

                    <span className="text-sm text-muted-foreground">
                      {experience.period}
                    </span>
                  </div>

                  <p className="mt-5 leading-7 text-muted-foreground">
                    {experience.summary}
                  </p>

                  <ul className="mt-6 space-y-3">
                    {experience.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex gap-3 text-sm leading-6 text-muted-foreground"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}