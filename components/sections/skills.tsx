"use client";

import { motion } from "framer-motion";
import {
  BrainCircuit,
  Code2,
  Database,
  Layers3,
  ServerCog,
  Sparkles,
  TerminalSquare,
  type LucideIcon,
} from "lucide-react";
import type { IconType } from "react-icons";
import {
  SiDocker,
  SiFastapi,
  SiGit,
  SiGithub,
  SiJavascript,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiOpencv,
  SiPostgresql,
  SiPython,
  SiReact,
  SiRender,
  SiScikitlearn,
  SiSqlite,
  SiTailwindcss,
  SiTypescript,
} from "react-icons/si";

import { AnimatedSection } from "@/components/animated-section";
import { SectionHeading } from "@/components/section-heading";
import { Badge } from "@/components/ui/badge";
import { skillCategories } from "@/data/portfolio";

const categoryIcons: Record<string, LucideIcon> = {
  Programming: Code2,
  Frontend: Layers3,
  Backend: ServerCog,
  "AI & ML": BrainCircuit,
  "AI Engineering": Sparkles,
  Databases: Database,
  Tools: TerminalSquare,
};

const skillIcons: Record<string, IconType> = {
  Python: SiPython,
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  React: SiReact,
  "Next.js": SiNextdotjs,
  "Tailwind CSS": SiTailwindcss,
  FastAPI: SiFastapi,
  "Node.js": SiNodedotjs,
  OpenCV: SiOpencv,
  "Scikit-learn": SiScikitlearn,
  PostgreSQL: SiPostgresql,
  MySQL: SiMysql,
  SQLite: SiSqlite,
  Git: SiGit,
  GitHub: SiGithub,
  Docker: SiDocker,
  Render: SiRender,
};

function SkillGlyph({ name }: { name: string }) {
  const Icon = skillIcons[name];

  if (Icon) {
    return <Icon className="size-4" aria-hidden="true" />;
  }

  return <Sparkles className="size-4" aria-hidden="true" />;
}

export function Skills() {
  return (
    <AnimatedSection id="skills" direction="left">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Skills"
          title="A practical toolkit for full-stack AI products."
          description="Categorized skills across programming, product interfaces, backend APIs, AI systems, databases, and deployment tooling."
        />

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {skillCategories.map((category, index) => {
            const Icon = categoryIcons[category.title] ?? Sparkles;

            return (
              <motion.article
                key={category.title}
                className="group rounded-lg border border-white/80 bg-white/70 p-5 shadow-soft backdrop-blur-2xl"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ delay: index * 0.04, duration: 0.5 }}
                whileHover={{
                  y: -6,
                  boxShadow: "0 24px 80px rgba(79, 70, 229, 0.14)",
                }}
              >
                <div className="mb-5 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="grid size-11 place-items-center rounded-full bg-indigo-accent/10 text-indigo-accent transition group-hover:bg-indigo-accent group-hover:text-white">
                      <Icon className="size-5" />
                    </span>
                    <h3 className="text-lg font-semibold text-ink">
                      {category.title}
                    </h3>
                  </div>
                  <Badge
                    tone={category.accent as "blue" | "cyan" | "lavender" | "green"}
                  >
                    {category.skills.length}
                  </Badge>
                </div>

                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/76 px-3 py-2 text-xs font-semibold text-slate-700 transition group-hover:border-indigo-accent/20"
                    >
                      <SkillGlyph name={skill} />
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
