import { memo } from "react";
import { motion } from "framer-motion";
import { Card } from "components/ui/Card";
import { cn } from "lib/cn";

const EmptyState = memo(function EmptyState({
  action,
  centered = false,
  className,
  description,
  eyebrow,
  icon: Icon,
  title,
}) {
  return (
    <Card
      className={cn(
        "relative overflow-hidden border-dashed border-stroke/90 bg-panel/92",
        centered && "px-5 py-8 sm:px-8 sm:py-10",
        className
      )}
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-cyan-300/0 via-cyan-300/70 to-emerald-300/0" />
      <motion.div
        animate={{ opacity: 1, y: 0 }}
        className={cn(
          "relative flex flex-col gap-5",
          centered && "items-center text-center"
        )}
        initial={{ opacity: 0, y: 12 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      >
        {Icon ? (
          <span className="inline-flex rounded-[24px] border border-white/60 bg-accent-soft p-4 text-sky-700 shadow-[0_18px_36px_-24px_rgba(6,182,212,0.42)] dark:border-white/8 dark:bg-sky-500/15 dark:text-sky-100">
            <Icon className="h-6 w-6" />
          </span>
        ) : null}
        <div className="space-y-3">
          {eyebrow ? <p className="surface-label">{eyebrow}</p> : null}
          <div className="space-y-2.5">
            <h3 className="text-xl font-bold tracking-[-0.03em] text-ink sm:text-[1.65rem]">
              {title}
            </h3>
            <p
              className={cn(
                "text-sm text-muted sm:text-[15px]",
                centered ? "max-w-xl" : "max-w-lg"
              )}
            >
              {description}
            </p>
          </div>
        </div>
        {action}
      </motion.div>
    </Card>
  );
});

export { EmptyState };
