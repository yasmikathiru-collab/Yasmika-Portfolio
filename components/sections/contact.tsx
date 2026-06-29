"use client";

import {
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { motion } from "framer-motion";
import { FormEvent, useState } from "react";

import { AnimatedSection } from "@/components/animated-section";
import { MagneticButton } from "@/components/magnetic-button";
import { SectionHeading } from "@/components/section-heading";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { contact } from "@/data/portfolio";

const contactLinks = [
  {
    label: "Email",
    value: contact.email,
    href: `mailto:${contact.email}`,
    Icon: Mail,
  },
  {
    label: "GitHub",
    value: "github.com/Vignesh6566",
    href: contact.github,
    Icon: Github,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/vignesh-natarajan-554434289",
    href: contact.linkedin,
    Icon: Linkedin,
  },
  {
    label: "Location",
    value: contact.location,
    href: "#contact",
    Icon: MapPin,
  },
];

export function Contact() {
  const [status, setStatus] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "");
    const email = String(form.get("email") ?? "");
    const message = String(form.get("message") ?? "");
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\n\n${message}`,
    );

    window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
    setStatus("Opening your email client with the message prepared.");
  };

  return (
    <AnimatedSection id="contact" direction="up">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let&apos;s build intelligent AI solutions."
          description="Reach out for AI engineering roles, internship opportunities, collaboration, or project discussions."
        />

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            className="premium-card rounded-lg p-6 sm:p-8"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <h3 className="text-2xl font-semibold text-ink">
              Contact details
            </h3>
            <p className="mt-3 text-sm leading-7 text-muted">
              Based in Tirupur, currently building across AI automation,
              computer vision, agent workflows, and full-stack AI applications.
            </p>

            <div className="mt-8 space-y-3">
              {contactLinks.map(({ label, value, href, Icon }, index) => (
                <motion.a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noreferrer" : undefined}
                  className="group flex items-center gap-4 rounded-lg border border-slate-200/80 bg-white/70 p-4 transition duration-300 hover:-translate-y-0.5 hover:border-indigo-accent/30 hover:bg-white hover:shadow-soft"
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ delay: index * 0.05, duration: 0.42 }}
                >
                  <span className="grid size-11 flex-none place-items-center rounded-full bg-indigo-accent/10 text-indigo-accent transition duration-300 group-hover:bg-indigo-accent group-hover:text-white">
                    <Icon className="size-5 transition duration-300 group-hover:scale-110" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold text-ink">
                      {label}
                    </span>
                    <span className="block truncate text-sm text-muted">
                      {value}
                    </span>
                  </span>
                </motion.a>
              ))}
            </div>

            <MagneticButton className="mt-6">
              <Button asChild size="lg" variant="glass" className="w-full">
                <a href={contact.resume} download>
                  <Download />
                  Resume Download
                </a>
              </Button>
            </MagneticButton>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            className="premium-card rounded-lg p-6 sm:p-8"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ delay: 0.08, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="space-y-2 text-sm font-semibold text-slate-700">
                Name
                <Input name="name" placeholder="Your name" required />
              </label>
              <label className="space-y-2 text-sm font-semibold text-slate-700">
                Email
                <Input
                  name="email"
                  type="email"
                  placeholder="you@example.com"
                  required
                />
              </label>
            </div>
            <label className="mt-4 block space-y-2 text-sm font-semibold text-slate-700">
              Message
              <Textarea
                name="message"
                placeholder="Tell me about the role, project, or collaboration."
                required
              />
            </label>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <Button type="submit" size="lg">
                <Send />
                Send Message
              </Button>
              <p className="text-sm text-muted" role="status" aria-live="polite">
                {status}
              </p>
            </div>
          </motion.form>
        </div>
      </div>
    </AnimatedSection>
  );
}
