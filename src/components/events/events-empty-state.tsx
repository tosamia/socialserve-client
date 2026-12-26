import { CalendarX2 } from "lucide-react";

type EventsEmptyStateProps = {
  title: string;
  description: string;
};

export function EventsEmptyState({ title, description }: EventsEmptyStateProps) {
  return (
    <div className="rounded-[1.75rem] border border-dashed border-border/80 bg-white/70 px-6 py-14 text-center shadow-[0_18px_45px_-28px_rgba(18,61,50,0.15)] backdrop-blur-sm dark:bg-card/65">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary ring-1 ring-primary/10">
        <CalendarX2 className="h-8 w-8" />
      </div>
      <h3 className="mt-6 font-display text-2xl font-semibold tracking-tight text-foreground">{title}</h3>
      <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-muted-foreground">{description}</p>
    </div>
  );
}
