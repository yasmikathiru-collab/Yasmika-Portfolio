"use client";

const particles = [
  { left: "8%", top: "18%", delay: "0s" },
  { left: "18%", top: "72%", delay: "1.4s" },
  { left: "31%", top: "28%", delay: "2.1s" },
  { left: "46%", top: "82%", delay: "0.8s" },
  { left: "62%", top: "22%", delay: "1.7s" },
  { left: "76%", top: "67%", delay: "2.8s" },
  { left: "89%", top: "34%", delay: "0.4s" },
  { left: "93%", top: "78%", delay: "2.3s" },
];

export function BackgroundEffects() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-surface"
    >
      <div className="absolute inset-0 animate-mesh bg-[linear-gradient(120deg,rgba(255,255,255,0.98)_0%,rgba(240,249,255,0.96)_22%,rgba(224,242,254,0.7)_42%,rgba(238,242,255,0.78)_64%,rgba(236,253,245,0.56)_82%,rgba(255,255,255,0.98)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(14,165,233,0.16),transparent_26%),radial-gradient(circle_at_80%_10%,rgba(124,58,237,0.12),transparent_24%),radial-gradient(circle_at_55%_85%,rgba(6,182,212,0.12),transparent_28%)] blur-2xl" />
      <div className="noise-overlay absolute inset-0 opacity-[0.035] mix-blend-multiply" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.04)_1px,transparent_1px)] bg-[size:72px_72px] opacity-35 [mask-image:linear-gradient(to_bottom,black,transparent_86%)]" />
      <div className="absolute inset-x-0 top-0 h-52 bg-[linear-gradient(180deg,rgba(255,255,255,0.86),transparent)]" />
      <div className="absolute -left-1/4 top-1/4 h-px w-[150%] rotate-[-8deg] bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.88),transparent)] opacity-70" />
      {particles.map((particle, index) => (
        <span
          key={index}
          className="absolute size-1.5 animate-particle rounded-full bg-indigo-accent/25 shadow-[0_0_18px_rgba(79,70,229,0.22)]"
          style={{
            left: particle.left,
            top: particle.top,
            animationDelay: particle.delay,
          }}
        />
      ))}
    </div>
  );
}
