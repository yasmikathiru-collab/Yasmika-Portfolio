"use client";

import { Award } from "lucide-react";
import { certifications } from "@/data/portfolio";
import { AnimatedSection } from "@/components/animated-section";
import { SectionHeading } from "@/components/section-heading";

export function Certifications() {
  return (
    <AnimatedSection id="certifications">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Credentials"
          title="Certifications"
          description="Certifications and professional learning experiences that complement my academic and technical journey."
        />

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((certification) => (
            <div
              key={`${certification.title}-${certification.issuer}`}
              className="rounded-2xl border border-border/60 bg-card/50 p-6 backdrop-blur-sm transition-all duration-300 hover:border-primary/40 hover:bg-card/80"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Award size={20} />
              </div>

              <h3 className="mt-5 font-semibold leading-6">
                {certification.title}
              </h3>

              <p className="mt-2 text-sm text-muted-foreground">
                {certification.issuer}
              </p>

              {certification.year && (
                <p className="mt-1 text-xs text-muted-foreground">
                  {certification.year}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}