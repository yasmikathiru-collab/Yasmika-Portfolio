import { Github, Linkedin, Mail } from "lucide-react";

import { contact } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="relative border-t border-slate-200 bg-white px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between">
        <p>2026 Vignesh N. All rights reserved.</p>
        <div className="flex items-center gap-2">
          <a
            href={contact.github}
            target="_blank"
            rel="noreferrer"
            className="grid size-9 place-items-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:border-slate-900 hover:text-slate-950"
            aria-label="GitHub"
          >
            <Github className="size-4" />
          </a>
          <a
            href={contact.linkedin}
            target="_blank"
            rel="noreferrer"
            className="grid size-9 place-items-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:border-slate-900 hover:text-slate-950"
            aria-label="LinkedIn"
          >
            <Linkedin className="size-4" />
          </a>
          <a
            href={`mailto:${contact.email}`}
            className="grid size-9 place-items-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:border-slate-900 hover:text-slate-950"
            aria-label="Email"
          >
            <Mail className="size-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
