import { CalendarDays } from "lucide-react";
import { experience } from "@/data/experience";
import { Chip } from "@/components/ui/Chip";

export function ExperienceApp() {
  const entries = [...experience].sort((a, b) => b.start.localeCompare(a.start));
  return (
    <ol className="space-y-4 p-5 sm:p-6">
      {entries.map((e, i) => (
        <li key={e.id} className="rounded-xl border border-line bg-surface-2/50 p-5">
          <div className="mb-2 flex items-start justify-between gap-3">
            <div>
              <h3 className="text-lg font-semibold tracking-tight">{e.organisation}</h3>
              <p className="text-sm text-muted">{e.role}</p>
            </div>
            {i === 0 && <Chip tone="accent">Latest</Chip>}
          </div>
          <p className="mb-4 flex items-center gap-2 font-mono text-[13px] text-dim">
            <CalendarDays className="size-3.5" aria-hidden /> {e.period}
          </p>
          {e.highlights.length > 0 ? (
            <ul className="space-y-2 text-sm leading-relaxed text-fg/90">
              {e.highlights.map((h) => (
                <li key={h} className="flex gap-3">
                  <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-accent" />
                  {h}
                </li>
              ))}
            </ul>
          ) : (
            <p className="rounded-lg border border-dashed border-line-strong px-3 py-2.5 text-sm text-dim">
              Role details coming soon.
            </p>
          )}
        </li>
      ))}
    </ol>
  );
}
