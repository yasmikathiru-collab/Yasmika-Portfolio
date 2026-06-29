import * as React from "react";

import { cn } from "@/lib/utils";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        className={cn(
          "flex h-12 w-full rounded-lg border border-slate-200 bg-white/76 px-4 py-3 text-sm text-ink shadow-sm outline-none backdrop-blur-xl transition duration-300 placeholder:text-slate-400 hover:border-slate-300 focus:border-indigo-accent focus:bg-white focus:ring-4 focus:ring-indigo-accent/10 disabled:cursor-not-allowed disabled:opacity-50",
          className,
        )}
        ref={ref}
        {...props}
      />
    );
  },
);
Input.displayName = "Input";

export { Input };
