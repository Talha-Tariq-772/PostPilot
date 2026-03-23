import { memo } from "react";
import { Card } from "components/ui/Card";
import { Skeleton } from "components/ui/Skeleton";

const DashboardSkeleton = memo(function DashboardSkeleton() {
  return (
    <div className="space-y-6" aria-busy="true" aria-live="polite">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <Card key={index}>
            <div className="space-y-4">
              <Skeleton className="h-3 w-24" />
              <Skeleton className="h-8 w-28" />
              <Skeleton className="h-4 w-36" />
            </div>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1.55fr)_minmax(320px,0.95fr)]">
        <div className="space-y-6">
          <Card className="space-y-4">
            <Skeleton className="h-6 w-48" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-32 w-full" />
          </Card>
          <Card className="space-y-4">
            <Skeleton className="h-6 w-44" />
            {Array.from({ length: 3 }, (_, index) => (
              <div key={index} className="space-y-3 rounded-3xl border border-stroke/70 p-4">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-6 w-4/5" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-2/3" />
              </div>
            ))}
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="space-y-4">
            <Skeleton className="h-6 w-40" />
            <Skeleton className="h-3 w-full" />
            <Skeleton className="h-3 w-4/5" />
            <Skeleton className="h-3 w-2/3" />
          </Card>
          <Card className="space-y-4">
            <Skeleton className="h-6 w-36" />
            {Array.from({ length: 4 }, (_, index) => (
              <div key={index} className="space-y-3 rounded-3xl border border-stroke/70 p-4">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-10 w-28" />
              </div>
            ))}
          </Card>
        </div>
      </div>
    </div>
  );
});

export { DashboardSkeleton };
