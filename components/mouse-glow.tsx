"use client";

import { useEffect, useState } from "react";

export function MouseGlow() {
  const [position, setPosition] = useState({ x: -200, y: -200 });

  useEffect(() => {
    const updatePosition = (event: PointerEvent) => {
      setPosition({ x: event.clientX, y: event.clientY });
    };

    window.addEventListener("pointermove", updatePosition, { passive: true });
    return () => window.removeEventListener("pointermove", updatePosition);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 hidden opacity-70 mix-blend-multiply md:block"
      style={{
        background: `radial-gradient(420px circle at ${position.x}px ${position.y}px, rgba(79, 70, 229, 0.12), rgba(14, 165, 233, 0.07) 34%, transparent 67%)`,
      }}
    />
  );
}
