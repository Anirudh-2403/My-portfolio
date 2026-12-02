"use client";

import type { ReactNode } from "react";
import { LazyMotion, MotionConfig, domAnimation } from "motion/react";

/** Respects reduced motion for every animation; loads only Motion's lighter feature set. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <div className="h-full">{children}</div>
      </MotionConfig>
    </LazyMotion>
  );
}
