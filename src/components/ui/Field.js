import { forwardRef, memo } from "react";
import { cn } from "lib/cn";

const baseFieldClassName =
  "soft-ring w-full rounded-[22px] border border-white/70 bg-panel px-4 py-3.5 text-sm font-medium text-ink shadow-[0_14px_28px_-22px_rgba(15,23,42,0.35)] transition duration-theme ease-theme placeholder:text-muted/75 hover:border-cyan-200 hover:bg-white focus:border-cyan-300 dark:border-white/8 dark:bg-panel-elevated/85 dark:hover:border-cyan-400/30 dark:hover:bg-panel-elevated";

const Input = memo(
  forwardRef(function Input({ className, ...props }, ref) {
    return <input ref={ref} className={cn(baseFieldClassName, className)} {...props} />;
  })
);

const Select = memo(
  forwardRef(function Select({ className, children, ...props }, ref) {
    return (
      <select
        ref={ref}
        className={cn(baseFieldClassName, "pr-10", className)}
        {...props}
      >
        {children}
      </select>
    );
  })
);

const Textarea = memo(
  forwardRef(function Textarea({ className, ...props }, ref) {
    return (
      <textarea
        ref={ref}
        className={cn(baseFieldClassName, "min-h-[132px] resize-y", className)}
        {...props}
      />
    );
  })
);

Input.displayName = "Input";
Select.displayName = "Select";
Textarea.displayName = "Textarea";

export { Input, Select, Textarea };
