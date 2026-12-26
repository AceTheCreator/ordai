/**
 * Original geometric illustrations for Ordai.
 * Duotone gradient (amber → ember → plum) on hairline construction lines.
 * Each SVG takes a unique `id` so gradient defs don't collide.
 */

type ArtProps = { id: string; className?: string };

function Defs({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={`${id}-g`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#f6c58a" />
        <stop offset="0.55" stopColor="#ff6a2b" />
        <stop offset="1" stopColor="#6b3a52" />
      </linearGradient>
      <linearGradient id={`${id}-v`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#f6c58a" />
        <stop offset="1" stopColor="#ff6a2b" />
      </linearGradient>
    </defs>
  );
}

/** Customer agents: a dot-matrix voice core emitting signal arcs. */
export function AgentArt({ id, className = "" }: ArtProps) {
  const dots: { x: number; y: number; o: number }[] = [];
  for (let r = 0; r < 9; r++)
    for (let c = 0; c < 9; c++) {
      const x = 70 + c * 10;
      const y = 80 + r * 10;
      const d = Math.hypot(x - 110, y - 120);
      if (d <= 42) dots.push({ x, y, o: 1 - d / 52 });
    }
  return (
    <svg viewBox="0 0 320 240" className={className} aria-hidden fill="none">
      <Defs id={id} />
      <rect x="56.5" y="66.5" width="108" height="108" stroke="currentColor" strokeOpacity=".3" strokeDasharray="4 4" />
      {dots.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r="2.2" fill={`url(#${id}-g)`} opacity={Math.max(0.25, d.o)} />
      ))}
      {[70, 100, 130, 160].map((r, i) => (
        <path
          key={r}
          d={`M ${110 + r * Math.cos(-0.75)} ${120 + r * Math.sin(-0.75)} A ${r} ${r} 0 0 1 ${110 + r * Math.cos(0.75)} ${120 + r * Math.sin(0.75)}`}
          stroke={`url(#${id}-v)`}
          strokeWidth={i === 0 ? 3 : 1.5}
          opacity={1 - i * 0.2}
        />
      ))}
      <path d="M 196 120 h 92" stroke="currentColor" strokeOpacity=".25" strokeDasharray="2 4" />
      <rect x="284" y="116" width="8" height="8" fill="#ff6a2b" />
    </svg>
  );
}

/** Marketing & creative: stacked ad variants, the winner in front. */
export function CreativeArt({ id, className = "" }: ArtProps) {
  return (
    <svg viewBox="0 0 320 240" className={className} aria-hidden fill="none">
      <Defs id={id} />
      <rect x="150.5" y="30.5" width="110" height="140" stroke="currentColor" strokeOpacity=".25" strokeDasharray="4 4" />
      <rect x="120.5" y="50.5" width="110" height="140" className="fill-ink" stroke="currentColor" strokeOpacity=".35" />
      <g>
        <rect x="90" y="70" width="110" height="140" fill={`url(#${id}-g)`} />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <line key={i} x1="90" x2="200" y1={88 + i * 18} y2={88 + i * 18} className="stroke-ink" strokeOpacity=".35" />
        ))}
        <rect x="104" y="180" width="44" height="14" className="fill-ink" />
      </g>
      {/* test result bars */}
      <g transform="translate(232 150)">
        {[18, 30, 52].map((h, i) => (
          <rect key={i} x={i * 14} y={60 - h} width="8" height={h} fill={i === 2 ? "#ff6a2b" : "currentColor"} opacity={i === 2 ? 1 : 0.3} />
        ))}
      </g>
      <path d="M 60 70 v 140 M 52 70 h 16 M 52 210 h 16" stroke="currentColor" strokeOpacity=".3" />
    </svg>
  );
}

/** Workflow automation: work routed through a chain of agents. */
export function AutomationArt({ id, className = "" }: ArtProps) {
  const nodes = [
    [40, 60],
    [40, 180],
    [130, 120],
    [210, 60],
    [210, 180],
  ];
  return (
    <svg viewBox="0 0 320 240" className={className} aria-hidden fill="none">
      <Defs id={id} />
      <path
        d="M 52 66 H 90 V 126 H 124 M 52 186 H 90 V 126 M 142 126 H 176 V 66 H 204 M 176 126 V 186 H 204 M 222 66 H 250 V 120 M 222 186 H 250 V 120"
        stroke="currentColor"
        strokeOpacity=".35"
      />
      {nodes.map(([x, y], i) => (
        <rect key={i} x={x} y={y} width="12" height="12" className={i === 2 ? "fill-signal" : "fill-ink"} stroke="currentColor" strokeOpacity=".6" />
      ))}
      <rect x="250" y="90" width="60" height="60" fill={`url(#${id}-g)`} />
      <rect x="262.5" y="102.5" width="35" height="35" className="stroke-ink" strokeOpacity=".45" />
      {[70, 96, 160].map((x) => (
        <circle key={x} cx={x} cy={x === 160 ? 126 : x === 70 ? 66 : 126} r="2" fill="#f6c58a" />
      ))}
    </svg>
  );
}

