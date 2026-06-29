import { BackgroundEffects } from "@/components/background-effects";
import { CustomCursor } from "@/components/custom-cursor";
import { MouseGlow } from "@/components/mouse-glow";
import { PageTransition } from "@/components/page-transition";
import { ScrollProgress } from "@/components/scroll-progress";
import { SiteHeader } from "@/components/site-header";
import { SmoothScroller } from "@/components/smooth-scroller";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { Footer } from "@/components/sections/footer";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";
import { contact, projects } from "@/data/portfolio";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: contact.name,
  email: contact.email,
  address: contact.location,
  jobTitle: "AI Engineer",
  sameAs: [contact.github, contact.linkedin],
  knowsAbout: [
    "Artificial Intelligence",
    "Computer Vision",
    "Agentic AI",
    "Machine Learning",
    "AI Automation",
    "Backend Engineering",
  ],
  worksFor: {
    "@type": "Organization",
    name: "Texa Innovates",
  },
  subjectOf: projects.map((project) => ({
    "@type": "CreativeWork",
    name: project.title,
    description: project.description,
  })),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <SmoothScroller />
      <ScrollProgress />
      <BackgroundEffects />
      <CustomCursor />
      <MouseGlow />
      <SiteHeader />
      <PageTransition>
        <main>
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </PageTransition>
    </>
  );
}
