"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type AnimatedSectionProps = {
  children: ReactNode;
  className?: string;
  id?: string;
  direction?: "up" | "left" | "right";
};

const offset = {
  up: { x: 0, y: 16 },
  left: { x: -14, y: 0 },
  right: { x: 14, y: 0 },
};

export function AnimatedSection({
  children,
  className,
  id,
  direction = "up",
}: AnimatedSectionProps) {
  const reduceMotion = useReducedMotion();
  const initial = reduceMotion ? { opacity: 1, x: 0, y: 0 } : offset[direction];

  return (
    <motion.section
      id={id}
      className={cn("relative scroll-mt-24 py-16 sm:py-20", className)}
      initial={{
        opacity: reduceMotion ? 1 : 0,
        scale: reduceMotion ? 1 : 0.985,
        filter: reduceMotion ? "none" : "blur(6px)",
        ...initial,
      }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.section>
  );
}
