export const colors = [
  "var(--art-highlight)",
  "var(--art-sea)",
  "var(--art-shadow)",
  "var(--art-sun)",
  "var(--art-apricot)",
  "var(--art-sky)",
  "var(--art-mint)",
];

const glyphs = [
  /* 0: compass / discovery */
  <>
    <circle cx="20" cy="20" r="8.5" />
    <polygon points="20,14 22,20 20,26 18,20" fill="currentColor" stroke="none" />
  </>,
  /* 1: portfolio / builder */
  <>
    <rect x="11" y="14" width="18" height="13" rx="2" />
    <path d="M16 14v-2a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    <path d="M11 20h18" />
  </>,
  /* 2: growth / momentum */
  <>
    <path d="M12 25l5-6 4 4 7-8" />
    <path d="M23 15h5v5" />
  </>,
  /* 3: structured plan */
  <>
    <rect x="12" y="11" width="16" height="18" rx="2" />
    <path d="M16 16h8M16 20h8M16 24h5" />
  </>,
  /* 4: review / mentor */
  <>
    <path d="M12 13h16v11H18l-4 3v-3h-2V13Z" />
    <path d="M16 18h8" />
  </>,
  /* 5: cohort / institution */
  <>
    <path d="M11 18l9-4.5L29 18l-9 4.5L11 18Z" />
    <path d="M14.5 20v5c0 1.4 2.5 2.5 5.5 2.5s5.5-1.1 5.5-2.5v-5" />
  </>,
  /* 6: pathway / guide */
  <>
    <circle cx="15" cy="25" r="2.5" />
    <circle cx="25" cy="15" r="2.5" />
    <path d="M17.5 25H21a4 4 0 0 0 4-4v-3.5" />
  </>,
];

export function Friend({ id }: { id: number }) {
  const accent = colors[id % colors.length]!;
  return (
    <svg
      className="friend"
      data-character={
        ["scout", "builder", "runner", "planner", "editor", "coach", "guide"][
          id % 7
        ]
      }
      viewBox="0 0 40 40"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{ color: accent }}
    >
      <rect
        x="2"
        y="2"
        width="36"
        height="36"
        rx="10"
        fill="var(--surface-subtle, #f8fafc)"
        stroke="var(--line, #e2e8f0)"
        strokeWidth="1.2"
      />
      {glyphs[id % glyphs.length]}
    </svg>
  );
}
