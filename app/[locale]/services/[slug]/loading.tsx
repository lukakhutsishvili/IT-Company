import { Skeleton } from "@/components/Skeleton";

export default function ServiceLoading() {
  return (
    <main className="flex-1">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <Skeleton className="h-4 w-32" />
        <Skeleton className="mt-8 h-14 w-14 rounded-xl" />
        <Skeleton className="mt-6 h-12 w-full max-w-lg" />
        <Skeleton className="mt-4 h-32 w-full" />
        <Skeleton className="mt-10 h-40 w-full rounded-xl" />
        <div className="mt-10 flex gap-3">
          <Skeleton className="h-11 w-40" />
          <Skeleton className="h-11 w-36" />
        </div>
      </div>
      <div className="border-t border-sky-900/40 py-14">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <Skeleton className="h-8 w-72" />
            <Skeleton className="h-4 w-96 max-w-full" />
          </div>
          <div className="flex gap-3">
            <Skeleton className="h-11 w-36" />
            <Skeleton className="h-11 w-32" />
          </div>
        </div>
      </div>
    </main>
  );
}
