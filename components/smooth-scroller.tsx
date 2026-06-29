"use client";

import Lenis from "lenis";
import { useEffect } from "react";

export function SmoothScroller() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (reduceMotion.matches) {
      return;
    }

    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (value) => Math.min(1, 1.001 - Math.pow(2, -10 * value)),
      anchors: {
        offset: -88,
      },
      smoothWheel: true,
      touchMultiplier: 1.15,
    });

    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };

    frame = requestAnimationFrame(raf);

    if (window.location.hash) {
      requestAnimationFrame(() => {
        lenis.scrollTo(window.location.hash, {
          force: true,
          immediate: true,
          offset: -88,
        });
        window.dispatchEvent(new Event("scroll"));
      });
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);

  return null;
}
