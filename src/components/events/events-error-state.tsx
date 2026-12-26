"use client";

import { AlertCircle, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

type EventsErrorStateProps = {
  message: string;
  onRetry?: () => void;
};

export function EventsErrorState({ message, onRetry }: EventsErrorStateProps) {
  return (
    <div className="rounded-[1.75rem] border border-destructive/20 bg-white/80 px-6 py-12 text-center shadow-[0_18px_45px_-28px_rgba(18,61,50,0.15)] backdrop-blur-sm dark:bg-card/80">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
        <AlertCircle className="h-8 w-8" />
      </div>
      <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight text-foreground">Could not load events</h3>
      <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-muted-foreground">{message}</p>
      {onRetry ? (
        <Button variant="outline" className="mt-6" onClick={onRetry}>
          <RefreshCw className="h-4 w-4" />
          Try again
        </Button>
      ) : null}
    </div>
  );
}
