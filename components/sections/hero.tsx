"use client";

import {
  ArrowUpRight,
  BrainCircuit,
  Camera,
  ChevronDown,
  Eye,
  Github,
  Linkedin,
  Mail,
  Sparkles,
} from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import type { Variants } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import { MagneticButton } from "@/components/magnetic-button";
import { Button } from "@/components/ui/button";
import { contact, designations } from "@/data/portfolio";

const heroContainer: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.08,
    },
  },
};

const heroItem: Variants = {
  hidden: { opacity: 0, y: 18, scale: 0.985 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.58, ease: [0.22, 1, 0.36, 1] },
  },
};

function TypingDesignation() {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);
  const current = designations[index];

  useEffect(() => {
    const finishedTyping = text === current && !deleting;
    const finishedDeleting = text === "" && deleting;
    const delay = finishedTyping ? 1200 : deleting ? 34 : 54;

    const timeout = window.setTimeout(() => {
      if (finishedTyping) {
        setDeleting(true);
        return;
      }

      if (finishedDeleting) {
        setDeleting(false);
        setIndex((value) => (value + 1) % designations.length);
        return;
      }

      setText((value) =>
        deleting
          ? current.slice(0, Math.max(value.length - 1, 0))
          : current.slice(0, value.length + 1),
      );
    }, delay);

    return () => window.clearTimeout(timeout);
  }, [current, deleting, text]);

  return (
    <span className="inline-flex min-h-10 items-center text-balance text-slate-950">
      {text}
      <span className="ml-1 h-7 w-px animate-pulse bg-indigo-accent" />
    </span>
  );
}

