import { FileText, Globe, GitBranch, Mail, Phone, UsersRound } from "lucide-react";
import { profile } from "@/data/profile";
import { CopyButton } from "@/components/CommandCenter/ContactSection";

function Row({
  icon: Icon,
  label,
  value,
  href,
  copy,
}: {
  icon: typeof Mail;
  label: string;
  value: string;
  href: string;
  copy?: string;
}) {
  return (
    <li className="flex items-center gap-3 rounded-xl border border-line bg-surface-2/50 p-3">
      <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-line-strong bg-surface-2 text-accent">
        <Icon className="size-4" aria-hidden />
      </span>
      <div className="min-w-0 flex-1">
        <p className="label-mono">{label}</p>
        <a href={href} className="block truncate text-sm font-medium hover:text-accent">
          {value}
        </a>
      </div>
      {copy && <CopyButton value={copy} label={label.toLowerCase()} />}
    </li>
  );
}

export function ContactApp() {
  const { github, linkedin, portfolio } = profile.links;
  return (
    <div className="space-y-4 p-5 sm:p-6">
      <ul className="space-y-2.5">
        <Row icon={Mail} label="Email" value={profile.email} href={`mailto:${profile.email}`} copy={profile.email} />
        <Row icon={Phone} label="Phone" value={profile.phone} href={`tel:${profile.phone}`} copy={profile.phone} />
        {github && <Row icon={GitBranch} label="GitHub" value={github} href={github} />}
        {linkedin && <Row icon={UsersRound} label="LinkedIn" value={linkedin} href={linkedin} />}
        {portfolio && <Row icon={Globe} label="Website" value={portfolio} href={portfolio} />}
        <Row icon={FileText} label="Résumé" value="Open PDF" href={profile.resumePath} />
      </ul>
      <a
        href={`mailto:${profile.email}?subject=${encodeURIComponent("Hello from your portfolio")}`}
        className="inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-bg hover:brightness-110"
      >
        <Mail className="size-4" aria-hidden /> Send an email
      </a>
    </div>
  );
}
