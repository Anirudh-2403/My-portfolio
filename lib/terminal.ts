import { education } from "@/data/education";
import { experience } from "@/data/experience";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { skills } from "@/data/skills";

export type LineKind = "in" | "out" | "err" | "head" | "dim";
export interface Line {
  kind: LineKind;
  text: string;
}

export interface RunResult {
  lines: Line[];
  clear?: boolean;
  /** URL to open in a new tab (e.g. the résumé). */
  open?: string;
}

const out = (text: string): Line => ({ kind: "out", text });
const head = (text: string): Line => ({ kind: "head", text });
const dim = (text: string): Line => ({ kind: "dim", text });

export const commandNames = [
  "help",
  "about",
  "projects",
  "experience",
  "education",
  "skills",
  "resume",
  "contact",
  "clear",
] as const;

export const prompt = "guest@anirudh-os:~$";

export const welcome: Line[] = [
  head("ANIRUDH.OS terminal"),
  dim("Type `help` to list commands. Tab completes, ↑/↓ browse history."),
];

function findProject(q: string) {
  const s = q.toLowerCase();
  return projects.find((p) => p.slug === s || p.name.toLowerCase() === s);
}

const handlers: Record<string, (args: string[]) => RunResult> = {
  help: () => ({
    lines: [
      head("Available commands"),
      out("help         list commands"),
      out("about        who I am"),
      out("projects     list projects (projects <name> for details)"),
      out("experience   work experience"),
      out("education    education"),
      out("skills       skills by category"),
      out("resume       open my résumé (PDF)"),
      out("contact      how to reach me"),
      out("clear        clear the screen"),
    ],
  }),

  about: () => ({
    lines: [
      head(profile.name),
      out(profile.descriptor.join(" · ")),
      out(""),
      ...profile.about.flatMap((p) => [out(p), out("")]).slice(0, -1),
    ],
  }),

  projects: (args) => {
    if (args.length) {
      const p = findProject(args.join(" "));
      if (!p) {
        return {
          lines: [
            { kind: "err", text: `projects: no project named "${args.join(" ")}"` },
            dim(`Try: ${projects.map((x) => x.slug).join(", ")}`),
          ],
        };
      }
      return {
        lines: [
          head(p.name),
          dim(`${p.category} · ${p.tech.join(", ")}`),
          out(""),
          out(p.overview),
          out(""),
          ...p.contribution.map((c) => out(`- ${c}`)),
          ...(p.links?.github ? [out(""), out(`GitHub: ${p.links.github}`)] : []),
          ...(p.links?.demo ? [out(`Demo:   ${p.links.demo}`)] : []),
        ],
      };
    }
    return {
      lines: [
        head("Projects"),
        ...projects.flatMap((p) => [out(`${p.slug}`), dim(`  ${p.summary}`)]),
        out(""),
        dim("Details: projects <name>, e.g. projects king-run"),
      ],
    };
  },

  experience: () => ({
    lines: [
      head("Experience"),
      ...[...experience]
        .sort((a, b) => b.start.localeCompare(a.start))
        .flatMap((e) => [
          out(`${e.organisation} · ${e.role}`),
          dim(`  ${e.period}`),
          ...(e.highlights.length
            ? e.highlights.map((h) => out(`  - ${h}`))
            : [dim("  Role details coming soon.")]),
          out(""),
        ])
        .slice(0, -1),
    ],
  }),

  education: () => ({
    lines: [
      head("Education"),
      ...education.flatMap((e) => [
        out(`${e.institution}`),
        out(`  ${e.programme}${e.detail ? `, ${e.detail}` : ""}`),
        dim(`  ${e.period}`),
      ]),
    ],
  }),

  skills: () => ({
    lines: [
      head("Skills"),
      ...skills.map((s) => out(`${s.label.padEnd(24)} ${s.items.join(", ")}`)),
    ],
  }),

  resume: () => ({
    lines: [out("Opening résumé in a new tab..."), dim(`If nothing opens, go to ${profile.resumePath}`)],
    open: profile.resumePath,
  }),

  contact: () => ({
    lines: [
      head("Contact"),
      out(`Email  ${profile.email}`),
      out(`Phone  ${profile.phone}`),
      ...(profile.links.github ? [out(`GitHub    ${profile.links.github}`)] : []),
      ...(profile.links.linkedin ? [out(`LinkedIn  ${profile.links.linkedin}`)] : []),
      ...(profile.links.portfolio ? [out(`Website   ${profile.links.portfolio}`)] : []),
    ],
  }),

  clear: () => ({ lines: [], clear: true }),
};

export function run(input: string): RunResult {
  const [cmd, ...args] = input.trim().split(/\s+/);
  if (!cmd) return { lines: [] };
  const handler = handlers[cmd.toLowerCase()];
  if (!handler) {
    return {
      lines: [
        { kind: "err", text: `command not found: ${cmd}` },
        dim("Type `help` to see available commands."),
      ],
    };
  }
  return handler(args);
}

/** Tab completion: returns the completed input or a list of candidates. */
export function complete(input: string): { value: string; options: string[] } {
  const parts = input.split(/\s+/);
  const last = parts[parts.length - 1].toLowerCase();
  const pool: string[] =
    parts.length === 1
      ? [...commandNames]
      : parts[0].toLowerCase() === "projects" && parts.length === 2
        ? projects.map((p) => p.slug)
        : [];
  const options = pool.filter((c) => c.startsWith(last));
  if (options.length === 1) {
    return { value: [...parts.slice(0, -1), options[0]].join(" ") + " ", options };
  }
  if (options.length > 1) {
    let prefix = options[0];
    for (const o of options) while (!o.startsWith(prefix)) prefix = prefix.slice(0, -1);
    return { value: [...parts.slice(0, -1), prefix].join(" "), options };
  }
  return { value: input, options: [] };
}
