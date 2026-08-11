"use client";

import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  ArrowUpRight,
} from "lucide-react";

import { contact } from "@/data/portfolio";
import { AnimatedSection } from "@/components/animated-section";
import { SectionHeading } from "@/components/section-heading";

export function Contact() {
  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <AnimatedSection>
          <SectionHeading
            eyebrow="Contact"
            title="Let's Build Something Meaningful"
            description="Have an opportunity, project idea, or simply want to connect? Feel free to reach out."
          />
        </AnimatedSection>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-2xl border border-border/60 bg-card/50 p-7 backdrop-blur-sm sm:p-9"
          >
            <h3 className="text-xl font-semibold">Get in touch</h3>

            <p className="mt-3 leading-7 text-muted-foreground">
              I&apos;m open to opportunities related to AI, Data Science,
              Data Analytics, Business Analysis, and intelligent software
              applications.
            </p>

            <div className="mt-8 space-y-5">
              <a
                href={`mailto:${contact.email}`}
                className="flex items-center gap-4 text-sm transition-colors hover:text-primary"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Mail size={18} />
                </span>
                {contact.email}
              </a>

              <a
                href={`tel:${contact.phone}`}
                className="flex items-center gap-4 text-sm transition-colors hover:text-primary"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Phone size={18} />
                </span>
                {contact.phone}
              </a>

              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <MapPin size={18} />
                </span>
                {contact.location}
              </div>
            </div>

            <div className="mt-8 flex gap-3">
              <a
                href={contact.github}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-border p-3 text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                aria-label="GitHub"
              >
                <Github size={18} />
              </a>

              <a
                href={contact.linkedin}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-border p-3 text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="flex flex-col justify-center rounded-2xl border border-primary/20 bg-primary/[0.03] p-7 sm:p-9"
          >
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
              Open to opportunities
            </p>

            <h3 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
              Let&apos;s connect.
            </h3>

            <p className="mt-5 max-w-lg leading-7 text-muted-foreground">
              Whether it&apos;s an internship, entry-level opportunity,
              collaborative project, or AI/Data Science idea, I&apos;d be happy
              to hear from you.
            </p>

            <div className="mt-8">
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                Email Me
                <ArrowUpRight size={16} />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}