import { skills } from "@/data/skills";
import { Section } from "@/components/ui/Section";
import { Chip } from "@/components/ui/Chip";

export function SkillsSection() {
  return (
    <Section id="skills" index="05" title="Technical skills">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {skills.map((c) => (
          <div key={c.id} className="glass rounded-xl p-5">
            <h3 className="label-mono mb-3 !text-muted">{c.label}</h3>
            <div className="flex flex-wrap gap-1.5">
              {c.items.map((item) => (
                <Chip key={item} tone="accent">
                  {item}
                </Chip>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
