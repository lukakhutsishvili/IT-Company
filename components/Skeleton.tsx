import { cn } from "@/lib/cn";

type SkeletonProps = {
  className?: string;
};

/** Pulse placeholder for premium loading states. */
export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      className={cn(
        "animate-pulse rounded-lg bg-slate-800/80 ring-1 ring-slate-700/50",
        className,
      )}
      aria-hidden
    />
  );
}
