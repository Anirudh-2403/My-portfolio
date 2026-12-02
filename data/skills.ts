import type { SkillCategory } from "./types";

/** Grouped by category, with no percentage ratings. */
export const skills: SkillCategory[] = [
  { id: "programming", label: "Programming", items: ["Python", "SQL", "C#"] },
  {
    id: "game-dev",
    label: "Game Development",
    items: ["Unity", "Blender", "Inky (narrative scripting)"],
  },
  {
    id: "ai-automation",
    label: "AI & Automation",
    items: ["Prophet", "LSTM", "Linear Regression", "Prompt Engineering", "Workflow Automation"],
  },
  {
    id: "dev-tools",
    label: "Development Tools",
    items: ["Android Studio", "Anti Gravity", "Claude"],
  },
];
