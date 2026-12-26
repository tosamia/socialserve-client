import { Card, CardContent } from "@/components/ui/card";

export function EventCardSkeleton() {
  return (
    <Card className="flex h-full flex-col overflow-hidden border-border/60 bg-white/80 py-0 shadow-[0_14px_34px_-22px_rgba(18,61,50,0.16)] backdrop-blur-[2px] dark:bg-card/85">
      <div className="aspect-[16/10] animate-pulse bg-muted" />
      <CardContent className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="h-6 w-4/5 animate-pulse rounded-lg bg-muted" />
        <div className="mt-2 h-6 w-2/3 animate-pulse rounded-lg bg-muted" />
        <div className="mt-5 space-y-3">
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 animate-pulse rounded bg-muted" />
            <div className="h-4 w-2/3 animate-pulse rounded bg-muted" />
          </div>
          <div className="flex items-center gap-2">
            <div className="h-4 w-4 animate-pulse rounded bg-muted" />
            <div className="h-4 w-1/2 animate-pulse rounded bg-muted" />
          </div>
        </div>
        <div className="mt-6 h-11 w-full animate-pulse rounded-xl bg-muted" />
      </CardContent>
    </Card>
  );
}
