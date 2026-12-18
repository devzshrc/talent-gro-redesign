const ink = "var(--scene-ink)",
  paper = "var(--scene-paper)",
  shade = "var(--scene-shade)",
  accent = "var(--accent-mark)",
  edge = "var(--scene-line)";

function Compass() {
  return (
    <>
      <circle r="42" cy="3" fill={shade} />
      <circle r="42" fill={paper} />
      <circle r="36" stroke={edge} />
      {Array.from({ length: 32 }, (_, i) => (
        <path
          key={i}
          transform={`rotate(${i * 11.25})`}
          d={i % 4 ? "M0-36v3" : "M0-36v7"}
          strokeWidth={i % 4 ? 1 : 2}
        />
      ))}
      <g transform="rotate(32)">
        <g className="artNeedle">
          <path d="M-8 0 0-29 8 0 0 29Z" fill={ink} />
          <path d="M-8 0 0-29 8 0Z" fill={accent} stroke={accent} />
          <circle r={4} fill={paper} />
        </g>
      </g>
    </>
  );
}
function Book() {
  return (
    <g transform="rotate(9)">
      <path
        d="M-50-25Q-21-31 0-22Q21-31 50-25V34Q21 27 0 37Q-23 28-50 34Z"
        fill={ink}
      />
      <path
        d="M-45-31Q-17-35 0-26Q17-35 45-31V27Q19 22 0 32Q-19 22-45 27Z"
        fill={paper}
      />
      <path d="M0-26V31M-4-22V25" stroke={edge} />
      {[0, 1, 2, 3, 4].map((i) => (
        <path
          key={i}
          transform={`translate(0 ${7 * i})`}
          d="M-36-18q14-1 24 3m23 0q13-5 24-3"
          stroke={edge}
        />
      ))}
      <path
        className="artBookmark"
        d="M18-32v27l6-6 6 5v-27"
        fill={accent}
        stroke="none"
      />
    </g>
  );
}
function Case() {
  return (
    <g transform="rotate(-9)">
      <path d="M-15-20v-9q0-7 7-7H8q7 0 7 7v9" strokeWidth="5" />
      <rect x="-44" y="-23" width="88" height="60" rx="9" fill={shade} />
      <path d="M-44-15q0-9 9-9h70q9 0 9 9V2Q0 17-44 2Z" fill={paper} />
      <rect
        x="-8"
        y="2"
        width="16"
        height="16"
        rx="4"
        fill={accent}
        stroke={paper}
      />
      <path d="M-3 9H3" stroke={paper} />
    </g>
  );
}
function Globe() {
  return (
    <>
      <path d="M0 37V47m-18 0h36M-16 35A39 39 0 1 0 16-36" strokeWidth="3" />
      <g transform="rotate(23)">
        <circle r="33" fill={paper} />
        <ellipse rx="16" ry="33" stroke={edge} />
        <path d="M-33 0H33M0-33V33M-29-15H29M-29 15H29" stroke={edge} />
      </g>
      <ellipse
        rx="52"
        ry="14"
        transform="rotate(-27)"
        stroke={accent}
        strokeWidth="2.5"
        strokeDasharray="108 125"
      />
      <path d="M38-31l13 1-5 13-2-9Z" stroke={accent} fill={accent} />
    </>
  );
}
function Hall() {
  return (
    <>
      <path d="M-43-11H43V30H-43Z" fill={shade} />
      {[-35, -12, 12, 35].map((x) => (
        <rect key={x} x={x - 5} y="-10" width="10" height="40" fill={paper} />
      ))}
      <path d="M-52-16 0-44 52-16V-10H-52Z" fill={paper} />
      <circle cy="-25" r="6" fill={accent} stroke="none" />
      <path d="M-47 29H47V35H52V41H-52V35H-47Z" fill={paper} />
      <path d="M-47 35H47" />
    </>
  );
}
function SearchLens() {
  return (
    <>
      <path d="M6 9 38 41" stroke={ink} strokeWidth="11" />
      <circle cx="-11" cy="-9" r="32" fill={shade} strokeWidth="3" />
      <circle cx="-11" cy="-9" r="27" fill={paper} stroke={edge} />
      <circle cx="-11" cy="-17" r="8" fill={accent} stroke="none" />
      <path d="M-26 6q15-23 30 0Q-10 20-26 6" fill={accent} stroke="none" />
    </>
  );
}
function Dialogue() {
  return (
    <>
      <path
        d="M-36-36H18Q28-36 28-26V-3Q28 7 18 7H-20L-36 21V7Q-46 7-46-3V-26Q-46-36-36-36Z"
        fill={paper}
      />
      <path d="M-30-20H11M-30-11H-8" stroke={edge} strokeWidth="3" />
      <path
        d="M-2-7H37Q47-7 47 3V20Q47 30 37 30H33V42L18 30H-2Q-12 30-12 20V3Q-12-7-2-7Z"
        fill={accent}
        stroke={paper}
      />
      {[6, 18, 30].map((cx) => (
        <circle
          className="artReply"
          key={cx}
          cx={cx}
          cy="12"
          r="3"
          fill={paper}
          stroke="none"
        />
      ))}
    </>
  );
}
export const objects = {
  Compass,
  Book,
  Globe,
  Case,
  Hall,
  SearchLens,
  Dialogue,
};
