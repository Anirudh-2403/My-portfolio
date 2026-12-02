"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Project } from "@/data/types";
import { Header } from "./Header";
import { Sidebar } from "./Sidebar";
import { Hero } from "./Hero";
import { InfoStrip } from "./InfoStrip";
import { FeaturedProjects } from "./FeaturedProjects";
import { ExperienceStrip } from "./ExperienceStrip";
import { EducationSection } from "./EducationSection";
import { SkillsSection } from "./SkillsSection";
import { AboutSection } from "./AboutSection";
import { ContactSection } from "./ContactSection";
import { ProjectDialog } from "./ProjectDialog";
import dynamic from "next/dynamic";

// Desktop view (window manager, apps, palette) loads only when it is opened.
const Desktop = dynamic(() => import("@/components/Desktop/Desktop").then((m) => m.Desktop), {
  ssr: false,
  loading: () => (
    <div className="os-backdrop grid h-full place-items-center">
      <p className="label-mono">booting desktop…</p>
    </div>
  ),
});

export function CommandCenter() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState("overview");
  const [navOpen, setNavOpen] = useState(false);
  const [openProject, setOpenProject] = useState<Project | null>(null);
  const [mode, setMode] = useState<"command" | "desktop">("command");

  const closeNav = useCallback(() => setNavOpen(false), []);
  const closeProject = useCallback(() => setOpenProject(null), []);

  // Scroll-spy: highlight the section nearest the top of the pane.
  useEffect(() => {
    const root = scrollerRef.current;
    if (!root) return;
    const sections = Array.from(root.querySelectorAll<HTMLElement>("[data-section]"));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (visible) setActive(visible.target.id);
      },
      { root, rootMargin: "-15% 0px -70% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [mode]);

  if (mode === "desktop") return <Desktop onExit={() => setMode("command")} />;

  return (
    <div className="os-backdrop flex h-full flex-col">
      <a
        href="#main"
        className="sr-only z-[70] rounded-lg bg-accent px-4 py-2 font-semibold text-bg focus:not-sr-only focus:fixed focus:left-3 focus:top-3"
      >
        Skip to content
      </a>

      <Header onOpenNav={() => setNavOpen(true)} onOpenDesktop={() => setMode("desktop")} />

      <div className="flex min-h-0 flex-1">
        <Sidebar active={active} open={navOpen} onClose={closeNav} />

        <main
          id="main"
          ref={scrollerRef}
          tabIndex={-1}
          className="scroll-pane smooth-scroll min-w-0 flex-1 overflow-y-auto outline-none"
        >
          <div className="mx-auto flex max-w-[88rem] flex-col gap-14 px-4 py-6 sm:px-8 sm:py-8">
            <div className="space-y-4">
              <Hero />
              <InfoStrip />
            </div>
            <FeaturedProjects onOpen={setOpenProject} />
            <ExperienceStrip />
            <EducationSection />
            <SkillsSection />
            <AboutSection />
            <ContactSection />

            <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-line pt-6 font-mono text-[13px] text-dim">
              <span>© Anirudh Lakhera</span>
              <span>ANIRUDH.OS · Dashboard view</span>
            </footer>
          </div>
        </main>
      </div>

      <ProjectDialog project={openProject} onClose={closeProject} />
    </div>
  );
}
