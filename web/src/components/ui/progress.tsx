import * as React from "react";
import { cn } from "cn";
import { Progress as ProgressPrimitive } from "radix-ui";
import { useSmooth } from "@/hooks/use-smooth";

function Progress({
  className,
  value,
  ...props
}: React.ComponentProps<typeof ProgressPrimitive.Root>) {
  const shown = useSmooth((value ?? 0) / 100) * 100;
  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      className={cn(
        "relative flex h-1 w-full items-center overflow-x-hidden rounded-full bg-muted",
        className,
      )}
      value={value}
      {...props}
    >
      <ProgressPrimitive.Indicator
        data-slot="progress-indicator"
        className="size-full flex-1 bg-primary"
        style={{ transform: `translateX(-${100 - shown}%)` }}
      />
    </ProgressPrimitive.Root>
  );
}

/** The percentage (of a 0–1 fraction) that goes with a Progress bar, counting up in step with it. */
function ProgressPercent({ value, className }: { value: number; className?: string }) {
  return <span className={className}>{Math.floor(useSmooth(value) * 100)}%</span>;
}

export { Progress, ProgressPercent };
