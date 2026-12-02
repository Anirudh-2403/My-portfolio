import { Languages } from "lucide-react";
import { profile } from "@/data/profile";
import { Section } from "@/components/ui/Section";
import { Chip } from "@/components/ui/Chip";

export function AboutSection() {
  return (
    <Section id="about" index="06" title="About">
      <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
        <div className="glass space-y-4 rounded-xl p-6 text-[15px] leading-relaxed text-fg/90">
          {profile.about.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <div className="glass rounded-xl p-6">
          <h3 className="label-mono mb-4 flex items-center gap-2 !text-muted">
            <Languages className="size-3.5" aria-hidden /> Languages
          </h3>
          <ul className="space-y-2.5">
            {profile.languages.map((l) => (
              <li key={l.name} className="flex items-center justify-between text-sm">
                <span>{l.name}</span>
                {"level" in l && <Chip tone="azure">{l.level}</Chip>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
