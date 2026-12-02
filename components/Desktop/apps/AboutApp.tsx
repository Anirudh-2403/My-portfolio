import { Download, FileText } from "lucide-react";
import { profile } from "@/data/profile";
import { Chip } from "@/components/ui/Chip";

export function AboutApp() {
  return (
    <div className="space-y-6 p-5 sm:p-7">
      <header>
        <p className="label-mono mb-1.5 !text-accent">&gt; whoami</p>
        <h3 className="text-2xl font-semibold tracking-tight">{profile.name}</h3>
        <p className="mt-1 font-mono text-[13px] text-muted">{profile.descriptor.join(" · ")}</p>
      </header>

      <div className="space-y-3 text-sm leading-relaxed text-fg/90">
        {profile.about.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>

      <section>
        <h3 className="label-mono mb-2.5 !text-muted">Key tech</h3>
        <div className="flex flex-wrap gap-1.5">
          {profile.keyTech.map((t) => (
            <Chip key={t} tone="accent">
              {t}
            </Chip>
          ))}
        </div>
      </section>

      <section>
        <h3 className="label-mono mb-2.5 !text-muted">Languages</h3>
        <div className="flex flex-wrap gap-1.5">
          {profile.languages.map((l) => (
            <Chip key={l.name}>{"level" in l ? `${l.name} (${l.level})` : l.name}</Chip>
          ))}
        </div>
      </section>

      <div className="flex flex-wrap gap-3 border-t border-line pt-5">
        <a
          href={profile.resumePath}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-bg hover:brightness-110"
        >
          <FileText className="size-4" aria-hidden /> View résumé
        </a>
        <a
          href={profile.resumePath}
          download
          className="inline-flex items-center gap-2 rounded-lg border border-line-strong px-4 py-2.5 text-sm hover:border-accent/50 hover:text-accent"
        >
          <Download className="size-4" aria-hidden /> Download
        </a>
      </div>
    </div>
  );
}
