import * as React from "react";

import { cn } from "@/lib/utils";

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}

const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        className={cn(
          "flex min-h-32 w-full resize-none rounded-lg border border-slate-200 bg-white/76 px-4 py-3 text-sm text-ink shadow-sm outline-none backdrop-blur-xl transition duration-300 placeholder:text-slate-400 hover:border-slate-300 focus:border-indigo-accent focus:bg-white focus:ring-4 focus:ring-indigo-accent/10 disabled:cursor-not-allowed disabled:opacity-50",
          className,
        )}
        ref={ref}
        {...props}
      />
    );
  },
);
Textarea.displayName = "Textarea";

export { Textarea };
