import alpine from "./media/alpine.webp";

export function Horizon({ organization }: { organization: boolean }) {
  return (
    <div className="horizon" data-org={organization} aria-hidden="true">
      <div className="valley">
        <img src={alpine} alt="" fetchPriority="high" />
        <svg
          className="lakeLight"
          viewBox="0 0 200 60"
          preserveAspectRatio="none"
          stroke="white"
          strokeLinecap="round"
        >
          <path d="M38 8h12m45 7h7m39 12h17M72 44h6m40 8h12" />
          <path d="M78 6h16m-34 18h8m53-6h14m-93 18h13m40 19h6" />
          <path d="M18 16h15m51 13h7m53-20h9m-23 30h8M65 54h4" />
        </svg>
        {organization ? <Viaduct /> : <Flight />}

        <svg className="lakeBoat" viewBox="0 0 40 58" fill="none">
          <path d="M23 1v40M4 41h32l-5 5H10Z" fill="#142f4e" stroke="#142f4e" />
          <path d="M21 4v34H6Q17 20 21 4" fill="#fffdf6" />
          <path d="M25 16v22h9Z" fill="var(--accent-mark)" />
          <path d="M10 49h23m-19 3h10m-6 3h9" stroke="#274d73" opacity=".5" />
          <path
            d="M16 47Q4 51-21 50m43-3q20 4 35 3"
            stroke="#fff"
            opacity=".85"
          />
          <path d="M13 53H-9m35 1h15" stroke="#fff" opacity=".55" />
        </svg>
      </div>
    </div>
  );
}

function Flight() {
  return (
    <svg
      className="ridgeBirds"
      viewBox="0 0 110 54"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
    >
      {[
        [6, 31, 0.65],
        [25, 15, 0.88],
        [58, 29, 1],
        [48, 44, 0.58],
        [86, 5, 0.72],
      ].map(([x, y, size], i) => (
        <g
          key={i}
          transform={`translate(${x} ${y}) scale(${size}) rotate(${i % 2 ? -9 : 8})`}
        >
          <path
            d="M0 0Q7-1 10 5Q13-1 21-2"
            strokeWidth="1.65"
            style={{ animationDelay: `-${i * 0.47}s` }}
          />
        </g>
      ))}
    </svg>
  );
}

/* A long span across the pass, with short approaches on each shore. */
function Viaduct() {
  return (
    <svg
      className="viaduct"
      viewBox="0 0 480 100"
      preserveAspectRatio="none"
      fill="none"
    >
      <g stroke="currentColor" strokeLinecap="round">
        <g className="bridgeTrain" stroke="none">
          <path
            d="M0 48v-6h60q6 0 10 6Z"
            fill="#e0eeff"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M2 45h59"
            stroke="#245a96"
            strokeWidth="2.6"
            strokeDasharray="4 3"
          />
          <path d="M22 42v6m22-6v6" stroke="currentColor" strokeWidth="1.5" />
        </g>
        <path d="M0 53H480" strokeWidth="4" />
        <path d="M0 49H480" />
        <path
          d="M4 53Q94 49 133 5Q240 91 347 5Q386 49 476 53"
          strokeWidth="2"
        />
        {[133, 347].map((x) => (
          <g key={x}>
            <path d={`M${x} 3v51`} strokeWidth="4" />
            <path d={`M${x} 55v39`} strokeWidth="7" />
            <path d={`M${x - 7} 95h14`} strokeWidth="4" />
            <path d={`M${x - 1} 6v44`} stroke="#d4e8ff" opacity=".7" />
          </g>
        ))}
        {Array.from({ length: 21 }, (_, i) => {
          const x = (i + 1) / 22;
          return (
            <path key={i} d={`M${133 + 214 * x} ${5 + 172 * x * (1 - x)}V52`} />
          );
        })}
        {[0, 1].map((i) => (
          <g key={i} transform={i ? "translate(480 0) scale(-1 1)" : undefined}>
            {[0.3, 0.45, 0.58, 0.69, 0.79, 0.88, 0.95].map((t) => (
              <path
                key={t}
                d={`M${4 + 180 * t - 51 * t * t} ${53 - 8 * t - 40 * t * t}V52`}
              />
            ))}
            <path d="M58 54v32M99 54v32" strokeWidth="5" />
          </g>
        ))}
      </g>
    </svg>
  );
}
