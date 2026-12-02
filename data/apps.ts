import {
  FolderOpen,
  User,
  Briefcase,
  GraduationCap,
  Cpu,
  Terminal,
  FileText,
  Mail,
  Compass,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type AppId =
  | "welcome"
  | "projects"
  | "about"
  | "experience"
  | "education"
  | "skills"
  | "terminal"
  | "resume"
  | "contact";

export interface AppDef {
  id: AppId;
  label: string;
  icon: LucideIcon;
  defaultSize: { w: number; h: number };
  minSize: { w: number; h: number };
}

export const apps: AppDef[] = [
  {
    id: "welcome",
    label: "Welcome",
    icon: Compass,
    defaultSize: { w: 660, h: 610 },
    minSize: { w: 380, h: 320 },
  },
  {
    id: "projects",
    label: "Projects",
    icon: FolderOpen,
    defaultSize: { w: 780, h: 540 },
    minSize: { w: 420, h: 320 },
  },
  {
    id: "about",
    label: "About",
    icon: User,
    defaultSize: { w: 560, h: 440 },
    minSize: { w: 340, h: 280 },
  },
  {
    id: "experience",
    label: "Experience",
    icon: Briefcase,
    defaultSize: { w: 640, h: 480 },
    minSize: { w: 360, h: 300 },
  },
  {
    id: "education",
    label: "Education",
    icon: GraduationCap,
    defaultSize: { w: 560, h: 400 },
    minSize: { w: 340, h: 260 },
  },
  {
    id: "skills",
    label: "Skills",
    icon: Cpu,
    defaultSize: { w: 620, h: 500 },
    minSize: { w: 360, h: 300 },
  },
  {
    id: "terminal",
    label: "Terminal",
    icon: Terminal,
    defaultSize: { w: 680, h: 460 },
    minSize: { w: 400, h: 280 },
  },
  {
    id: "resume",
    label: "Résumé",
    icon: FileText,
    defaultSize: { w: 720, h: 580 },
    minSize: { w: 420, h: 340 },
  },
  {
    id: "contact",
    label: "Contact",
    icon: Mail,
    defaultSize: { w: 480, h: 380 },
    minSize: { w: 320, h: 260 },
  },
];

export const appMap = Object.fromEntries(apps.map((a) => [a.id, a])) as Record<AppId, AppDef>;
