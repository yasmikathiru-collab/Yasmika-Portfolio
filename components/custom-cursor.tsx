"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

const interactiveSelector =
  'a, button, input, textarea, select, [role="button"], [data-cursor="interactive"]';

export function CustomCursor() {
  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const ringX = useSpring(mouseX, { stiffness: 420, damping: 34, mass: 0.35 });
  const ringY = useSpring(mouseY, { stiffness: 420, damping: 34, mass: 0.35 });
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);

  const ringSize = active ? 54 : 34;
  const dotSize = active ? 6 : 8;
  const ringLeft = useTransform(ringX, (value) => value - ringSize / 2);
  const ringTop = useTransform(ringY, (value) => value - ringSize / 2);
  const dotLeft = useTransform(mouseX, (value) => value - dotSize / 2);
  const dotTop = useTransform(mouseY, (value) => value - dotSize / 2);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!finePointer.matches || reduceMotion.matches) {
      return;
    }

    const onPointerMove = (event: PointerEvent) => {
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
      setVisible(true);
      setActive(Boolean((event.target as Element | null)?.closest(interactiveSelector)));
    };

    const onPointerLeave = () => setVisible(false);

    document.documentElement.classList.add("has-custom-cursor");
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
    };
  }, [mouseX, mouseY]);

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[80] hidden rounded-full border border-indigo-accent/55 bg-white/10 mix-blend-multiply backdrop-blur-[1px] md:block"
        animate={{
          width: ringSize,
          height: ringSize,
          opacity: visible ? 1 : 0,
          scale: active ? 1 : 0.92,
        }}
        transition={{ duration: 0.22, ease: "easeOut" }}
        style={{ x: ringLeft, y: ringTop }}
      />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[81] hidden rounded-full bg-indigo-accent md:block"
        animate={{
          width: dotSize,
          height: dotSize,
          opacity: visible ? 1 : 0,
        }}
        transition={{ duration: 0.18, ease: "easeOut" }}
        style={{ x: dotLeft, y: dotTop }}
      />
    </>
  );
}
