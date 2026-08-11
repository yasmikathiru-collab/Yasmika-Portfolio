"use client";

import { Trophy } from "lucide-react";
import { achievements } from "@/data/portfolio";
import { AnimatedSection } from "@/components/animated-section";
import { SectionHeading } from "@/components/section-heading";

export function Achievements() {
  return (
    <AnimatedSection id="achievements">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Recognition"
          title="Achievements"
          description="Highlights from my academic, technical, and professional journey."
        />

        <div className="mt-14 grid gap-5">
          {achievements.map((achievement) => (
            <div
              key={achievement}
              className="flex gap-4 rounded-2xl border border-border/60 bg-card/50 p-6 backdrop-blur-sm"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Trophy size={18} />
              </div>

              <p className="leading-7 text-muted-foreground">
                {achievement}
              </p>
            </div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}