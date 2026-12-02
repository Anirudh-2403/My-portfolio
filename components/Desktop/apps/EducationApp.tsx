import { GraduationCap } from "lucide-react";
import { education } from "@/data/education";

export function EducationApp() {
  return (
    <ol className="space-y-4 p-5 sm:p-6">
      {education.map((e) => (
        <li key={e.id} className="flex gap-4 rounded-xl border border-line bg-surface-2/50 p-5">
          <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-line-strong bg-surface-2 text-accent">
            <GraduationCap className="size-5" aria-hidden />
          </span>
          <div className="min-w-0">
            <h3 className="text-lg font-semibold tracking-tight">{e.institution}</h3>
            <p className="text-sm text-fg/90">{e.programme}</p>
            {e.detail && <p className="text-sm text-muted">{e.detail}</p>}
            <p className="mt-2 font-mono text-[13px] text-dim">{e.period}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
