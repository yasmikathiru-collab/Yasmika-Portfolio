"use client";

import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "relative inline-flex items-center justify-center gap-2 overflow-hidden whitespace-nowrap rounded-full text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-accent focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:transition-transform [&_svg]:duration-300 hover:[&_svg]:translate-x-0.5",
  {
    variants: {
      variant: {
        default:
          "bg-ink text-white shadow-soft hover:-translate-y-0.5 hover:shadow-lift hover:shadow-indigo-accent/20",
        glass:
          "border border-white/70 bg-white/72 text-ink shadow-soft backdrop-blur-xl hover:-translate-y-0.5 hover:bg-white hover:shadow-lift",
        outline:
          "border border-slate-200 bg-white/54 text-ink backdrop-blur-xl hover:-translate-y-0.5 hover:border-indigo-accent/40 hover:bg-white hover:shadow-soft",
        ghost:
          "text-slate-700 hover:bg-white/70 hover:text-ink",
      },
      size: {
        default: "h-11 px-5",
        sm: "h-9 px-4 text-xs",
        lg: "h-12 px-6",
        icon: "size-11",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    const handlePointerDown = (event: React.PointerEvent<HTMLElement>) => {
      props.onPointerDown?.(event as React.PointerEvent<HTMLButtonElement>);

      if (event.defaultPrevented || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      const target = event.currentTarget;
      const bounds = target.getBoundingClientRect();
      const ripple = document.createElement("span");
      const diameter = Math.max(bounds.width, bounds.height);

      ripple.className = "ripple";
      ripple.style.width = `${diameter}px`;
      ripple.style.height = `${diameter}px`;
      ripple.style.left = `${event.clientX - bounds.left}px`;
      ripple.style.top = `${event.clientY - bounds.top}px`;
      target.appendChild(ripple);

      window.setTimeout(() => ripple.remove(), 680);
    };

    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
        onPointerDown={handlePointerDown}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
