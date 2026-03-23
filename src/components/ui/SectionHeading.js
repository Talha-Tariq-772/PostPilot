import { memo } from "react";
import { cn } from "lib/cn";

const SectionHeading = memo(function SectionHeading({
  action,
  className,
  description,
  eyebrow,
  titleId,
  title,
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between",
        className
      )}
      >
        <div className="space-y-3">
          {eyebrow ? <p className="surface-label">{eyebrow}</p> : null}
          <div className="space-y-2">
            <h2
              className="text-2xl font-bold tracking-[-0.04em] text-ink sm:text-[2rem]"
              id={titleId}
            >
              {title}
            </h2>
            {description ? (
              <p className="max-w-2xl text-sm text-muted sm:text-[15px]">{description}</p>
            ) : null}
          </div>
        </div>
      {action ? <div className="shrink-0 sm:self-center">{action}</div> : null}
    </div>
  );
});

export { SectionHeading };
