import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 lg:gap-12">
        {/* Main Content Skeleton */}
        <div className="lg:col-span-8 order-2 lg:order-1 space-y-16">
          {/* Projects Skeleton */}
          <div>
            <Skeleton className="h-10 w-1/3 mb-8" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="space-y-4 rounded-lg border bg-card p-6 h-[280px]">
                  <Skeleton className="h-6 w-2/3" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-5/6" />
                  <div className="pt-4">
                    <Skeleton className="h-4 w-1/3 mb-3" />
                    <div className="flex flex-wrap gap-2">
                      <Skeleton className="h-6 w-20" />
                      <Skeleton className="h-6 w-24" />
                      <Skeleton className="h-6 w-16" />
                    </div>
                  </div>
                  <div className="flex gap-2 pt-4">
                    <Skeleton className="h-9 w-24" />
                    <Skeleton className="h-9 w-28" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Info Panel Skeleton */}
        <div className="lg:col-span-4 order-1 lg:order-2 mb-12 lg:mb-0">
          <div className="space-y-4">
            <Skeleton className="h-12 w-3/4" />
            <Skeleton className="h-7 w-1/2" />
            <Skeleton className="h-5 w-1/4" />
          </div>
          <div className="space-y-4 rounded-lg border bg-card mt-8">
            <Skeleton className="h-64 w-full rounded-t-lg" />
            <div className="p-6 space-y-4">
              <Skeleton className="h-8 w-1/3" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="h-px w-full my-4" />
              <Skeleton className="h-6 w-1/4" />
              <div className="flex flex-wrap gap-2 mt-2">
                {[...Array(8)].map((_, i) => <Skeleton key={i} className="h-7 w-20" />)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
