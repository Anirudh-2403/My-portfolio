import { GraduationCap } from "lucide-react";
import { education } from "@/data/education";
import { Section } from "@/components/ui/Section";

export function EducationSection() {
  return (
    <Section id="education" index="04" title="Education">
      <ol className="grid gap-4 md:grid-cols-2">
        {education.map((e) => (
          <li key={e.id} className="flex items-start gap-4 rounded-xl border border-line bg-surface p-5">
            <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-line-strong bg-surface-2 text-accent">
              <GraduationCap className="size-5" aria-hidden />
            </span>
            <div className="flex-1">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <h3 className="text-base font-semibold">{e.institution}</h3>
                <span className="font-mono text-[13px] text-dim">{e.period}</span>
              </div>
              <p className="text-sm text-muted">{e.programme}</p>
              {e.detail && <p className="mt-1 text-sm text-fg/80">{e.detail}</p>}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
