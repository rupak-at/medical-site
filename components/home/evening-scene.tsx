/**
 * The logo's evening lake at landscape scale: hills on the far shore, the sun resting on
 * the water, and its reflection below. Original illustration, drawn in code.
 *
 * The sky and water halves are separate SVGs sharing one viewBox width and height, so the
 * sun and its reflection stay aligned at every screen size ("slice" scales both the same way).
 * Decorative: hidden from assistive technology.
 */

const VIEWBOX = "0 0 1440 240";
const SUN_X = 1000;
const SUN_R = 112;

export function SkyScene({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox={VIEWBOX} preserveAspectRatio="xMidYMax slice" className={className}>
      {/* Far shore */}
      <path
        d="M0 240V196C120 176 220 152 340 162C470 174 560 128 700 140C820 150 900 178 1000 172C1120 164 1220 128 1330 148C1390 158 1420 166 1440 170V240Z"
        fill="var(--neel-800)"
      />
      {/* The sun, resting on the waterline */}
      <path
        className="scene-sun"
        d={`M${SUN_X - SUN_R} 240a${SUN_R} ${SUN_R} 0 0 1 ${SUN_R * 2} 0Z`}
        fill="var(--haldi-400)"
      />
      {/* Near shore, the same colour as the water so the land meets the lake */}
      <path d="M0 240V148C90 128 200 118 300 148C380 172 460 206 560 240Z" fill="var(--neel-900)" />
      <path d="M1440 240V184C1380 174 1300 190 1240 214C1210 227 1190 235 1170 240Z" fill="var(--neel-900)" />
    </svg>
  );
}

const ripples = [
  { y: 20, half: 136, width: 12, opacity: 0.95, delay: 500 },
  { y: 54, half: 92, width: 10, opacity: 0.6, delay: 650 },
  { y: 86, half: 50, width: 8, opacity: 0.35, delay: 800 },
] as const;

export function WaterReflection({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox={VIEWBOX} preserveAspectRatio="xMidYMin slice" className={className}>
      {/* Faint lines of still water */}
      <path d="M1210 46H1380M1150 118H1290" stroke="var(--neel-800)" strokeWidth="3" strokeLinecap="round" />
      {/* The sun's reflection: the logo's ripples */}
      {ripples.map((r) => (
        <path
          key={r.y}
          className="scene-ripple"
          style={{ animationDelay: `${r.delay}ms` }}
          d={`M${SUN_X - r.half} ${r.y}H${SUN_X + r.half}`}
          stroke="var(--haldi-400)"
          strokeOpacity={r.opacity}
          strokeWidth={r.width}
          strokeLinecap="round"
        />
      ))}
    </svg>
  );
}
