import type { ComponentType } from "react";
import type { AppId } from "@/data/apps";
import { AboutApp } from "./AboutApp";
import { ContactApp } from "./ContactApp";
import { EducationApp } from "./EducationApp";
import { ExperienceApp } from "./ExperienceApp";
import { ProjectsApp } from "./ProjectsApp";
import { ResumeApp } from "./ResumeApp";
import { SkillsApp } from "./SkillsApp";
import { TerminalApp } from "./Terminal";
import { WelcomeApp } from "./WelcomeApp";

/** App id -> window content. */
export const appContent: Record<AppId, ComponentType> = {
  welcome: WelcomeApp,
  projects: ProjectsApp,
  about: AboutApp,
  experience: ExperienceApp,
  education: EducationApp,
  skills: SkillsApp,
  terminal: TerminalApp,
  resume: ResumeApp,
  contact: ContactApp,
};
