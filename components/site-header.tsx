"use client";

import { Eye, Menu, X } from "lucide-react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

import { contact, navItems } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeHref, setActiveHref] = useState("#home");
  const { scrollY } = useScroll();

  const updateHeaderState = useCallback(() => {
    const currentScroll = window.scrollY;
    const activationLine =
      currentScroll + Math.min(360, window.innerHeight * 0.38);
    const pageBottom =
      window.innerHeight + currentScroll >=
      document.documentElement.scrollHeight - 4;

    setScrolled(currentScroll > 16);

    if (pageBottom) {
      setActiveHref(navItems[navItems.length - 1]?.href ?? "#home");
      return;
    }

    const activeItem = navItems.reduce((current, item) => {
      const section = document.querySelector(item.href);

      if (!section) {
        return current;
      }

      const sectionTop =
        section.getBoundingClientRect().top + window.scrollY;

      return sectionTop <= activationLine ? item.href : current;
    }, "#home");

    setActiveHref(activeItem);
  }, []);

  useMotionValueEvent(scrollY, "change", updateHeaderState);

  useEffect(() => {
    updateHeaderState();
    const frame = requestAnimationFrame(updateHeaderState);
    const timeout = window.setTimeout(updateHeaderState, 160);

    window.addEventListener("resize", updateHeaderState);
    window.addEventListener("hashchange", updateHeaderState);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timeout);
      window.removeEventListener("resize", updateHeaderState);
      window.removeEventListener("hashchange", updateHeaderState);
    };
  }, [updateHeaderState]);

  return (
    <header className="fixed inset-x-0 top-4 z-40 px-4 sm:top-7">
      <nav
        className={cn(
          "mx-auto flex max-w-6xl items-center justify-between rounded-[1.2rem] border px-4 transition-all duration-300 sm:px-5 lg:px-6",
          scrolled
            ? "border-white/70 bg-white/86 py-2 shadow-[0_16px_55px_rgba(15,23,42,0.13)] backdrop-blur-2xl"
            : "border-white/80 bg-white/72 py-3 shadow-glass backdrop-blur-xl",
        )}
        aria-label="Primary navigation"
      >
        <Link
          href="#home"
          className="group flex items-center gap-3 text-sm font-bold text-ink"
          onClick={() => setOpen(false)}
        >
          <span className="grid size-9 place-items-center rounded-full bg-ink text-xs text-white shadow-soft transition-transform duration-300 group-hover:scale-105">
            VN
          </span>
          Vignesh N
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              data-active={activeHref === item.href}
              className={cn(
                "magnetic-link rounded-full px-3 py-2 text-xs font-extrabold uppercase text-slate-700 transition duration-300 hover:bg-white/70 hover:text-slate-950 lg:px-4",
                activeHref === item.href &&
                  "bg-sky-50 text-indigo-accent shadow-[inset_0_0_0_1px_rgba(79,70,229,0.08)]",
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
          className="hidden items-center gap-2 rounded-full bg-black px-5 py-2 text-xs font-extrabold uppercase text-white shadow-soft transition duration-300 hover:-translate-y-0.5 hover:bg-slate-900 hover:shadow-lift lg:inline-flex"
        >
          Resume
          <Eye className="size-4" />
        </a>

        <button
          type="button"
          className="grid size-10 place-items-center rounded-full border border-slate-200 bg-white/80 text-ink shadow-soft backdrop-blur-xl transition hover:border-indigo-accent/40 lg:hidden"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-3 max-w-6xl rounded-[1.1rem] border border-white/80 bg-white/86 p-3 shadow-glass backdrop-blur-2xl lg:hidden"
          >
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "block rounded-xl px-4 py-3 text-sm font-extrabold uppercase text-slate-700 transition hover:bg-white hover:text-slate-950",
                  activeHref === item.href && "bg-sky-50 text-indigo-accent",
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
              className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-black px-4 py-3 text-sm font-extrabold uppercase text-white"
              onClick={() => setOpen(false)}
            >
              Resume
              <Eye className="size-4" />
            </a>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
