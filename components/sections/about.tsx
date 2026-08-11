"use client";

import { motion } from "framer-motion";
import { aboutHighlights, contact } from "@/data/portfolio";
import { AnimatedSection } from "@/components/animated-section";
import { SectionHeading } from "@/components/section-heading";

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <AnimatedSection>
          <SectionHeading
            eyebrow="About Me"
            title="Building with AI, Data & Purpose"
            description="A quick introduction to my technical interests and professional direction."
          />
        </AnimatedSection>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <AnimatedSection>
            <div className="space-y-6 text-muted-foreground">
              <p className="text-lg leading-8">
                I&apos;m <span className="font-medium text-foreground">{contact.name}</span>,
                a B.Tech Artificial Intelligence & Data Science undergraduate
                passionate about building intelligent, useful, and human-centered
                technology.
              </p>

              <p className="leading-8">
                My interests span Artificial Intelligence, Machine Learning,
                Generative AI, Data Science, Data Analytics, Natural Language
                Processing, and AI-powered applications.
              </p>

              <p className="leading-8">
                Alongside technical development, I&apos;m gaining practical
                experience in Business Analysis, requirement gathering,
                documentation, stakeholder communication, and software
                development life cycle practices.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid gap-4 sm:grid-cols-2">
            {aboutHighlights.map((highlight, index) => (
              <motion.div
                key={highlight}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className="rounded-2xl border border-border/60 bg-card/50 p-5 backdrop-blur-sm"
              >
                <div className="mb-4 h-2 w-10 rounded-full bg-primary/60" />
                <p className="text-sm leading-6 text-muted-foreground">
                  {highlight}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}