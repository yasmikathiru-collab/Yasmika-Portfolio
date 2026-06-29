"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import type { ReactNode } from "react";

type MagneticButtonProps = {
  children: ReactNode;
  className?: string;
};

export function MagneticButton({ children, className }: MagneticButtonProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 220, damping: 18, mass: 0.35 });
  const springY = useSpring(y, { stiffness: 220, damping: 18, mass: 0.35 });
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      data-cursor="interactive"
      className={className}
      style={{ x: springX, y: springY }}
      onPointerMove={(event) => {
        if (reduceMotion || event.pointerType !== "mouse") {
          return;
        }

        const bounds = event.currentTarget.getBoundingClientRect();
        const relativeX = event.clientX - bounds.left - bounds.width / 2;
        const relativeY = event.clientY - bounds.top - bounds.height / 2;
        x.set(relativeX * 0.12);
        y.set(relativeY * 0.12);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}
