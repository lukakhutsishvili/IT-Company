import { Skeleton } from "@/components/Skeleton";

export default function HomeLoading() {
  return (
    <div className="flex flex-1 flex-col">
      <div className="border-b border-slate-800 px-4 py-24 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl space-y-6">
          <Skeleton className="h-4 w-48" />
          <Skeleton className="h-14 w-full max-w-2xl" />
          <Skeleton className="h-24 w-full max-w-xl" />
          <div className="flex gap-3 pt-4">
            <Skeleton className="h-11 w-36" />
            <Skeleton className="h-11 w-36" />
          </div>
        </div>
      </div>
      <div className="mx-auto w-full max-w-6xl space-y-6 px-4 py-20 sm:px-6 lg:px-8">
        <Skeleton className="h-10 w-64" />
        <div className="grid gap-4 md:grid-cols-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-48 w-full" />
          ))}
        </div>
      </div>
    </div>
  );
}
