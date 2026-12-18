import { useId } from "react";
import "./heroArt.css";

const ink = "var(--draft-ink)";
const face = "var(--draft-face)";
const edge = "var(--draft-edge)";
const accent = "var(--draft-accent)";
const shadow = "var(--draft-shadow)";

function Compass() {
  return (
    <>
      <ellipse cy="3" rx="43" ry="22" fill={shadow} stroke="none" />
      <path d="M-41-12v10a41 21 0 0 0 82 0v-10" fill={edge} />
      <path d="M-41-7a41 21 0 0 0 82 0" strokeWidth=".9" />
      <g transform="translate(0 -12) scale(1 .53)">
        <circle r="41" fill={face} />
        <circle r="36" strokeWidth="1" />
        {Array.from({ length: 32 }, (_, i) => (
          <path
            key={i}
            d={i % 4 ? "M0-35v3" : "M0-35v7"}
            transform={`rotate(${i * 11.25})`}
          />
        ))}
        <g className="draftNeedle">
          <path d="M-25 23 -7 -6 25 -23 7 6Z" fill={ink} />
          <path d="M-7-6 25-23 7 6Z" fill={accent} stroke={accent} />
          <circle r="4" fill={face} />
        </g>
      </g>
    </>
  );
}

function Workbench({ teaching }: { teaching: boolean }) {
  return (
    <g transform="translate(0 -5)">
      <path d="M-51 4 10-26 54-4 -6 28Z" fill={shadow} stroke="none" />
      {teaching ? (
        <path d="M-24-8v23m50-48V-5M-31 18l14-7m36-13 14-7" strokeWidth="3" />
      ) : (
        <>
          <path d="M-46 1 9-27 48-8V-3L-7 25 -46 6Z" fill={edge} />
          <path d="M-46 1 9-27 48-8 -7 20Z" fill={face} />
          <path
            d="M-29 0 9-19m-32 22 38-19m-32 22 38-19"
            strokeDasharray="3 3"
          />
          <path d="M-2 5 11-2 18 2 5 9Z" fill={edge} strokeWidth="1" />
        </>
      )}
      <g
        transform={
          teaching
            ? "translate(-33 -2) skewY(-26.565)"
            : "translate(-46 1) skewY(-26.565)"
        }
      >
        <rect x="-3" y="-46" width="60" height="46" rx="3" fill={edge} />
        <rect x="0" y="-44" width="60" height="46" rx="3" fill={face} />
        {teaching ? (
          <g>
            <path d="M9-9v-10h8v10zm14 0v-17h8v17Z" fill={edge} />
            <path d="M37-9v-25h8v25Z" fill={accent} stroke="none" />
            <path d="M58-2 42-20" strokeWidth="2.4" />
          </g>
        ) : (
          <g strokeWidth="2.8">
            <path d="M11-31h19m-13 8h20m-20 8h9" />
            <path d="M35-31h9m-12 16h16" stroke={accent} />
            <path d="M11-7h9" />
          </g>
        )}
      </g>
    </g>
  );
}

function Portfolio() {
  return (
    <>
      <path d="M-39 7 12-19 45-3 -10 24Z" stroke="none" fill={shadow} />
      <g transform="translate(-37 7) skewY(-26.565)">
        <path d="M0 0V-42H20L26-34H58V0Z" fill={edge} />
        <path d="M4-2V-37H53V-2Z" fill={face} />
        <path d="M10-5 14-29H63L58-5Z" fill={face} />
        <path d="M20-23h30m-31 5h20" strokeWidth="1.5" />
        <path d="M0 0 12 13H70L78-15H20L12 13" fill={accent} />
        <path
          d="M0 0 12 13 20-15 14-8H0Z"
          fill={ink}
          stroke="none"
          opacity=".28"
        />
        <path d="M27-7h18" stroke="#fff" strokeWidth="3" />
      </g>
    </>
  );
}

