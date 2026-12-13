export const colors = [
  "#a433ff",
  "#00bd59",
  "#148aff",
  "#ff8700",
  "#fa528a",
  "#5653f6",
  "#0099a5",
];
export function Friend({ id }: { id: number }) {
  return (
    <svg
      className="friend"
      data-character={
        ["scout", "builder", "runner", "planner", "editor", "coach", "guide"][
          id
        ]
      }
      viewBox="0 0 40 40"
      aria-hidden="true"
      fill={colors[id]}
    >
      {
        [
          <path d="M14 7Q20 -2 26 7L38 29Q41 38 30 37L20 35 10 37Q-1 38 2 29Z" />,
          <path d="M3 10Q2 0 13 3L20 5 28 3Q39 1 37 12L35 20 37 29Q39 39 28 37L20 35 11 37Q1 39 3 28L5 20Z" />,
          <rect
            x="4"
            y="4"
            width="32"
            height="32"
            rx="9"
            transform="rotate(45 20 20)"
          />,
          <path d="M13 8A7 7 0 0 1 27 8A7 7 0 0 1 34 20A7 7 0 0 1 27 32A7 7 0 0 1 13 32A7 7 0 0 1 6 20A7 7 0 0 1 13 8" />,
          <circle cx="20" cy="20" r="18" />,
          <path d="M15 3Q20 0 25 3L36 11Q40 14 38 20L33 33Q32 37 27 37H13Q8 37 7 33L2 20Q0 14 4 11Z" />,
          <path d="M3 18a17 17 0 0 1 34 0v13q0 8-8 5l-5-2q-4-2-8 0l-5 2q-8 3-8-5Z" />,
        ][id]
      }
      <rect x="10" y="14" width="20" height="13" rx="6.5" fill="white" />
      <g className="eyes" fill="#17181b">
        <ellipse cx="18" cy="20" rx="1.6" ry="3" />
        <ellipse cx="24" cy="20" rx="1.6" ry="3" />
      </g>
    </svg>
  );
}
