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
      <div className="absolute inset-0 animate-mesh bg-[linear-gradient(120deg,rgba(255,255,255,0.98)_0%,rgba(240,249,255,0.94)_23%,rgba(224,242,254,0.68)_42%,rgba(238,242,255,0.76)_64%,rgba(245,243,255,0.78)_82%,rgba(255,255,255,0.98)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(14,165,233,0.18),transparent_26%),radial-gradient(circle_at_80%_10%,rgba(124,58,237,0.14),transparent_24%),radial-gradient(circle_at_55%_85%,rgba(6,182,212,0.14),transparent_28%)] blur-2xl" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.045)_1px,transparent_1px)] bg-[size:72px_72px] opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_86%)]" />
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
