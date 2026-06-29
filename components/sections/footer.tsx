"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail } from "lucide-react";

import { contact } from "@/data/portfolio";

export function Footer() {
  return (
    <motion.footer
      className="relative border-t border-white/80 bg-white/70 px-4 py-8 shadow-[0_-14px_60px_rgba(15,23,42,0.04)] backdrop-blur-2xl sm:px-6 lg:px-8"
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-4 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between">
        <p>2026 Vignesh N. All rights reserved.</p>
        <div className="flex items-center gap-2">
          <a
            href={contact.github}
            target="_blank"
            rel="noreferrer"
            className="grid size-9 place-items-center rounded-full border border-slate-200 bg-white/78 text-slate-600 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-indigo-accent/40 hover:text-indigo-accent hover:shadow-soft"
            aria-label="GitHub"
          >
            <Github className="size-4" />
          </a>
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noreferrer"
            className="grid size-9 place-items-center rounded-full border border-slate-200 bg-white/78 text-slate-600 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-indigo-accent/40 hover:text-indigo-accent hover:shadow-soft"
            aria-label="LinkedIn"
          >
            <Linkedin className="size-4" />
          </a>
          <a
            href={`mailto:${contact.email}`}
            className="grid size-9 place-items-center rounded-full border border-slate-200 bg-white/78 text-slate-600 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-indigo-accent/40 hover:text-indigo-accent hover:shadow-soft"
            aria-label="Email"
          >
            <Mail className="size-4" />
          </a>
        </div>
      </div>
    </motion.footer>
  );
}
