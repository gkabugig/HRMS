// ORDEXA mark: eight rounded tiles around an empty centre, one in teal.
// "dark" = for dark surfaces (white tiles, bright teal); "light" = for light surfaces (navy tiles).
const TONES = {
  dark: { tile: "#ffffff", accent: "#20c8c8", text: "#ffffff" },
  light: { tile: "#07265a", accent: "#00a8b5", text: "#07265a" },
};
const CELLS: [number, number][] = [[0, 0], [1, 0], [2, 0], [0, 1], [2, 1], [0, 2], [1, 2], [2, 2]];

export function OrdexaMark({ size = 32, tone = "dark" }: { size?: number; tone?: keyof typeof TONES }) {
  const t = TONES[tone];
  return (
    <svg width={size} height={size} viewBox="0 0 248 248" role="img" aria-label="ORDEXA" className="shrink-0">
      {CELLS.map(([cx, cy]) => (
        <rect key={`${cx}${cy}`} x={cx * 87} y={cy * 87} width="74" height="74" rx="19" fill={cx === 2 && cy === 0 ? t.accent : t.tile} />
      ))}
    </svg>
  );
}

export default function OrdexaLogo({ tone = "dark", size = 32, subtitle }: { tone?: keyof typeof TONES; size?: number; subtitle?: string }) {
  const t = TONES[tone];
  return (
    <div className="flex items-center gap-2.5">
      <OrdexaMark size={size} tone={tone} />
      <div className="leading-tight">
        <p className="font-extrabold tracking-tight" style={{ color: t.text, fontSize: size * 0.6 }}>
          ORDE<span style={{ color: t.accent }}>X</span>A
        </p>
        {subtitle && <p className="text-[10px] uppercase tracking-[0.25em] text-[var(--sidebar-text)]">{subtitle}</p>}
      </div>
    </div>
  );
}
