import { Boxes, Cpu, GraduationCap } from "lucide-react";
import { projects } from "@/data/projects";
import { profile } from "@/data/profile";
import { education } from "@/data/education";
import { Chip } from "@/components/ui/Chip";

export function InfoStrip() {
  const degree = education[0];

  return (
    <div className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3">
      <div className="flex items-center gap-4 bg-surface p-4 sm:p-5">
        <Boxes className="size-5 shrink-0 text-accent" aria-hidden />
        <div>
          <p className="label-mono">Projects</p>
          <p className="mt-0.5 text-2xl font-semibold tabular-nums">
            {String(projects.length).padStart(2, "0")}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-4 bg-surface p-4 sm:p-5">
        <Cpu className="size-5 shrink-0 text-azure" aria-hidden />
        <div className="min-w-0">
          <p className="label-mono">Key technologies</p>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {profile.keyTech.map((t) => (
              <Chip key={t}>{t}</Chip>
            ))}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4 bg-surface p-4 sm:p-5">
        <GraduationCap className="size-5 shrink-0 text-accent" aria-hidden />
        <div className="min-w-0">
          <p className="label-mono">Education</p>
          <p className="mt-0.5 text-sm font-medium">
            B.Tech · {degree.institution} · {degree.period.replace(/\s/g, "")}
          </p>
          <p className="text-[13px] text-muted">{degree.detail}</p>
        </div>
      </div>
    </div>
  );
}