/** Custom AI: a faceted block, built to spec. */
export function CustomArt({ id, className = "" }: ArtProps) {
  return (
    <svg viewBox="0 0 320 240" className={className} aria-hidden fill="none">
      <Defs id={id} />
      <rect x="70.5" y="20.5" width="180" height="200" stroke="currentColor" strokeOpacity=".2" strokeDasharray="4 4" />
      <path d="M160 40 L235 82 L160 124 L85 82 Z" fill="#f6c58a" />
      <path d="M85 82 L160 124 V206 L85 164 Z" fill={`url(#${id}-g)`} />
      <path d="M235 82 L160 124 V206 L235 164 Z" className="fill-ink" stroke="#ff6a2b" />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <line key={i} x1={170 + i * 10} y1={118 - i * 5.6} x2={170 + i * 10} y2={200 - i * 5.6} stroke="#ff6a2b" strokeOpacity=".7" />
      ))}
      <path d="M 255 40 h 30 M 270 40 v 30" stroke="currentColor" strokeOpacity=".4" />
    </svg>
  );
}

/** Core mark: nested squares, used as the hub in "Why Ordai". */
export function CoreArt({ id, className = "" }: ArtProps) {
  return (
    <svg viewBox="0 0 160 160" className={className} aria-hidden fill="none">
      <Defs id={id} />
      <rect x="0.5" y="0.5" width="159" height="159" className="fill-ink" />
      {[18, 34, 50].map((p, i) => (
        <rect
          key={p}
          x={p + 0.5}
          y={p + 0.5}
          width={159 - p * 2}
          height={159 - p * 2}
          stroke={`url(#${id}-g)`}
          strokeOpacity={0.35 + i * 0.3}
        />
      ))}
      <rect x="66" y="66" width="28" height="28" fill={`url(#${id}-g)`} />
      {[
        [80, 8],
        [152, 80],
        [80, 152],
        [8, 80],
      ].map(([x, y], i) => (
        <rect key={i} x={x - 2} y={y - 2} width="4" height="4" fill="#f6c58a" />
      ))}
    </svg>
  );
}

/** Process: three ascending blocks (Discovery → Build → Run). */
export function ProcessArt({ id, className = "" }: ArtProps) {
  return (
    <svg viewBox="0 0 320 320" className={className} aria-hidden fill="none">
      <Defs id={id} />
      <rect x="40.5" y="40.5" width="240" height="240" stroke="currentColor" strokeOpacity=".15" />
      <rect x="60.5" y="200.5" width="60" height="60" stroke="currentColor" strokeOpacity=".5" strokeDasharray="4 4" />
      <rect x="130" y="140" width="60" height="120" className="fill-ink-3" stroke="currentColor" strokeOpacity=".4" />
      <rect x="200" y="80" width="60" height="180" fill={`url(#${id}-v)`} />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
        <line key={i} x1="200" x2="260" y1={100 + i * 20} y2={100 + i * 20} className="stroke-ink" strokeOpacity=".3" />
      ))}
      <path d="M 90 190 L 160 130 L 230 70" stroke="#ff6a2b" strokeDasharray="3 5" />
      <rect x="226" y="66" width="8" height="8" fill="#ff6a2b" />
    </svg>
  );
}

/** Small industry icons (24×24). */
export function IndustryIcon({ i, className = "" }: { i: number; className?: string }) {
  const c = "#ff6a2b";
  const a = "#f6c58a";
  const icons = [
    // real estate: house outline
    <g key="0">
      <path d="M4 11 12 4l8 7v9H4z" stroke={a} strokeWidth="1.5" />
      <rect x="10" y="14" width="4" height="6" fill={c} />
    </g>,
    // clinics: cross
    <g key="1">
      <path d="M9 4h6v5h5v6h-5v5H9v-5H4V9h5z" stroke={a} strokeWidth="1.5" />
      <rect x="10.5" y="10.5" width="3" height="3" fill={c} />
    </g>,
    // home services: wrench-ish square + diagonal
    <g key="2">
      <rect x="4" y="4" width="8" height="8" fill={c} />
      <path d="M12 12l8 8" stroke={a} strokeWidth="2" />
    </g>,
    // schools/hospitals/logistics: stacked bars
    <g key="3">
      {[0, 1, 2, 3].map((k) => (
        <rect key={k} x={4 + k * 4.5} y={20 - (k + 1) * 4} width="2.5" height={(k + 1) * 4} fill={k === 3 ? c : a} />
      ))}
    </g>,
    // banks/fintech: columns
    <g key="4">
      <path d="M3 9h18L12 3z" fill={c} />
      {[5, 10.5, 16].map((x) => (
        <rect key={x} x={x} y="11" width="3" height="7" fill={a} />
      ))}
      <rect x="3" y="19" width="18" height="2" fill={a} />
    </g>,
    // property developers: crane / tower
    <g key="5">
      <rect x="6" y="8" width="7" height="13" stroke={a} strokeWidth="1.5" />
      <path d="M9.5 8V3h11" stroke={a} strokeWidth="1.5" />
      <rect x="18" y="5" width="3" height="4" fill={c} />
    </g>,
  ];
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden fill="none">
      {icons[i % icons.length]}
    </svg>
  );
}
