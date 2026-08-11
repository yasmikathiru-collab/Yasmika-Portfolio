import { contact } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-border/60 py-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 text-center text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:text-left">
        <p>
          © {new Date().getFullYear()} {contact.name}. All rights reserved.
        </p>

        <p>
          Built with Next.js, React, TypeScript & Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}