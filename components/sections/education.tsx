"use client";

import { GraduationCap } from "lucide-react";
import { education } from "@/data/portfolio";
import { AnimatedSection } from "@/components/animated-section";
import { SectionHeading } from "@/components/section-heading";

export function Education() {
  return (
    <AnimatedSection id="education">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Academic Background"
          title="Education"
          description="My academic journey in Artificial Intelligence and Data Science."
        />

        <div className="mt-14 space-y-6">
          {education.map((item) => (
            <div
              key={item.degree}
              className="group relative overflow-hidden rounded-2xl border border-border/60 bg-card/50 p-6 backdrop-blur-sm transition-all duration-300 hover:border-primary/40 hover:bg-card/80 sm:p-8"
            >
              <div className="flex gap-5">
                <div className="hidden shrink-0 sm:flex">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <GraduationCap size={22} />
                  </div>
                </div>

                <div className="flex-1">
                  <div className="flex flex-col justify-between gap-2 md:flex-row">
                    <div>
                      <h3 className="text-xl font-semibold tracking-tight">
                        {item.degree}
                      </h3>

                      <p className="mt-1 text-sm text-muted-foreground">
                        {item.institution}
                      </p>
                    </div>

                    <div className="text-sm text-muted-foreground">
                      {item.period}
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-3">
                    <span className="rounded-full border border-border bg-background/60 px-3 py-1 text-sm">
                      {item.status}
                    </span>

                    <span className="rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-sm text-primary">
                      {item.score}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}