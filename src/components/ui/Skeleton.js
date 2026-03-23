import { memo } from "react";
import { cn } from "lib/cn";

const Skeleton = memo(function Skeleton({ className }) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-2xl bg-slate-200/70 dark:bg-slate-800/70",
        className
      )}
    />
  );
});

export { Skeleton };
