"use client";

import * as m from "motion/react-m";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/types";
import { Chip } from "@/components/ui/Chip";
import { ProjectCover } from "./ProjectCover";

type Props = {
  project: Project;
  index: number;
  onOpen: (project: Project) => void;
};

export function ProjectCard({ project, index, onOpen }: Props) {
  return (
    <m.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.45, delay: index * 0.07, ease: "easeOut" }}
      className="group relative flex flex-col overflow-hidden rounded-xl border border-line bg-surface transition-colors hover:border-accent/50"
    >
      <div className="relative aspect-[2/1] overflow-hidden border-b border-line">
        <ProjectCover
          project={project}
          className="size-full object-cover"
        />
        <span className="label-mono absolute left-3 top-3 rounded bg-bg/70 px-1.5 py-0.5 backdrop-blur">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div>
          <p className="label-mono mb-1">{project.category}</p>
          <h3 className="text-lg font-semibold leading-snug tracking-tight">{project.name}</h3>
        </div>

        <p className="text-sm leading-relaxed text-muted">{project.summary}</p>

        <div className="flex flex-wrap gap-1.5">
          {project.tech.slice(0, 4).map((t) => (
            <Chip key={t}>{t}</Chip>
          ))}
          {project.tech.length > 4 && <Chip tone="warn">+{project.tech.length - 4}</Chip>}
        </div>

        <button
          type="button"
          onClick={() => onOpen(project)}
          aria-label={`Open project: ${project.name}`}
          className="mt-auto inline-flex items-center gap-1.5 self-start text-sm font-medium text-accent after:absolute after:inset-0 after:content-[''] focus-visible:after:rounded-xl"
        >
          Open project
          <ArrowUpRight className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
        </button>
      </div>
    </m.article>
  );
}
