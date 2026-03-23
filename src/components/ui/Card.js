import { memo } from "react";
import { cn } from "lib/cn";

const Card = memo(function Card({
  as: Component = "div",
  children,
  className,
  ...props
}) {
  return (
    <Component
      className={cn("glass-panel min-w-0 p-4 sm:p-5 xl:p-5", className)}
      {...props}
    >
      {children}
    </Component>
  );
});

export { Card };
