import { skills } from "@/data/skills";
import { Chip } from "@/components/ui/Chip";

export function SkillsApp() {
  return (
    <div className="@container p-5 sm:p-6">
      <div className="grid gap-4 @lg:grid-cols-2">
        {skills.map((c) => (
          <section key={c.id} className="rounded-xl border border-line bg-surface-2/50 p-4">
            <h3 className="label-mono mb-3 !text-muted">{c.label}</h3>
            <div className="flex flex-wrap gap-1.5">
              {c.items.map((item) => (
                <Chip key={item} tone="accent">
                  {item}
                </Chip>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
