/**
 * Decorative "system core": a chip at the centre, two counter-rotating orbits
 * carrying technology tags, and a scan line. Pure SVG + CSS animation.
 * Labels come from the data files, so nothing here is invented.
 */
const orbit = ["Unity", "C#", "Python", "Blender", "LSTM", "Prophet", "SQL", "Inky"];

function polar(index: number, total: number, r: number, offset = 0) {
  const angle = (index / total) * Math.PI * 2 + offset;
  return { x: 210 + Math.cos(angle) * r, y: 210 + Math.sin(angle) * r };
}

function Tag({
  x,
  y,
  text,
  tone,
  className,
}: {
  x: number;
  y: number;
  text: string;
  tone: "accent" | "azure";
  className: string;
}) {
  const w = text.length * 8.4 + 22;
  const stroke = tone === "accent" ? "var(--color-accent)" : "var(--color-azure)";
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className={className}>
      <rect
        x={-w / 2}
        y={-12}
        width={w}
        height={24}
        rx={7}
        fill="var(--color-surface-2)"
        stroke={stroke}
        strokeOpacity={0.45}
      />
      <text
        textAnchor="middle"
        y={4.5}
        fontFamily="var(--font-mono)"
        fontSize={13}
        fill={stroke}
      >
        {text}
      </text>
      </g>
    </g>
  );
}

export function HeroArtifact() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[26rem]">
      <svg
        viewBox="0 0 420 420"
        role="img"
        aria-label="Animated system core with technologies orbiting a central chip"
        className="size-full"
      >
        <defs>
          <radialGradient id="core-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#c2f542" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#c2f542" stopOpacity="0" />
          </radialGradient>
          <clipPath id="chip-clip">
            <rect x="158" y="158" width="104" height="104" rx="16" />
          </clipPath>
        </defs>

        <circle cx="210" cy="210" r="200" fill="url(#core-glow)" />

        {/* static rings */}
        <circle cx="210" cy="210" r="200" fill="none" stroke="var(--color-line)" />
        <circle cx="210" cy="210" r="168" fill="none" stroke="var(--color-line-strong)" strokeDasharray="2 6" />
        <circle cx="210" cy="210" r="108" fill="none" stroke="var(--color-line)" />

        {/* data flow lines */}
        {[0, 90, 180, 270].map((deg) => (
          <line
            key={deg}
            x1="210"
            y1="158"
            x2="210"
            y2="60"
            transform={`rotate(${deg} 210 210)`}
            stroke="var(--color-accent)"
            strokeOpacity="0.35"
            strokeDasharray="4 6"
          />
        ))}

        {/* one orbit; tags stay upright while it turns */}
        <g className="orbit-a">
          {orbit.map((t, i) => {
            const p = polar(i, orbit.length, 168, -Math.PI / 2);
            return <Tag key={t} x={p.x} y={p.y} text={t} tone={i % 2 ? "azure" : "accent"} className="orbit-label" />;
          })}
        </g>

        {/* chip pins */}
        {[0, 1, 2, 3].map((i) => {
          const o = 176 + i * 22;
          return (
            <g key={i} stroke="var(--color-accent)" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round">
              <line x1={o} y1="148" x2={o} y2="158" />
              <line x1={o} y1="262" x2={o} y2="272" />
              <line x1="148" y1={o} x2="158" y2={o} />
              <line x1="262" y1={o} x2="272" y2={o} />
            </g>
          );
        })}

        {/* chip body */}
        <rect
          x="158"
          y="158"
          width="104"
          height="104"
          rx="16"
          fill="var(--color-surface-2)"
          stroke="var(--color-accent)"
          strokeOpacity="0.6"
        />
        <g clipPath="url(#chip-clip)">
          {[184, 210, 236].map((p) => (
            <g key={p} stroke="var(--color-line)">
              <line x1={p} y1="158" x2={p} y2="262" />
              <line x1="158" y1={p} x2="262" y2={p} />
            </g>
          ))}
          <rect x="158" y="150" width="104" height="2" fill="var(--color-accent)" opacity="0.25" />
        </g>
        <rect x="190" y="190" width="40" height="40" rx="8" fill="var(--color-bg)" stroke="var(--color-accent)" strokeOpacity="0.8" />
        <text
          x="210"
          y="215"
          textAnchor="middle"
          fontFamily="var(--font-mono)"
          fontSize="15"
          fontWeight="700"
          fill="var(--color-accent)"
        >
          {"{ }"}
        </text>
      </svg>
    </div>
  );
}
