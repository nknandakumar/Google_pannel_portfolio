import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header Skeleton */}
      <div className="mb-8">
        <div className="flex flex-col md:flex-row gap-8 items-start">
          <div className="flex-grow">
            <Skeleton className="h-12 w-1/2 mb-2" />
            <Skeleton className="h-6 w-1/3" />
          </div>
          <div className="flex gap-1 flex-shrink-0">
            <Skeleton className="w-[150px] h-[170px] rounded-l-lg" />
            <div className="flex flex-col gap-1">
              <div className="flex gap-1">
                <Skeleton className="w-[85px] h-[85px]" />
                <Skeleton className="w-[85px] h-[85px] rounded-tr-lg" />
              </div>
              <Skeleton className="w-[171px] h-[84px]" />
            </div>
            <Skeleton className="w-[150px] h-[170px] rounded-r-lg" />
          </div>
        </div>
        <div className="mt-6 flex gap-2 border-b border-border/50 pb-2">
            <Skeleton className="h-9 w-24 rounded-full" />
            <Skeleton className="h-9 w-24 rounded-full" />
            <Skeleton className="h-9 w-24 rounded-full" />
            <Skeleton className="h-9 w-24 rounded-full" />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-12">
        {/* Main Content Skeleton */}
        <div className="lg:col-span-8">
          {/* Projects Skeleton */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-4">
              <Skeleton className="h-7 w-32" />
              <Skeleton className="h-5 w-20" />
            </div>
            <div className="flex gap-4">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="w-40 flex-shrink-0">
                  <Skeleton className="h-[220px] w-[150px] rounded-lg" />
                  <Skeleton className="h-4 w-3/4 mt-2" />
                  <Skeleton className="h-3 w-1/2 mt-1" />
                </div>
              ))}
            </div>
          </div>
           {/* WikiLink Skeleton */}
           <Skeleton className="h-32 w-full my-8" />
            {/* FAQ Skeleton */}
           <div>
              <Skeleton className="h-7 w-48 mb-4" />
              <Skeleton className="h-12 w-full mb-2" />
              <Skeleton className="h-12 w-full mb-2" />
              <Skeleton className="h-12 w-full mb-2" />
           </div>
        </div>

        {/* Sidebar Skeleton */}
        <div className="lg:col-span-4 mt-8 lg:mt-0 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <Skeleton className="h-20" />
            <Skeleton className="h-20" />
          </div>
          <Skeleton className="h-48 w-full" />
        </div>
      </div>
    </div>
  );
}