function HangingIdCard() {
  const reduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const cardY = useTransform(scrollY, [0, 640], [0, -24]);

  return (
    <motion.div
      className="group relative mx-auto h-[420px] w-full max-w-[310px] sm:h-[455px] sm:max-w-[335px]"
      style={{ y: cardY }}
      initial={{ opacity: 0, y: 18, rotate: -1 }}
      animate={{ opacity: 1, y: 0, rotate: reduceMotion ? 0 : [-0.8, 0.7, -0.5] }}
      whileHover={reduceMotion ? undefined : { scale: 1.018 }}
      transition={{
        opacity: { duration: 0.65 },
        y: { duration: 0.7 },
        rotate: reduceMotion
          ? { duration: 0 }
          : { duration: 6.5, repeat: Infinity, ease: "easeInOut" },
      }}
    >
      <div className="absolute left-1/2 top-[-102px] h-36 w-7 -translate-x-1/2 rounded-b-2xl bg-slate-950 shadow-soft sm:top-[-116px] sm:h-44" />
      <div className="absolute left-1/2 top-6 z-10 h-11 w-24 -translate-x-1/2 rounded-2xl border-[9px] border-slate-950 bg-slate-900 shadow-soft">
        <span className="mx-auto mt-2 block h-2.5 w-16 rounded-full bg-white/20" />
      </div>

      <div className="animated-border absolute inset-x-5 top-8 overflow-hidden rounded-[1.75rem] border-[9px] border-slate-950 bg-[linear-gradient(145deg,#f8fbff_0%,#dff7ff_34%,#e8e7ff_68%,#f7fbff_100%)] p-3.5 shadow-[0_30px_90px_rgba(15,23,42,0.2)] transition-shadow duration-500 group-hover:shadow-[0_34px_110px_rgba(79,70,229,0.22)] sm:inset-x-0 sm:top-12 sm:p-4">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_16%,rgba(14,165,233,0.22),transparent_28%),radial-gradient(circle_at_80%_76%,rgba(79,70,229,0.16),transparent_30%)]" />
        <div className="relative rounded-[1.35rem] border border-white/75 bg-white/44 p-3 shadow-soft backdrop-blur-xl">
          <div className="relative mx-auto aspect-square w-full max-w-[170px] overflow-hidden rounded-[1.2rem] bg-white/60 shadow-[0_0_0_1px_rgba(255,255,255,0.8),0_18px_50px_rgba(79,70,229,0.16)] sm:max-w-[185px]">
            <Image
              src="/images/vignesh-blazer.png"
              alt="Vignesh N professional portrait"
              fill
              priority
              sizes="190px"
              className="object-cover object-[center_16%] transition duration-700 ease-out group-hover:scale-[1.045]"
            />
          </div>
        </div>

        <div className="relative mt-6 text-slate-950">
          <p className="text-xs font-extrabold uppercase tracking-normal text-indigo-accent sm:text-sm">
            AI Engineering
          </p>
          <h2 className="mt-2 text-3xl font-extrabold uppercase leading-[0.98] tracking-normal text-slate-950 sm:text-4xl">
            Intelligent
            <br />
            Systems
          </h2>
          <div className="mt-5 grid grid-cols-2 gap-2 text-[0.68rem] font-extrabold uppercase text-slate-800 sm:text-xs">
            <span className="inline-flex items-center justify-center gap-1.5 rounded-full border border-sky-200 bg-white/80 px-2.5 py-2 text-center">
              <Camera className="size-3.5 text-sky-600" />
              Vision AI
            </span>
            <span className="inline-flex items-center justify-center gap-1.5 rounded-full border border-indigo-200 bg-white/80 px-2.5 py-2 text-center">
              <BrainCircuit className="size-3.5 text-indigo-accent" />
              Agents
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative isolate mx-auto flex min-h-screen max-w-7xl items-center overflow-hidden px-4 pb-14 pt-32 sm:px-6 sm:pt-36 lg:px-8"
    >
      <div className="absolute left-[55%] top-24 -z-10 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-sky-200/30 blur-3xl" />
      <div className="absolute right-6 top-40 -z-10 h-[26rem] w-[26rem] rounded-full bg-indigo-200/24 blur-3xl" />
      <div className="absolute inset-x-6 bottom-12 -z-10 h-44 rounded-[3rem] bg-white/30 blur-3xl" />

      <div className="grid w-full items-center gap-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(340px,0.92fr)] xl:gap-10">
        <motion.div
          variants={heroContainer}
          initial="hidden"
          animate="show"
          className="relative z-10"
        >
          <motion.div variants={heroItem} className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/85 px-4 py-2 text-xs font-extrabold uppercase text-slate-950 shadow-soft backdrop-blur-xl">
            <Sparkles className="size-4 text-indigo-accent" />
            AI Portfolio
          </motion.div>

          <motion.p variants={heroItem} className="mt-10 text-xl font-semibold tracking-normal text-slate-600 sm:text-2xl">
            Hello, I&apos;m
          </motion.p>

          <motion.h1 variants={heroItem} className="mt-3 max-w-full whitespace-nowrap text-[clamp(3.15rem,5.8vw,5.9rem)] font-black uppercase leading-none tracking-normal text-slate-950">
            Vignesh N
          </motion.h1>

          <motion.div variants={heroItem} className="mt-6 max-w-2xl text-3xl font-extrabold tracking-normal sm:text-4xl">
            <TypingDesignation />
          </motion.div>

          <motion.p variants={heroItem} className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
            Building production-ready AI systems across computer vision,
            agentic AI, intelligent automation, and full-stack AI applications.
          </motion.p>

          <motion.div variants={heroItem} className="mt-8 flex flex-wrap items-center gap-4">
            <MagneticButton>
              <Button asChild size="lg">
                <Link href="#projects">
                  View Projects
                  <ArrowUpRight />
                </Link>
              </Button>
            </MagneticButton>
            <MagneticButton>
              <Button asChild size="lg" variant="outline">
                <a href={contact.resume} target="_blank" rel="noreferrer">
                  View Resume
                  <Eye />
                </a>
              </Button>
            </MagneticButton>
          </motion.div>

          <motion.div variants={heroItem} className="mt-9 flex items-center gap-5">
            <a
              href={contact.github}
              target="_blank"
              rel="noreferrer"
              className="grid size-12 place-items-center rounded-full border border-slate-200 bg-white/82 text-slate-950 shadow-soft backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-indigo-accent/40 hover:text-indigo-accent hover:shadow-lift"
              aria-label="GitHub"
            >
              <Github className="size-6" />
            </a>
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noreferrer"
              className="grid size-12 place-items-center rounded-full border border-slate-200 bg-white/82 text-slate-950 shadow-soft backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-indigo-accent/40 hover:text-indigo-accent hover:shadow-lift"
              aria-label="LinkedIn"
            >
              <Linkedin className="size-6" />
            </a>
            <a
              href={`mailto:${contact.email}`}
              className="grid size-12 place-items-center rounded-full border border-slate-200 bg-white/82 text-slate-950 shadow-soft backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-indigo-accent/40 hover:text-indigo-accent hover:shadow-lift"
              aria-label="Email"
            >
              <Mail className="size-6" />
            </a>
          </motion.div>
        </motion.div>

        <div className="relative z-20 lg:pt-10">
          <HangingIdCard />
        </div>
      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to about section"
        className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 place-items-center rounded-full border border-white/80 bg-white/70 p-2 text-slate-600 shadow-soft backdrop-blur-xl transition hover:-translate-y-0.5 hover:text-indigo-accent sm:grid"
        initial={{ opacity: 0, y: -4 }}
        animate={{ opacity: 1, y: reduceMotion ? 0 : [0, 7, 0] }}
        transition={{
          opacity: { delay: 1.2, duration: 0.5 },
          y: reduceMotion
            ? { duration: 0 }
            : { duration: 1.8, repeat: Infinity, ease: "easeInOut" },
        }}
      >
        <ChevronDown className="size-5" />
      </motion.a>
    </section>
  );
}
