"use client";

import { useState } from "react";
import { Check, Copy, FileText, GitBranch, UsersRound, Mail, Phone, Globe } from "lucide-react";
import { profile } from "@/data/profile";
import { Section } from "@/components/ui/Section";

export function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked: the visible link still works */
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? `${label} copied` : `Copy ${label}`}
      className="grid size-9 place-items-center rounded-lg border border-line-strong text-muted transition hover:border-accent/50 hover:text-accent"
    >
      {copied ? <Check className="size-4 text-accent" /> : <Copy className="size-4" />}
    </button>
  );
}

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
    <div className="glass flex items-center gap-4 rounded-xl p-4">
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
    </div>
  );
}

export function ContactSection() {
  const { github, linkedin, portfolio } = profile.links;

  return (
    <Section id="contact" index="07" title="Get in touch">
      <div className="grid gap-3 md:grid-cols-2">
        <Row icon={Mail} label="Email" value={profile.email} href={`mailto:${profile.email}`} copy={profile.email} />
        <Row icon={Phone} label="Phone" value={profile.phone} href={`tel:${profile.phone}`} copy={profile.phone} />
        {github && <Row icon={GitBranch} label="GitHub" value={github} href={github} />}
        {linkedin && <Row icon={UsersRound} label="LinkedIn" value={linkedin} href={linkedin} />}
        {portfolio && <Row icon={Globe} label="Website" value={portfolio} href={portfolio} />}
        <Row
          icon={FileText}
          label="Résumé"
          value="Download PDF"
          href={profile.resumePath}
        />
      </div>

      <a
        href={`mailto:${profile.email}?subject=${encodeURIComponent("Hello from your portfolio")}`}
        className="mt-5 inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-bg transition hover:brightness-110 active:scale-[0.98]"
      >
        <Mail className="size-4" aria-hidden /> Send an email
      </a>
    </Section>
  );
}
