import { ExternalLink, GitBranch } from "lucide-react";
import type { Project, ProjectMedia } from "@/data/types";
import { Chip } from "@/components/ui/Chip";
import { cn } from "@/lib/cn";
import { ProjectCover } from "./ProjectCover";

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-2.5">
      <h3 className="label-mono !text-accent">{title}</h3>
      {children}
    </section>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2 text-sm leading-relaxed text-fg/90">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-accent" />
          {item}
        </li>
      ))}
    </ul>
  );
}

/** Heading above the project gallery. */
const MEDIA_LABEL = "Gallery";

function Gallery({ media }: { media: ProjectMedia[] }) {
  const images = media.filter((m) => m.type === "image");
  if (images.length === 0) return null;
  const portrait = images.every((m) => m.height > m.width);
  return (
    <Block title={MEDIA_LABEL}>
      <ul className={cn("grid items-start gap-3", portrait ? "grid-cols-3" : "grid-cols-2")}>
        {images.map((m) => (
          <li key={m.src} className={cn(!portrait && m.width / m.height > 3 && "col-span-2")}>
            <a
              href={m.src}
              target="_blank"
              rel="noopener noreferrer"
              className="block overflow-hidden rounded-lg border border-line transition-colors hover:border-accent/50"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={m.src}
                alt={m.alt}
                width={m.width}
                height={m.height}
                loading="lazy"
                decoding="async"
                className="h-auto w-full"
              />
              <span className="sr-only">Open full size in a new tab</span>
            </a>
          </li>
        ))}
      </ul>
    </Block>
  );
}

/** Case-study body shared by the Command Center dialog and the desktop Projects Explorer. */
export function ProjectDetail({ project, titleId }: { project: Project; titleId?: string }) {
  const hasLinks = project.links && (project.links.github || project.links.demo);
  return (
    <>
        <ProjectCover project={project} className="aspect-[2/1] w-full border-b border-line object-cover" />

        <div className="space-y-7 p-5 sm:p-7">
          <div>
            <p className="label-mono mb-1.5">{project.category}</p>
            <h2 id={titleId} className="text-2xl font-semibold tracking-tight sm:text-3xl">
              {project.name}
            </h2>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {project.tech.map((t) => (
                <Chip key={t} tone="accent">
                  {t}
                </Chip>
              ))}
            </div>
          </div>

          <Block title="Overview">
            <p className="text-sm leading-relaxed text-fg/90">{project.overview}</p>
          </Block>

          <Block title="My contribution">
            <BulletList items={project.contribution} />
          </Block>

          {project.media && <Gallery media={project.media} />}

          {project.process && project.process.length > 0 && (
            <Block title="Development process">
              <BulletList items={project.process} />
            </Block>
          )}

          {project.challenges && project.challenges.length > 0 && (
            <Block title="Challenges & learnings">
              <BulletList items={project.challenges} />
            </Block>
          )}

          {hasLinks && (
            <div className="flex flex-wrap gap-3 border-t border-line pt-5">
              {project.links?.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-line-strong px-4 py-2.5 text-sm hover:border-accent/50 hover:text-accent"
                >
                  <GitBranch className="size-4" aria-hidden /> Source on GitHub
                </a>
              )}
              {project.links?.demo && (
                <a
                  href={project.links.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-bg hover:brightness-110"
                >
                  <ExternalLink className="size-4" aria-hidden /> Live demo
                </a>
              )}
            </div>
          )}
        </div>

    </>
  );
}
