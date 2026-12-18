import { useId } from "react";

const ink = "var(--glyph-ink, #18181b)";

const line = "var(--glyph-line, #e4e4e7)";
const surface = "#ffffff";

const accent = "var(--glyph-accent, var(--accent-mark))";

export type Subject =
  | "study"
  | "campus"
  | "work"
  | "teach"
  | "team"
  | "growth"
  | "file"
  | "startup"
  | "globe"
  | "search"
  | "portfolio"
  | "chat"
  | "lab"
  | "discover";

/**
 * Minimal architectural line-art icons for audience cards, service rows, and steps.
 */
function Glyph({ subject, accent }: { subject: Subject; accent: string }) {
  switch (subject) {
    case "discover":
      return (
        <>
          <circle cx="32" cy="32" r="14" stroke={ink} />
          <polygon
            points="32,22 35,32 32,42 29,32"
            fill={accent}
            stroke="none"
          />
          <circle cx="32" cy="32" r="2.2" fill={surface} stroke="none" />
        </>
      );
    case "study":
      return (
        <>
          <path
            d="M18 23h11a3 3 0 0 1 3 3v17a2 2 0 0 0-2-2H18V23Z"
            stroke={ink}
          />
          <path
            d="M46 23H35a3 3 0 0 0-3 3v17a2 2 0 0 1 2-2h12V23Z"
            stroke={ink}
          />
          <path d="M22 29h5M37 29h5" stroke={accent} />
        </>
      );
    case "campus":
      return (
        <>
          <path d="M16 28 32 20l16 8-16 8-16-8Z" stroke={ink} />
          <path d="M22 32v9c0 2 4.5 4 10 4s10-2 10-4v-9" stroke={ink} />
          <path d="M45 30v10" stroke={accent} />
        </>
      );
    case "work":
      return (
        <>
          <rect x="17" y="25" width="30" height="20" rx="3" stroke={ink} />
          <path d="M26 25v-3a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v3" stroke={ink} />
          <path d="M17 34h30" stroke={accent} />
        </>
      );
    case "teach":
      return (
        <>
          <rect x="16" y="20" width="32" height="20" rx="3" stroke={ink} />
          <path d="M24 46h16M32 40v6" stroke={ink} />
          <path d="M22 28h10M22 33h18" stroke={accent} />
        </>
      );
    case "team":
      return (
        <>
          <circle cx="25" cy="27" r="4.5" stroke={ink} />
          <circle cx="39" cy="27" r="4.5" stroke={accent} />
          <path d="M17 43c0-4 3.5-7 8-7s8 3 8 7" stroke={ink} />
          <path d="M35 36.5c3.5.5 6.5 3 6.5 6.5" stroke={accent} />
        </>
      );
    case "growth":
      return (
        <>
          <path d="M18 44h28" stroke={ink} />
          <path d="M20 38 28 30l5 5 11-12" stroke={accent} />
          <path d="M38 23h6v6" stroke={accent} />
        </>
      );
    case "file":
      return (
        <>
          <path d="M22 18h14l6 6v22H22V18Z" stroke={ink} />
          <path d="M36 18v6h6" stroke={ink} />
          <path d="M26 30h12M26 36h9" stroke={accent} />
        </>
      );
    case "startup":
      return (
        <>
          <path d="M32 17c5 3 8 9 8 16l-8 6-8-6c0-7 3-13 8-16Z" stroke={ink} />
          <circle cx="32" cy="28" r="2.5" fill={accent} stroke="none" />
          <path d="M26 42l6 4 6-4" stroke={accent} />
        </>
      );
    case "globe":
      return (
        <>
          <circle cx="32" cy="32" r="14" stroke={ink} />
          <ellipse cx="32" cy="32" rx="6" ry="14" stroke={accent} />
          <path d="M18 32h28" stroke={ink} />
        </>
      );
    case "search":
      return (
        <>
          <circle cx="30" cy="30" r="10" stroke={ink} />
          <path d="m37.5 37.5 7 7" stroke={accent} strokeWidth="2.4" />
        </>
      );
    case "portfolio":
      return (
        <>
          <rect x="17" y="21" width="30" height="22" rx="3" stroke={ink} />
          <path d="M17 28h30" stroke={ink} />
          <rect
            x="22"
            y="32"
            width="8"
            height="6"
            rx="1.5"
            fill={accent}
            stroke="none"
          />
          <path d="M34 33h8M34 37h6" stroke={ink} />
        </>
      );
    case "chat":
      return (
        <>
          <path d="M18 22h28v17H28l-7 5v-5h-3V22Z" stroke={ink} />
          <path d="M24 29h16M24 34h10" stroke={accent} />
        </>
      );
    case "lab":
      return (
        <>
          <path
            d="M27 19h10M29 19v9l-9 14a2 2 0 0 0 1.7 3h20.6a2 2 0 0 0 1.7-3l-9-14v-9"
            stroke={ink}
          />
          <path d="M24 37h16" stroke={accent} />
        </>
      );
  }
}

export function Blueprint({
  subject,
  mini = false,
}: {
  subject: Subject;
  mini?: boolean;
}) {
  const id = useId();

  if (mini) {
    return (
      <svg
        className="serviceIcon"
        viewBox="0 0 64 64"
        fill="none"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect
          x="2"
          y="2"
          width="60"
          height="60"
          rx="14"
          fill="var(--glyph-ground, var(--scene-tint))"
          stroke={line}
          strokeWidth="1.5"
        />
        <Glyph subject={subject} accent={accent} />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 320 200"
      fill="none"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <defs>
        <pattern id={id} width="24" height="24" patternUnits="userSpaceOnUse">
          <circle cx="12" cy="12" r="0.9" fill="#cbd5e1" />
        </pattern>
      </defs>
      <rect width="320" height="200" fill={`url(#${id})`} opacity="0.65" />
      <g stroke="var(--scene-line)" strokeWidth="1">
        <path
          d="M24 70h38q16 0 16 15v15h42m80 0h42v16q0 14 14 14h40"
          strokeDasharray="3 4"
        />
        <circle cx="24" cy="70" r="4" fill="var(--scene-paper)" />
        <circle cx="296" cy="130" r="4" fill={accent} stroke="none" />
      </g>
      <g transform="translate(108 48) scale(1.625)">
        <rect
          x="0"
          y="2"
          width="64"
          height="64"
          rx="14"
          fill="var(--scene-shadow)"
        />
        <rect
          width="64"
          height="64"
          rx="14"
          fill={surface}
          stroke={line}
          strokeWidth="1"
        />
        <Glyph subject={subject} accent={accent} />
      </g>
    </svg>
  );
}
