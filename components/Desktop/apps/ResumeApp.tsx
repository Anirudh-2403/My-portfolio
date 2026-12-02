import { Download, ExternalLink } from "lucide-react";
import { profile } from "@/data/profile";

export function ResumeApp() {
  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex flex-wrap items-center gap-2 border-b border-line bg-surface-2/40 px-3 py-2">
        <span className="label-mono mr-auto truncate">Anirudh-Lakhera-Resume.pdf</span>
        <a
          href={profile.resumePath}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-lg border border-line-strong px-3 py-1.5 text-[13px] hover:border-accent/50 hover:text-accent"
        >
          <ExternalLink className="size-3.5" aria-hidden /> Open in new tab
        </a>
        <a
          href={profile.resumePath}
          download
          className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3 py-1.5 text-[13px] font-semibold text-bg hover:brightness-110"
        >
          <Download className="size-3.5" aria-hidden /> Download
        </a>
      </div>
      <object
        data={`${profile.resumePath}#view=FitH`}
        type="application/pdf"
        aria-label="Résumé PDF"
        className="min-h-0 w-full flex-1 bg-white"
      >
        <div className="grid h-full place-items-center p-8 text-center text-sm text-muted">
          <p>
            Your browser can&apos;t preview PDFs here. Use <strong className="text-fg">Open in new tab</strong> or{" "}
            <strong className="text-fg">Download</strong> above.
          </p>
        </div>
      </object>
    </div>
  );
}
