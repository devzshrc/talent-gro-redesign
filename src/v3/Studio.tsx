import { ObjectArt } from "./Campus";

const marks = Array.from({ length: 12 }, (_, i) => i);
export function Studio({ kind, path }: { kind: number; path: string }) {
  const theme = /abroad/.test(path)
    ? "flight"
    : /assessment|career-audit|strength|personality/.test(path)
      ? "compass"
      : /counselling|communication|leadership/.test(path)
        ? "talk"
        : /internship|corporates|staff/.test(path)
          ? "work"
          : /resume|progress|card/.test(path)
            ? "paper"
            : /school|universit|college|alumni/.test(path)
              ? "campus"
              : /founder|startup/.test(path)
                ? "launch"
                : "learn";
  return (
    <div className="tg-poster" data-scene={theme} aria-hidden="true">
      <svg
        className="tg-engraving"
        viewBox="0 0 440 360"
        key={path}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <ellipse
          cx="220"
          cy="303"
          rx="133"
          ry="10"
          fill="currentColor"
          stroke="none"
          opacity=".09"
        />
        <g className="tg-etch">
          {theme === "flight" && (
            <>
              <ellipse
                cx="219"
                cy="180"
                rx="198"
                ry="80"
                transform="rotate(-22 219 180)"
                strokeDasharray="5 6"
              />
              <path
                d="M72 128h105q-9-12-27-10-12-28-42-8-25-2-36 18M283 261h124q-15-16-33-12-16-28-42-5-27-3-49 17"
                fill="#fffcf3"
              />
              <g className="printPlane"><path d="m299 59 84-23-38 59-15-24Z" fill="var(--signal)" />
              <path d="m330 71 53-35-49 44Z" fill="#fff9e4" /></g>
            </>
          )}
          {theme === "compass" && (
            <g transform="translate(220 177)">
              <circle r="141" />
              <circle r="134" />
              <circle r="117" strokeDasharray="1 6" />
              {marks.map((i) => (
                <path key={i} d="M0-134v14" transform={`rotate(${i * 30})`} />
              ))}
              <g className="tg-needle" transform="rotate(28)">
                <path d="M0-163 20 0 0 163-20 0Z" fill="#fffdf5" />
                <path d="M0-163 20 0H-20Z" fill="var(--signal)" />
                <path d="M0-163V163" />
                <circle r="13" fill="#fffdf5"/>
                <circle r="6" fill="currentColor"/>
              </g>
              <g opacity=".55">
                <path d="M-105 0h38M67 0h38M0-105v38M0 67v38" />
              </g>
            </g>
          )}
          {theme === "talk" && (
            <>
              <path
                d="M39 98q0-45 69-45t69 45q0 36-56 42l-15 27-10-28q-57-3-57-41Z"
                fill="#fffcf3"
              />
              <path
                d="M271 111q0-35 60-35t60 35q0 30-37 35l-17 22-6-21q-60-1-60-36Z"
                fill="var(--signal)"
              />
              <path d="M68 96h73" strokeDasharray="1 27" strokeWidth="9" />
              <path className="printCheck" pathLength="1" d="m315 110 11 9 21-21" stroke="white" strokeWidth="5" />
            </>
          )}
          {theme === "work" && (
            <>
              <path d="M20 273h400M30 264V152h57v112m-40-112v-20h24v20m-12-20V99M91 264V98l44-24v190m167 0V118h41v146m6 0V160h55v104" />
              {marks.slice(0, 6).map((i) => (
                <path
                  key={i}
                  d="M38 0h39m22-36h26m184 8h26m24 35h35"
                  strokeDasharray="4 7"
                  transform={`translate(0 ${171 + 15 * i})`}
                />
              ))}
              <g transform="translate(282 82)">
                <circle r="30" fill="#ffbe57" stroke="none" />
                <g className="printRays">
                  {marks.map(i => <path key={i} d="M0-36v-8" transform={`rotate(${i*30})`}/>)}
                </g>
              </g>
              <path d="M90 81Q164 33 216 72" strokeDasharray="4 5" />
            </>
          )}
          {theme === "paper" && (
            <g transform="rotate(-11 220 170)">
              <rect x="110" y="42" width="211" height="241" fill="#fffdf6" />
              <path d="M132 70h81m-81 18h43M132 116h158m-158 18h158m-158 18h158m-158 18h158" />
              <circle cx="302" cy="243" r="37" fill="var(--signal)" />
              <path className="printCheck" pathLength="1" d="m282 245 15 12 23-31" stroke="white" strokeWidth="5" />
            </g>
          )}
          {theme === "campus" && (
            <>
              <path
                d="M28 130 220 35l192 95ZM48 138h344v11H48zM32 275h376v10H32zm-8 13h392v9H24z"
                fill="#fffaf1"
              />
              <circle cx="220" cy="86" r="21" />
              <g transform="translate(220 86)">
                {marks.map(i => <path key={i} d="M0-18v3" transform={`rotate(${i*30})`}/>)}
                <path className="printHand" d="M0 0V-14" strokeWidth="2"/>
                <path d="M0 0l10 7" strokeWidth="2"/>
                <circle r="2" fill="currentColor"/>
              </g>
              {[62, 101, 320, 359].map((x) => (
                <path
                  key={x}
                  d="M0 150h17v125H0zm5 5v115m6-115v115"
                  transform={`translate(${x} 0)`}
                  fill="#fffaf1"
                />
              ))}
            </>
          )}
          {theme === "launch" && (
            <>
              <path d="M36 254Q210 285 343 82" strokeDasharray="6 7" />
              <g transform="translate(342 75) rotate(40)">
                <path
                  d="M-19 19Q-27-30 0-56 27-30 19 19Z"
                  fill="var(--signal)"
                />
                <circle cy="-16" r="9" fill="#fff" />
                <path d="m-10 25 10 32 10-32" fill="#ffc051" />
              </g>
            </>
          )}
          {theme === "learn" && (
            <>
              <path
                d="M41 91q102-24 179 25 77-49 179-25v183q-103-18-179 22-76-40-179-22Z"
                fill="#fffaf1"
              />
              <path d="M220 116v180M45 281l175 23 175-23" />
              {marks.slice(0, 8).map((i) => (
                <path
                  key={i}
                  d="M62 0q38-5 93 5m130 0q42-10 93-5"
                  transform={`translate(0 ${122 + i * 17})`}
                  opacity=".46"
                />
              ))}
            </>
          )}
        </g>
      </svg>
      {theme !== "compass" && <ObjectArt key={"object-" + path} kind={kind} />}
    </div>
  );
}
