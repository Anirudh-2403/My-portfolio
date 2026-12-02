import { cn } from "@/lib/cn";

type Props = {
  children: React.ReactNode;
  tone?: "neutral" | "accent" | "azure" | "warn";
  className?: string;
};

const tones = {
  neutral: "border-line bg-white/[0.03] text-muted",
  accent: "border-accent/25 bg-accent/[0.07] text-accent",
  azure: "border-azure/25 bg-azure/[0.08] text-azure",
  warn: "border-dashed border-line-strong bg-transparent text-dim",
} as const;

export function Chip({ children, tone = "neutral", className }: Props) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-mono text-[13px] leading-5",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
