/**
 * Single source of truth for personal details.
 * Links set to `null` are hidden everywhere until you add a verified URL.
 */
export const profile = {
  name: "Anirudh Lakhera",
  headline: "I build at the intersection of code, creativity & intelligent systems.",
  descriptor: ["Software Engineer", "Game Developer", "AI & Automation"],
  email: "anirudh.lakhera.12345@gmail.com",
  phone: "7011416807",
  /** Drop your résumé at public/resume/Anirudh-Lakhera-Resume.pdf */
  resumePath: "/resume/Anirudh-Lakhera-Resume.pdf",
  links: {
    github: null as string | null,
    linkedin: null as string | null,
    portfolio: null as string | null,
  },
  about: [
    "I'm a B.Tech CSE graduate from UPES with a background in Graphics and Gaming. I like turning programming fundamentals into things people can play and use, from games to AR/VR applications.",
    "I work with AI tools and agents, and I pick up new ones quickly. My projects so far are Unity and Blender games and a Python machine-learning forecasting model.",
  ],
  languages: [
    { name: "English" },
    { name: "German", level: "Basic" },
    { name: "Hindi" },
  ],
  /** Shown in the info strip. */
  keyTech: ["Unity", "C#", "Python", "Blender", "SQL"],
} as const;
