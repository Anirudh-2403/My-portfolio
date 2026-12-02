"use client";

import { projects } from "@/data/projects";
import type { Project } from "@/data/types";
import { Section } from "@/components/ui/Section";
import { ProjectCard } from "./ProjectCard";

export function FeaturedProjects({ onOpen }: { onOpen: (project: Project) => void }) {
  return (
    <Section id="projects" index="02" title="Featured projects">
      <div className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-4">
        {projects.map((p, i) => (
          <ProjectCard key={p.slug} project={p} index={i} onOpen={onOpen} />
        ))}
      </div>
    </Section>
  );
}