function Cohort() {
  return (
    <>
      {[
        [0, -11],
        [-22, 1],
        [22, 1],
        [0, 13],
      ].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y})`}>
          <ellipse cy="1" rx="15" ry="7" fill={shadow} stroke="none" />
          <path
            d="M-13-3v-6c0-14 26-14 26 0v6c0 8-26 8-26 0Z"
            fill={i === 3 ? accent : face}
          />
          <circle cy="-24" r="8" fill={face} />
        </g>
      ))}
    </>
  );
}

function Report() {
  return (
    <>
      {[20, 33, 49].map((h, i) => (
        <g key={i} transform={`translate(${(i - 1) * 22} ${(1 - i) * 11})`}>
          <g className="draftBar">
            <path d={`M-16 0v-${h}l16 8v${h}Z`} fill={edge} />
            <path d={`M0 8v-${h}l16-8v${h}Z`} fill={i === 2 ? accent : face} />
            <path d={`M-16 -${h}l16-8 16 8-16 8Z`} fill={face} />
          </g>
        </g>
      ))}
    </>
  );
}

export function HeroArt({ org = false }: { org?: boolean }) {
  const grid = useId();
  const stages: [string, string, React.JSX.Element][] = org
    ? [
        ["Plan a cohort", "Plan", <Cohort />],
        ["Run workshops", "Teach", <Workbench teaching />],
        ["Review projects", "Review", <Report />],
      ]
    : [
        ["Find your strengths", "Explore", <Compass />],
        ["Try a project", "Practise", <Workbench teaching={false} />],
        ["Build a portfolio", "Showcase", <Portfolio />],
      ];
  return (
    <svg
      className="careerFlight"
      viewBox="0 0 444 268"
      fill="none"
      aria-hidden="true"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <defs>
        <pattern id={grid} width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="5" cy="5" r=".85" fill="var(--sub)" opacity=".32" />
        </pattern>
      </defs>
      <rect x="5" y="5" width="434" height="252" fill={`url(#${grid})`} />
      <path
        d="M5 13V5h8m418 0h8v8M5 249v8h8m418 0h8v-8"
        stroke="var(--sub)"
        opacity=".35"
      />
      <g key={String(org)} stroke={ink} strokeWidth="1.65">
        {[0, 1].map((i) => (
          <g key={i} transform={`translate(${78 + i * 144} ${184 - i * 47})`}>
            <path d="M31-14 91-44l32 16" stroke={edge} strokeWidth="6" />
            <path
              d="M31-14 91-44l32 16"
              stroke={accent}
              strokeWidth="2"
              pathLength="1"
              className="draftTrace"
            />
            <circle className="draftBeacon" cx="91" cy="-44" r="7" stroke={accent} />
            <circle cx="91" cy="-44" r="4" fill={face} stroke={accent} />
          </g>
        ))}
        {stages.map(([label, brief, art], i) => (
          <g key={i} transform={`translate(${78 + i * 144} ${184 - i * 47})`}>
            <g
              className="draftStage"
              style={{ animationDelay: i * 110 + "ms" }}
            >
              <path d="M-64 11 0-21 64 11 0 43Z" fill={shadow} stroke="none" />
              <path d="M-63 0V6L0 38 63 6V0Z" fill={edge} />
              <path d="M-63 0 0-32 63 0 0 32Z" fill={face} />
              <path d="M0 32v6m9-7 12-6" stroke={accent} strokeWidth="2" />
              <g className="draftModel">{art}</g>
            </g>
            <path className="draftGuide" d="M-58 8v-7h7m102 0h7v7M-5 41h10" stroke={accent} strokeWidth="1.8"/>
            <text
              y="61"
              textAnchor="middle"
              stroke="var(--paper)"
              strokeWidth="5"
              paintOrder="stroke"
              fill="var(--fg)"
              fontSize="14"
              fontFamily="Geist, sans-serif"
              fontWeight="530"
            >
              <tspan className="draftFull">{label}</tspan>
              <tspan className="draftShort">{brief}</tspan>
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}
