import type { Person } from "./discovery";
import { accent, ink, paper, soft, shade } from "./SceneParts";

export type Illustration = Person["icon"];

const drawings = {
  school: (
    <g transform="rotate(-8 24 24)">
      <path d="M6 13q9-3 18 1 9-4 18-1v25q-11-3-18 1-8-4-18-1Z" fill={ink} />
      <path d="M8 10q8-2 16 1 9-3 16-1v24q-9-2-16 1-7-3-16-1Z" fill={paper} />
      <path d="M24 12v23m-12-18 8 1m-8 4 8 1m-8 4 5 .6" strokeWidth="1.5" />
      <path
        className="portraitDetail"
        d="M29 10V26l3-3 3 3V9"
        fill={accent}
        stroke="none"
      />
    </g>
  ),
  campus: (
    <>
      <path d="M12 20v10q11 9 24 0V20" fill={ink} />
      <path d="m4 19 20-9 20 9-20 9Z" fill={paper} />
      <path
        className="portraitDetail"
        d="m24 19 15 3v11m-2 3 2-4 2 4"
        stroke={accent}
        strokeWidth="2.6"
      />
      <circle cx="24" cy="19" r="2" fill={ink} stroke="none" />
    </>
  ),
  jobs: (
    <g transform="rotate(6 24 24)">
      <path d="M17 17v-5a2 2 0 0 1 2-2h10q2 0 2 2v5" strokeWidth="3" />
      <rect x="7" y="16" width="34" height="23" rx="4" fill={shade} />
      <path d="M7 25v-5q0-4 4-4h26q4 0 4 4v5q-18 6-34 0Z" fill={paper} />
      <rect
        className="portraitDetail"
        x="20.5"
        y="24"
        width="7"
        height="8"
        rx="2"
        fill={accent}
        strokeWidth="1.4"
      />
    </g>
  ),
  teacher: (
    <>
      <path d="M8 39V19h32v20Z" fill={shade} />
      <path d="M14 39V19l10-9 10 9v20Z" fill={paper} />
      <path d="m11 21 13-12 13 12M6 39h36" strokeWidth="2.6" />
      <circle className="portraitDetail" cx="24" cy="21" r="3" fill={soft} />
      <path d="M20 38v-7a4 4 0 0 1 8 0v7Z" fill={accent} stroke="none" />
    </>
  ),
  university: (
    <>
      <path d="M11 19h26v17H11Z" fill={paper} />
      <path d="M6 18 24 8l18 10v2H6ZM8 36h32v4H8Z" fill={soft} />
      <path d="M17 21v14m7-14v14m7-14v14M5 40h38" strokeWidth="2.8" />
      <circle
        className="portraitDetail"
        cx="24"
        cy="15"
        r="2.3"
        fill={accent}
        stroke="none"
      />
    </>
  ),
  employers: (
    <>
      <path d="M9 39V13l19-5v31Z" fill={paper} />
      <path d="M24 39V19h15v20Z" fill={soft} />
      <path d="M14 18h5m-5 6h5m-5 6h5M6 39h36" />
      <path
        className="portraitDetail"
        d="M29 25h5m-5 6h5"
        stroke={accent}
        strokeWidth="3"
      />
    </>
  ),
  government: (
    <>
      <path d="M24 17V6" />
      <path
        className="portraitDetail"
        d="M24 6h10l-2 3 2 3H24"
        fill={accent}
        stroke="none"
      />
      <path d="M13 26a11 11 0 0 1 22 0M9 27h30v11H9Z" fill={paper} />
      <path d="M11 26h26m-30 0h34M6 39h36" strokeWidth="2.5" />
      <path d="M15 31v4m18-4v4" />
      <path d="M21 38v-5a3 3 0 0 1 6 0v5Z" fill={accent} stroke="none" />
    </>
  ),
} satisfies Record<Illustration, React.JSX.Element>;

export function ServicePortrait({ art }: { art: Illustration }) {
  return (
    <svg
      className="serviceIcon audiencePortrait"
      viewBox="0 0 48 48"
      fill="none"
      stroke={ink}
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {drawings[art]}
    </svg>
  );
}
