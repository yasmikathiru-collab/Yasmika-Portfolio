"use client";

import { Eye, Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import { contact, navItems } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-4 z-40 px-4 sm:top-7">
      <nav
        className={cn(
          "mx-auto flex max-w-6xl items-center justify-between rounded-[1.35rem] border border-slate-950 px-4 py-3 transition-all duration-300 sm:px-7",
          scrolled
            ? "bg-white/94 shadow-[0_8px_0_#111] backdrop-blur-2xl"
            : "bg-white/90 shadow-[0_6px_0_#111] backdrop-blur-xl",
        )}
        aria-label="Primary navigation"
      >
        <Link
          href="#home"
          className="flex items-center gap-3 text-sm font-bold text-ink"
          onClick={() => setOpen(false)}
        >
          <span className="grid size-9 place-items-center rounded-full bg-ink text-xs text-white">
            VN
          </span>
          Vignesh N
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-lg px-5 py-2 text-sm font-extrabold uppercase text-slate-950 transition hover:bg-slate-100",
                item.href === "#home" && "bg-sky-100 text-indigo-accent hover:bg-sky-100",
              )}
            >
              {item.label}
            </Link>
          ))}
        </div>

        <a
          href={contact.resume}
          target="_blank"
          rel="noreferrer"
          className="hidden items-center gap-2 rounded-lg bg-black px-6 py-2 text-sm font-extrabold uppercase text-white transition hover:-translate-y-0.5 hover:bg-slate-900 md:inline-flex"
        >
          Resume
          <Eye className="size-4" />
        </a>

        <button
          type="button"
          className="grid size-10 place-items-center rounded-full border border-slate-950 bg-white text-ink md:hidden"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {open ? (
        <div className="mx-auto mt-3 max-w-6xl rounded-[1.25rem] border border-slate-950 bg-white p-3 shadow-[0_5px_0_#111] md:hidden">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "block rounded-lg px-4 py-3 text-sm font-extrabold uppercase text-slate-950 hover:bg-slate-100",
                item.href === "#home" && "bg-sky-100 text-indigo-accent hover:bg-sky-100",
              )}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <a
            href={contact.resume}
            target="_blank"
            rel="noreferrer"
            className="mt-2 flex items-center justify-center gap-2 rounded-lg bg-black px-4 py-3 text-sm font-extrabold uppercase text-white"
            onClick={() => setOpen(false)}
          >
            Resume
            <Eye className="size-4" />
          </a>
        </div>
      ) : null}
    </header>
  );
}
