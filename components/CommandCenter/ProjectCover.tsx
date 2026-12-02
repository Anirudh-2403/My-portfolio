import type { Project } from "@/data/types";

/**
 * Generative cover art, used until real screenshots are added.
 * Abstract motifs only: no fake UI, no fake data labels.
 */
function Iso({ x, y, s = 16, c }: { x: number; y: number; s?: number; c: string }) {
  const h = s * 0.5;
  return (
    <g>
      <polygon points={`${x},${y - s} ${x + s},${y - h} ${x},${y} ${x - s},${y - h}`} fill={c} fillOpacity="0.9" />
      <polygon points={`${x - s},${y - h} ${x},${y} ${x},${y + s} ${x - s},${y + h}`} fill={c} fillOpacity="0.35" />
      <polygon points={`${x + s},${y - h} ${x},${y} ${x},${y + s} ${x + s},${y + h}`} fill={c} fillOpacity="0.55" />
    </g>
  );
}

function Runner({ c }: { c: string }) {
  return (
    <g>
      {[0, 1, 2].map((i) => (
        <polygon
          key={i}
          points={`${40 + i * 70},${220 - i * 0} ${190 + i * 70},${20 + i * 0} ${230 + i * 70},${40} ${80 + i * 70},${240}`}
          fill="none"
          stroke={c}
          strokeOpacity="0.28"
          transform="translate(-20 0)"
        />
      ))}
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <line key={i} x1={70 + i * 36} y1={238 - i * 4} x2={140 + i * 36} y2={118 - i * 8} stroke={c} strokeOpacity="0.1" />
      ))}
      <Iso x={250} y={110} s={13} c={c} />
      <Iso x={300} y={80} s={13} c="var(--color-muted)" />
      <Iso x={160} y={170} s={20} c={c} />
      <circle cx="205" cy="140" r="4" fill={c} />
      <circle cx="224" cy="128" r="4" fill={c} fillOpacity="0.7" />
      <circle cx="243" cy="116" r="4" fill={c} fillOpacity="0.45" />
    </g>
  );
}

function Network({ c }: { c: string }) {
  const xs = [60, 140, 220, 300, 360];
  const ys = [50, 120, 190];
  return (
    <g>
      {ys.map((y) => (
        <line key={y} x1="20" y1={y} x2="380" y2={y} stroke="var(--color-line-strong)" strokeWidth="6" strokeLinecap="round" />
      ))}
      {xs.map((x) => (
        <line key={x} x1={x} y1="20" x2={x} y2="220" stroke="var(--color-line-strong)" strokeWidth="6" strokeLinecap="round" />
      ))}
      {ys.map((y, i) => (
        <line
          key={`f${y}`}
          x1="20"
          y1={y}
          x2="380"
          y2={y}
          stroke={c}
          strokeOpacity="0.85"
          strokeWidth="2"
          strokeDasharray="6 34"
          className="flow-line"
          style={{ animationDuration: `${2 + i * 0.7}s` }}
        />
      ))}
      {xs.flatMap((x) =>
        ys.map((y) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="6" fill="var(--color-surface)" stroke={c} strokeOpacity="0.7" strokeWidth="2" />
        )),
      )}
      <circle cx="220" cy="120" r="10" fill={c} fillOpacity="0.2" stroke={c} />
    </g>
  );
}

function Branches({ c }: { c: string }) {
  return (
    <g fill="none" strokeLinecap="round">
      <path d="M30 120 H90" stroke={c} strokeWidth="2" />
      {[
        [90, 120, 170, 70],
        [90, 120, 170, 170],
      ].map(([x1, y1, x2, y2], i) => (
        <path key={i} d={`M${x1} ${y1} C ${x1 + 45} ${y1}, ${x2 - 45} ${y2}, ${x2} ${y2}`} stroke={c} strokeOpacity="0.8" strokeWidth="2" />
      ))}
      {[
        [170, 70, 260, 30],
        [170, 70, 260, 85],
        [170, 170, 260, 150],
        [170, 170, 260, 210],
      ].map(([x1, y1, x2, y2], i) => (
        <path key={i} d={`M${x1} ${y1} C ${x1 + 45} ${y1}, ${x2 - 45} ${y2}, ${x2} ${y2}`} stroke={c} strokeOpacity="0.5" strokeWidth="2" />
      ))}
      {[30, 85, 150, 210].map((y, i) => (
        <g key={y}>
          <path d={`M260 ${y} H320`} stroke="var(--color-line-strong)" strokeDasharray="3 5" />
          <circle cx="330" cy={y} r="7" fill={i === 1 ? c : "var(--color-surface-2)"} stroke={c} strokeOpacity="0.8" />
        </g>
      ))}
      {[[90, 120], [170, 70], [170, 170]].map(([x, y]) => (
        <circle key={`${x}${y}`} cx={x} cy={y} r="6" fill="var(--color-surface)" stroke={c} strokeWidth="2" />
      ))}
      <circle cx="30" cy="120" r="8" fill={c} />
    </g>
  );
}

function Forecast({ c }: { c: string }) {
  const hist =
    "M20 170 L50 150 L80 162 L110 120 L140 135 L170 95 L200 110 L230 80";
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      {[60, 110, 160, 210].map((y) => (
        <line key={y} x1="20" y1={y} x2="380" y2={y} stroke="var(--color-line)" />
      ))}
      <path d={hist} stroke="var(--color-muted)" strokeWidth="2" />
      <path d="M230 80 L380 40 L380 130 Z" fill={c} fillOpacity="0.12" stroke="none" />
      <path d="M230 80 C 290 70, 330 70, 380 85" stroke={c} strokeWidth="2.5" strokeDasharray="6 6" className="flow-line" />
      <line x1="230" y1="30" x2="230" y2="220" stroke="var(--color-line-strong)" strokeDasharray="2 5" />
      <circle cx="230" cy="80" r="5" fill={c} />
    </g>
  );
}

export function ProjectCover({ project, className }: { project: Project; className?: string }) {
  if (project.coverImage) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={project.coverImage}
        alt={`${project.name} cover image`}
        width={1200}
        height={600}
        loading="lazy"
        decoding="async"
        className={className}
      />
    );
  }

  const c = project.cover.tone === "accent" ? "var(--color-accent)" : "var(--color-azure)";
  const Motif = { runner: Runner, network: Network, branches: Branches, forecast: Forecast }[
    project.cover.motif
  ];

  return (
    <svg
      viewBox="0 0 400 240"
      role="img"
      aria-label={`${project.name} cover illustration`}
      preserveAspectRatio="xMidYMid slice"
      className={className}
    >
      <rect width="400" height="240" fill="var(--color-surface-2)" />
      <Motif c={c} />
    </svg>
  );
}
