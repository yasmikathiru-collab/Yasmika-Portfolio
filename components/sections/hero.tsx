"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";

import {
  contact,
  designations,
  heroStats,
} from "@/data/portfolio";

import { AnimatedSection } from "@/components/animated-section";
import { AnimatedCounter } from "@/components/animated-counter";
import { MagneticButton } from "@/components/magnetic-button";

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24"
    >
      <div className="mx-auto w-full max-w-6xl px-6 py-20">
        <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <AnimatedSection>
            <div>
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-sm font-medium uppercase tracking-[0.25em] text-primary"
              >
                Hello, I&apos;m
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 }}
                className="mt-4 text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl"
              >
                Yasmika
                <span className="text-primary"> T.</span>
              </motion.h1>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.25 }}
                className="mt-6 min-h-8 text-lg text-muted-foreground sm:text-xl"
              >
                <span>{designations[0]}</span>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.35 }}
                className="mt-6 max-w-2xl text-base leading-8 text-muted-foreground sm:text-lg"
              >
                B.Tech Artificial Intelligence & Data Science undergraduate
                passionate about AI/ML, Generative AI, Data Analytics,
                intelligent applications, and solving real-world problems
                through technology.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.45 }}
                className="mt-8 flex flex-wrap gap-3"
              >
                <MagneticButton>
                  <Link
                    href="#projects"
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
                  >
                    View My Work
                    <ArrowUpRight size={16} />
                  </Link>
                </MagneticButton>

                <MagneticButton>
                  <a
                    href={contact.resume}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-5 py-3 text-sm font-medium backdrop-blur-sm transition-colors hover:border-primary/40"
                  >
                    View Resume
                    <ArrowUpRight size={16} />
                  </a>
                </MagneticButton>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.7, delay: 0.55 }}
                className="mt-8 flex items-center gap-4"
              >
                <a
                  href={contact.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                  className="rounded-full border border-border p-3 text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                >
                  <Github size={18} />
                </a>

                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="rounded-full border border-border p-3 text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                >
                  <Linkedin size={18} />
                </a>

                <a
                  href={`mailto:${contact.email}`}
                  aria-label="Email"
                  className="rounded-full border border-border p-3 text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
                >
                  <Mail size={18} />
                </a>
              </motion.div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.15}>
            <div className="relative mx-auto w-full max-w-md">
              <div className="absolute -inset-8 rounded-full bg-primary/10 blur-3xl" />

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="relative overflow-hidden rounded-[2rem] border border-border/70 bg-card/50 p-3 shadow-2xl backdrop-blur-sm"
              >
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-muted">
                  <Image
                    src={contact.profileImage}
                    alt="Yasmika T"
                    fill
                    priority
                    sizes="(max-width: 1024px) 80vw, 420px"
                    className="object-cover"
                  />
                </div>
              </motion.div>
            </div>
          </AnimatedSection>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.65 }}
          className="mt-20 grid grid-cols-1 divide-y divide-border/60 overflow-hidden rounded-2xl border border-border/60 bg-card/30 sm:grid-cols-3 sm:divide-x sm:divide-y-0"
        >
          {heroStats.map((stat) => (
            <div key={stat.label} className="px-6 py-7 text-center">
              <div className="text-3xl font-bold tracking-tight">
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                />
              </div>
              <p className="mt-1 text-sm text-muted-foreground">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>

        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.9 }}
          className="mx-auto mt-12 flex w-fit flex-col items-center gap-2 text-xs text-muted-foreground"
        >
          Scroll to explore
          <ArrowDown size={14} className="animate-bounce" />
        </motion.a>
      </div>
    </section>
  );
}