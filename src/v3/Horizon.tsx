const row = Array.from({ length: 32 }, (_, i) => i);
export function Horizon({ org }: { org: boolean }) {
  return (
    <svg
      className="tg-campus"
      viewBox="0 0 1440 410"
      aria-hidden="true"
      fill="none"
    >
      <defs>
        <linearGradient id="wash" x2="0" y2="1">
          <stop stopColor="var(--wash)" stopOpacity="0" />
          <stop offset=".8" stopColor="var(--wash)" />
        </linearGradient>
        <pattern
          id="engrave"
          width="4"
          height="4"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(25)"
        >
          <path d="M0 0v4" stroke="#4d6359" opacity=".38" />
        </pattern>
        <g id="cloud" stroke="#aab8b3" fill="#fffcf5">
          <path d="M0 47q14-10 46-13 5-16 27-11 21-34 48-11 30-5 43 20 36 2 45 15Z" />
          <path d="M28 53h128m-103 6h63M77 27q8-13 24-10" />
        </g>
        <g id="tower">
          <path d="M-42 0v-117h84V0" fill="#f3dfb9" />
          <path d="M-45-117a45 45 0 0 1 90 0" fill="#61858b" />
          {row.slice(0, 7).map((i) => (
            <path
              key={i}
              d={`M0-162Q${(i - 3) * 14}-151 ${(i - 3) * 13}-117`}
              stroke="#fff4db"
            />
          ))}
          <path d="M0-162v-39" stroke="#78614d" strokeWidth="2" />
          <path d="M1-201l29 3-7 6 7 7-29-3Z" fill="var(--signal)" />
          {row.slice(0, 5).map((i) => (
            <path
              key={i}
              transform={`translate(${i * 16 - 32} -102)`}
              d="M-5 36V0a5 5 0 0 1 10 0v36Z"
              fill="#8b9c9a"
            />
          ))}
          <path d="M-48-116H48M-44-59H44" stroke="#b08e73" strokeWidth="5" />
        </g>
      </defs>
      <rect width="1440" height="410" fill="url(#wash)" />
      <g className="tg-ridge">
        <circle cx="1000" cy="238" r="83" fill="#ffce82" />
        <g className="tg-drift">
          <use href="#cloud" x="56" y="134" />
          <use href="#cloud" x="1010" y="188" />
        </g>
        <path
          d="M0 250 120 184 327 289 413 259 616 320 786 237 930 288 1077 223 1129 234 1330 167 1440 224V410H0"
          fill="#becfc8"
        />
        <path
          d="M0 250 120 184 85 254ZM327 289 413 259 381 302ZM930 288 1077 223 1015 297ZM1129 234 1330 167 1220 277Z"
          fill="url(#engrave)"
        />
        <path
          d="M0 240Q318 353 510 301T870 333Q1150 268 1440 245V410H0"
          fill="#93aaa1"
        />
      </g>
      <g className="tg-town">
        {row.map((i) => (
          <g
            key={i}
            transform={`translate(${i * 46} ${338 - (org ? Math.cos(i * 11) * 38 : Math.sin(i * 7) * 16)})`}
          >
            <path d="M0 145V0h47v145" fill={org ? "#d4e1ea" : "#ecd6b6"} />
            <path
              d={org ? "M0 0v-6h47v6Z" : "M-2 0 9-18h26L49 0Z"}
              fill={i % 3 ? "#b77856" : "#758f96"}
            />
            <path
              d="M8 6v13m10-13v13m10-13v13m10-13v13M8 25v13m10-13v13m10-13v13m10-13v13"
              stroke="#839399"
              strokeWidth="5"
            />
          </g>
        ))}
        <use href="#tower" transform="translate(85 388) scale(.9)" />
        <use href="#tower" transform="translate(1340 390) scale(.74)" />
        {row.map((i) => (
          <g
            key={i}
            transform={`translate(${i < 16 ? i * 16 : 1440 - (i - 16) * 16} 408) scale(${0.7 + 0.5 * Math.sin(i * 22)})`}
          >
            <path
              d="M0 0Q-29-23 0-116Q29-33 0 0"
              fill={i % 2 ? "#466d5c" : "#7b975e"}
            />
            <path d="M0-6v-90m0 41 8-22M0-23l-9-28" stroke="#c6ce9a" />
          </g>
        ))}
      </g>
      <path
        className="tg-swifts"
        d="M225 181q10-3 15 6 4-10 16-11m-65 19q8-1 12 5 4-7 10-7m35 15q8-2 11 3 4-6 10-6"
        stroke="#515b53"
        strokeWidth="2"
      />
      <g className="aerostat" transform="translate(373 103)">
        {org ? (
          <g className="bob" stroke="#23426d" strokeWidth="1.2">
            <path d="m-39 4-28-23 4 23-4 23Z" fill="#2364c2" />
            <path d="M-18 20v15h31l7-15" fill="#f8f3df" />
            <ellipse rx="55" ry="24" cy="4" fill="#3274d1" />
            <path d="M-55 4Q-5-15 55 4Q-5 21-55 4" fill="#f9f5e8" />
            <path d="M-13 30H9" strokeWidth="4" strokeDasharray="4 3" />
          </g>
        ) : (
          <g className="bob">
            <path d="M-14 39-7 60H7L14 39" stroke="#674835" />
            <path d="M-9 57H9l-2 13H-7Z" fill="#945534" />
            <path d="M-13 42C-87-68 87-68 13 42Z" fill="var(--signal)" />
            <path d="M-9 42Q-46-35 0-34Q46-35 9 42Z" fill="#fff6d4" />
            <path d="M-5 42Q-16-34 0-34Q16-34 5 42Z" fill="var(--signal)" />
          </g>
        )}
      </g>
      <g className="paper-flight">
      <path
        d="M1080 190c67 10 117-93 67-60s54 74 122-26"
        stroke="#986e55"
        strokeDasharray="4 6"
        strokeWidth="1.6"
      />
      <g className="bob">
        <path d="M1240 90l88-25-42 58-18-24Z" fill="var(--signal)" />
        <path d="m1268 99 60-34-54 46-9 10Z" fill="#ffe1ac" />
      </g>
      </g>
    </svg>
  );
}
