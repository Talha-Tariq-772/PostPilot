import { forwardRef, memo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "lib/cn";

const variantStyles = {
  primary:
    "border border-slate-950/5 bg-gradient-to-r from-slate-950 via-slate-900 to-slate-800 text-white shadow-[0_18px_36px_-20px_rgba(15,23,42,0.65)] hover:-translate-y-0.5 hover:shadow-[0_22px_38px_-18px_rgba(15,23,42,0.58)] dark:border-white/10 dark:bg-gradient-to-r dark:from-cyan-300 dark:via-sky-300 dark:to-emerald-300 dark:text-slate-950 dark:shadow-[0_18px_36px_-20px_rgba(6,182,212,0.35)] dark:hover:shadow-[0_22px_38px_-18px_rgba(34,211,238,0.3)]",
  secondary:
    "border border-white/70 bg-white/80 text-ink shadow-[0_12px_24px_-18px_rgba(15,23,42,0.35)] hover:-translate-y-0.5 hover:border-cyan-200 hover:bg-white dark:border-white/8 dark:bg-white/[0.04] dark:text-slate-100 dark:hover:border-cyan-400/30 dark:hover:bg-white/[0.08]",
  ghost:
    "border border-transparent bg-transparent text-ink hover:-translate-y-0.5 hover:border-white/60 hover:bg-white/75 dark:text-slate-100 dark:hover:border-white/8 dark:hover:bg-white/[0.06]",
  danger:
    "border border-danger/15 bg-danger/10 text-danger shadow-[0_12px_28px_-20px_rgba(239,68,68,0.45)] hover:-translate-y-0.5 hover:bg-danger/14 dark:border-danger/20 dark:bg-danger/15 dark:text-red-200 dark:hover:bg-danger/22",
};

const sizeStyles = {
  sm: "h-10 px-4 text-sm",
  md: "h-11 px-[18px] text-sm",
  lg: "h-12 px-5 text-sm",
};

const Button = memo(
  forwardRef(function Button(
    {
      children,
      className,
      size = "md",
      type = "button",
      variant = "primary",
      ...props
    },
    ref
  ) {
    const shouldReduceMotion = useReducedMotion();

    return (
      <motion.button
        ref={ref}
        type={type}
        transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
        whileTap={
          shouldReduceMotion || props.disabled ? undefined : { scale: 0.985 }
        }
        className={cn(
          "soft-ring inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-2xl font-semibold tracking-[-0.01em] transition duration-theme ease-theme active:scale-[0.985] disabled:cursor-not-allowed disabled:translate-y-0 disabled:opacity-60",
          sizeStyles[size],
          variantStyles[variant],
          className
        )}
        {...props}
      >
        {children}
      </motion.button>
    );
  })
);

Button.displayName = "Button";

export { Button };
