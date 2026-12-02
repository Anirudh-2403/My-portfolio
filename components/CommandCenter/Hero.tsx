"use client";

import * as m from "motion/react-m";
import { ArrowRight, FileText } from "lucide-react";
import { profile } from "@/data/profile";
import { HeroArtifact } from "./HeroArtifact";

const primaryBtn =
  "inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-bg transition hover:brightness-110 active:scale-[0.98]";
const secondaryBtn =
  "inline-flex items-center justify-center gap-2 rounded-lg border border-line-strong px-5 py-3 text-sm font-medium text-fg transition hover:border-accent/50 hover:bg-white/[0.04] active:scale-[0.98]";

export function Hero() {
  return (
    <div id="overview" data-section className="scroll-mt-6">
      <div className="relative py-2 sm:py-6">
        <div className="relative grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <h1 className="text-balance text-4xl font-medium leading-[1.05] tracking-tight sm:text-5xl xl:text-6xl">
              {profile.name.split(" ")[0].toUpperCase()}
              <br />
              <span className="text-muted">{profile.name.split(" ")[1].toUpperCase()}</span>
            </h1>

            <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-fg/90 sm:text-xl">
              {profile.headline}
            </p>

            <ul
              aria-label="Roles"
              className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[13px] text-muted sm:text-sm"
            >
              {profile.descriptor.map((d, i) => (
                <li key={d} className="flex items-center gap-3">
                  {d}
                  {i < profile.descriptor.length - 1 && (
                    <span aria-hidden className="text-accent">·</span>
                  )}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a href="#projects" className={primaryBtn}>
                    Explore projects <ArrowRight className="size-4" aria-hidden />
                  </a>
                  <a href={profile.resumePath} target="_blank" rel="noopener noreferrer" className={secondaryBtn}>
                    <FileText className="size-4" aria-hidden /> View résumé
                  </a>
            </div>

          </div>

          <m.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
            className="hidden sm:block"
          >
            <HeroArtifact />
          </m.div>
        </div>
      </div>
    </div>
  );
}
