import { memo } from "react";
import { motion } from "framer-motion";
import { Card } from "components/ui/Card";

const StatCard = memo(function StatCard({
  helper,
  icon: Icon,
  title,
  value,
}) {
  return (
    <motion.div layout whileHover={{ y: -4 }}>
      <Card className="group relative overflow-hidden p-4 sm:p-5">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-cyan-300/0 via-cyan-300 to-emerald-300/0" />
        <div className="absolute -right-10 -top-10 h-24 w-24 rounded-full bg-accent-soft/60 blur-2xl transition duration-theme ease-theme group-hover:scale-110 dark:bg-sky-500/10" />
        <div className="relative flex items-start justify-between gap-3">
          <div className="min-w-0 space-y-3">
            <p className="surface-label">{title}</p>
            <div className="space-y-1">
              <p className="truncate text-[1.9rem] font-bold tracking-[-0.05em] text-ink sm:text-[2.05rem]">
                {value}
              </p>
              <p className="max-w-[14rem] text-[13px] leading-5 text-slate-600 dark:text-slate-400">
                {helper}
              </p>
            </div>
          </div>
          <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[18px] border border-white/60 bg-accent-soft text-sky-700 shadow-[0_18px_34px_-24px_rgba(6,182,212,0.45)] transition duration-theme ease-theme group-hover:-translate-y-0.5 dark:border-white/8 dark:bg-sky-500/15 dark:text-sky-100">
            <Icon className="h-[18px] w-[18px]" />
          </span>
        </div>
      </Card>
    </motion.div>
  );
});

export { StatCard };
