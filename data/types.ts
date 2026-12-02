export type CoverMotif = "runner" | "network" | "branches" | "forecast";

export type ProjectMedia = {
  type: "image" | "video";
  src: string;
  alt: string;
  /** Pixel size of the file; reserves space so the page does not jump while it loads. */
  width: number;
  height: number;
};

export type Project = {
  slug: string;
  name: string;
  /** One-line description shown on cards. */
  summary: string;
  category: "Game Development" | "AI & Machine Learning";
  tech: string[];
  /** Longer overview for the case-study view. */
  overview: string;
  /** Bullets describing what was built / done, taken from the résumé. */
  contribution: string[];
  /** Optional sections: hidden in the UI until filled in. */
  process?: string[];
  challenges?: string[];
  media?: ProjectMedia[];
  links?: { github?: string; demo?: string };
  /** Generative cover art used until real screenshots are added to `media`. */
  cover: { motif: CoverMotif; tone: "accent" | "azure" };
  /** Optional real cover image in /public/images/projects. Overrides generated art. */
  coverImage?: string;
};

export type ExperienceEntry = {
  id: string;
  organisation: string;
  role: string;
  period: string;
  start: string; // ISO month, used for sorting
  /** Bullet points. Leave empty and set `needsDetails` when unconfirmed. */
  highlights: string[];
  needsDetails?: boolean;
};

export type EducationEntry = {
  id: string;
  institution: string;
  programme: string;
  detail?: string;
  period: string;
};

export type SkillCategory = {
  id: string;
  label: string;
  items: string[];
};
