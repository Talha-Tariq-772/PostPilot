import { memo } from "react";
import { cn } from "lib/cn";

const toneStyles = {
  neutral:
    "border border-slate-200 bg-slate-100/90 text-slate-700 dark:border-slate-600 dark:bg-slate-700/95 dark:text-slate-100",
  category:
    "border border-slate-700 bg-slate-700 text-slate-200 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-200",
  accent:
    "border border-sky-500 bg-sky-500 text-white dark:border-sky-500 dark:bg-sky-500 dark:text-white",
  success:
    "border border-emerald-500 bg-emerald-500 text-white dark:border-emerald-500 dark:bg-emerald-500 dark:text-white",
  warning:
    "border border-amber-500 bg-amber-500 text-white dark:border-amber-500 dark:bg-amber-500 dark:text-white",
  danger:
    "border border-rose-500 bg-rose-500 text-white dark:border-rose-500 dark:bg-rose-500 dark:text-white",
};

const Badge = memo(function Badge({ children, className, tone = "neutral" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] shadow-[0_10px_18px_-16px_rgba(15,23,42,0.4)]",
        toneStyles[tone],
        className
      )}
    >
      {children}
    </span>
  );
});

export { Badge };
