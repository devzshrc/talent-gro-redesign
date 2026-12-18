export const ink = "var(--scene-ink)",
  paper = "var(--scene-paper)",
  tint = "var(--scene-tint)",
  soft = "var(--scene-light)",
  accent = "var(--accent-mark)",
  line = "var(--scene-line)",
  shade = "var(--scene-shade)";
type Point = { x: number; y: number; scale?: number };
export function Pin({ x, y, scale = 1 }: Point) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path className="artPin" d="M0 0Q-28-33 0-35Q28-33 0 0Z" fill={accent} />
      <circle className="artPin" cy="-23" r="5" fill={paper} stroke="none" />
    </g>
  );
}
export function Star({ x, y, small = false }: Point & { small?: boolean }) {
  return (
    <path
      className="artPulse"
      d="M0-11Q1 0 10 0Q1 1 0 11Q-1 1-10 0Q-1 0 0-11Z"
      transform={`translate(${x} ${y}) scale(${small ? 0.6 : 1})`}
      fill={accent}
      stroke="none"
    />
  );
}
export function Person({
  x,
  y,
  scale = 1,
  color = ink,
}: Point & { color?: string }) {
  return (
    <g
      transform={`translate(${x} ${y}) scale(${scale})`}
      fill={color}
      stroke="none"
    >
      <circle r="9" cy="-9" />
      <path d="M-16 16Q-15-3 0 3Q15-3 16 16Z" />
    </g>
  );
}
export function Pencil({ x, y, angle }: Point & { angle: number }) {
  return (
    <g
      className="artPencil"
      transform={`translate(${x} ${y}) rotate(${angle})`}
    >
      <path d="M-6-36V33L0 47 6 33V-36Z" fill={paper} />
      <path d="M-6-35V31H6V-35Z" fill={accent} />
      <path d="M-6-27H6M0 40V45" strokeWidth="3" />
    </g>
  );
}
export function Page({ x, y, w, h }: Point & { w: number; h: number }) {
  return <rect x={x} y={y} width={w} height={h} rx="4" fill={paper} />;
}
