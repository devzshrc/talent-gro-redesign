const ink = "#28334a";
const leaf = "#478975";
const orange = "#f27043";
const blue = "#4772ce";

function Plant({ x, scale = 1 }: { x: number; scale?: number }) {
  return (
    <g transform={`translate(${x} 204) scale(${scale})`}>
      <path
        d="M0 -15 Q-5 -56 -22 -55 Q-24 -28 0 -15 M0 -22 Q3 -56 21 -51 Q20 -29 0 -22"
        fill={leaf}
      />
      <path d="M0 -19 Q-19 -74 1 -77 Q16 -66 0 -19" fill="#79ab80" />
      <path d="M-15 -23 H15 L11 0 H-11Z" fill="#ce7550" />
      <path d="M-15 -22 H15" stroke="#f6aa75" strokeWidth="5" />
    </g>
  );
}

// Each figure faces right in local coordinates. Arms pivot around the shoulder.
function Person({
  x,
  shirt,
  hair = 0,
  standing = false,
  flip = false,
  dark = false,
  gesture = false,
}: {
  x: number;
  shirt: string;
  hair?: number;
  standing?: boolean;
  flip?: boolean;
  dark?: boolean;
  gesture?: boolean;
}) {
  const skin = dark ? "#b96845" : "#edaa76";
  return (
    <g
      transform={`translate(${x} ${standing ? 90 : 114}) scale(${flip ? -1 : 1} 1)`}
    >
      {!standing && (
        <g fill="#607784">
          <path d="M-25 21 Q-24 15 -15 17 L-9 53 H22 V61 H-21 Z" />
          <path
            d="M-15 60 L-20 90 M12 60 L17 90"
            stroke={ink}
            strokeWidth="3"
          />
        </g>
      )}
      <path
        d={
          standing
            ? "M-15 49 H16 L22 111 H8 L0 68 L-6 111 H-19Z"
            : "M-15 43 H13 L39 50 L44 86 H31 L23 62 H-6 Q-16 62 -15 43"
        }
        fill={ink}
      />
      <path
        d={
          standing
            ? "M-20 108 H-6 L1 114 H-20Z M7 108 H22 L30 114 H7Z"
            : "M30 84 H44 L52 90 H30Z"
        }
        fill="#192331"
      />
      {hair === 1 && <path d="M-14 -8 Q-29 5 -22 37 L9 36 L6 -5Z" fill={ink} />}
      <path d="M-17 51 L-15 23 Q-12 9 2 10 Q16 10 17 30 L19 51Z" fill={shirt} />
      <path d="M-5 3 V15 Q4 21 7 13 V3" fill={skin} />
      <g className="office-head">
        <path
          d="M-12 -8 Q-7 -24 12 -14 L14 -4 L17 1 L14 2 Q14 14 3 11 Q-12 9 -12 -8"
          fill={skin}
        />
        <path
          d="M-9 6 Q-23 -11 -9 -19 Q1 -25 10 -19 Q22 -18 14 -10 L3 -12 L0 -3 Q-8 -8 -5 2Z"
          fill={ink}
        />
        {hair === 1 && <circle cx="-13" cy="-17" r="10" fill={ink} />}
        {hair === 2 && (
          <path
            d="M-12 -6 Q-23 -6 -17 -17 Q-18 -25 -8 -23 Q0 -31 7 -23 Q19 -26 18 -15 Q13 -8 5 -12Z"
            fill={ink}
          />
        )}
        <circle cx="10" cy="-4" r="1.45" fill={ink} />
        <path d="M8 5 Q10 7 13 5" fill="none" stroke={ink} strokeWidth="1.2" />
        {hair === 2 && (
          <g stroke={ink} fill="none" strokeWidth="1.4">
            <circle cx="10" cy="-4" r="5" />
            <path d="M5 -5 L-4 -7" />
          </g>
        )}
      </g>
      <g
        className={gesture ? "office-point" : "office-write"}
        strokeLinecap="round"
        fill="none"
      >
        <path
          d={gesture ? "M0 24 L24 29 L44 7" : "M0 24 L11 39 L41 39"}
          stroke={skin}
          strokeWidth="9"
        />
        <path
          d={gesture ? "M0 24 L19 28" : "M0 24 L9 37"}
          stroke={shirt}
          strokeWidth="14"
        />
        <path
          d={gesture ? "M43 9 L50 0" : "M39 39 L45 40"}
          stroke={skin}
          strokeWidth="5"
        />
        {!gesture && <path d="M40 33 L45 43" stroke={ink} strokeWidth="2" />}
      </g>
    </g>
  );
}

function Board({ kind }: { kind: string }) {
  return (
    <g transform="translate(92 36)">
      <rect width="116" height="66" rx="4" fill="#46423b" opacity=".09" y="4" />
      <rect
        width="116"
        height="66"
        rx="4"
        fill={kind === "school" ? "#316862" : "#fffefa"}
        stroke="#363329"
        strokeOpacity=".13"
        strokeWidth="2"
      />
      {kind === "school" ? (
        <g fill="none" stroke="#fff6cd" strokeWidth="1.6">
          {[0, 60, 120].map((a) => (
            <ellipse
              key={a}
              transform={`rotate(${a} 58 33)`}
              cx="58"
              cy="33"
              rx="28"
              ry="10"
            />
          ))}
          <circle cx="58" cy="33" r="4" fill="#ffc469" />
          <circle cx="86" cy="33" r="3" fill="white" className="office-atom" />
        </g>
      ) : kind === "college" || kind === "schools" ? (
        <>
          {[orange, "#f4c04f", blue, leaf, "#f4c04f", orange].map((c, i) => (
            <rect
              key={i}
              x={16 + (i % 3) * 31}
              y={12 + Math.floor(i / 3) * 23}
              width="21"
              height="16"
              rx="2"
              fill={c}
              opacity=".78"
              transform={`rotate(${i % 2 ? 4 : -4} 58 33)`}
            />
          ))}
        </>
      ) : kind === "campus" ? (
        <g fill={ink}>
          <path d="M36 32 V46 Q58 59 80 46 V32Z" />
          <path d="M16 26 L58 10 L100 26 L58 42Z" fill={blue} />
          <path d="M91 29 V48" stroke={orange} strokeWidth="3" />
          <circle cx="91" cy="49" r="4" fill={orange} />
        </g>
      ) : kind === "government" ? (
        <g fill={blue}>
          <path d="M25 25 L58 9 L91 25Z M26 50 H90 V55 H26Z" />
          {[32, 48, 64, 80].map((n) => (
            <rect key={n} x={n} y="28" width="5" height="19" />
          ))}
        </g>
      ) : (
        <>
          {[17, 28, 23, 39].map((h, i) => (
            <rect
              className="office-bar"
              key={i}
              x={18 + i * 22}
              y={54 - h}
              width="13"
              height={h}
              rx="2"
              fill={i === 3 ? orange : blue}
              opacity={0.45 + i * 0.17}
            />
          ))}
          <path
            d="M15 29 L44 16 L66 21 L93 8"
            stroke={ink}
            strokeWidth="2"
            fill="none"
          />
        </>
      )}
    </g>
  );
}

export function Room({ kind, index }: { kind: string; index: number }) {
  const org = ["schools", "campus", "employer", "government"].includes(kind);
  const talk = ["schools", "professional", "government"].includes(kind);
  const lab = kind === "school";
  const laptop = !lab && kind !== "schools";
  return (
    <svg
      className="office-room"
      viewBox="0 0 300 218"
      preserveAspectRatio="xMidYMax meet"
      aria-hidden="true"
    >
      <rect
        x="-400"
        y="-160"
        width="1100"
        height="378"
        fill={
          (org
            ? ["#e3eefb", "#f8ecda", "#e1f0e9", "#e7e9fc"]
            : ["#ffead3", "#e3eef5", "#f8e4db"])[index]
        }
      />
      {org && (
        <g>
          <rect x="0" y="-120" width="300" height="120" fill="#c5def0" />
          {[0, 1, 2, 3].map((n) => (
            <path
              key={n}
              d={`M${n * 100} -110v110`}
              stroke="#fff"
              strokeWidth="9"
            />
          ))}
          <path d="M0 -5H300" stroke="#fff" strokeWidth="10" />
        </g>
      )}
      <path
        d="M0 0 H300 L278 17 H22Z M0 0 L22 17 V184 L0 207Z"
        fill={ink}
        opacity=".07"
      />
      <path
        d="M-400 205 H0 L22 184 H278 L300 205 H700 V218 H-400Z"
        fill="#d9b88f"
        opacity=".57"
      />
      <path d="M300 0 L278 17 V184 L300 205Z" fill="#fff" opacity=".45" />
      {index % 2 ? (
        <g>
          <rect x="224" y="38" width="46" height="82" rx="3" fill="#ac7757" />
          {[0, 1, 2].map((row) => (
            <g key={row} transform={`translate(228 ${42 + row * 26})`}>
              <rect width="38" height="22" fill="#785444" />
              {["#fbda92", "#e37953", "#e6f3ec", "#8fb1c8", leaf].map(
                (color, i) => (
                  <rect
                    key={i}
                    x={i * 7}
                    y={((row + i) % 3) * 3}
                    width="6"
                    height={22 - ((row + i) % 3) * 3}
                    fill={color}
                  />
                ),
              )}
            </g>
          ))}
        </g>
      ) : (
        <g>
          <rect x="232" y="34" width="37" height="89" rx="17" fill="#fffdf5" />
          <path d="M236 117 V54 A14 14 0 0 1 265 54 V117Z" fill="#b6d8ed" />
          <path d="M236 111 Q248 81 265 91 V118 H236Z" fill="#80b398" />
          <path d="M250 37 V118 M234 77 H266" stroke="white" strokeWidth="3" />
        </g>
      )}
      <Board kind={kind} />
      {index === 2 ? (
        <g>
          <circle
            cx="52"
            cy="51"
            r="19"
            fill="white"
            stroke={ink}
            strokeWidth="3"
          />
          <path
            d="M52 38 V51 L62 55"
            stroke={ink}
            fill="none"
            strokeWidth="3"
          />
        </g>
      ) : (
        <g>
          <path d="M52 0 V32" stroke={ink} strokeWidth="2" />
          <circle cx="52" cy="48" r="7" fill="#fff8d5" />
          <path
            d="M34 47 Q35 30 52 30 Q69 30 70 47Z"
            fill={org ? blue : orange}
          />
        </g>
      )}
      <ellipse cx="149" cy="204" rx="136" ry="6" fill="#855339" opacity=".12" />
      <Plant x={266} scale={index % 2 ? 0.86 : 1.1} />
      <Person
        x={talk ? 75 : 84}
        shirt={index === 2 ? leaf : index % 2 ? blue : orange}
        standing={talk}
        gesture={talk}
        hair={index % 3}
        dark={index % 2 === 1}
      />
      <Person
        x={211}
        shirt={index === 3 ? "#a36ab2" : index % 2 ? "#dc6945" : blue}
        flip
        hair={(index + 1) % 3}
        dark={index % 2 === 0}
        gesture={kind === "campus"}
      />
      <path
        d="M103 161 L100 204 M195 161 L198 204"
        stroke={ink}
        strokeWidth="5"
      />
      <rect x="90" y="157" width="119" height="8" rx="2" fill="#af6949" />
      <path d="M90 157 H209" stroke="#efae73" strokeWidth="3" />
      {laptop && (
        <g>
          <path d="M131 130 H164 L171 154 H185 V157 H138Z" fill="#59677c" />
          <circle cx="151" cy="143" r="3" fill="#fff" />
        </g>
      )}
      {lab && (
        <g>
          <path
            d="M145 124 V136 L134 154 Q134 157 138 157 H160 Q164 157 163 153 L153 136 V124Z"
            fill="#faffff"
            stroke={ink}
            strokeWidth="1.5"
          />
          <path d="M142 144 H156 L161 155 H136Z" fill="#50b5a0" />
          <g className="office-bubbles" fill={leaf}>
            <circle cx="149" cy="119" r="3" />
            <circle cx="155" cy="110" r="2" />
          </g>
        </g>
      )}
      {kind === "schools" && (
        <path d="M118 150 L140 147 L155 153 L184 148 V157 H118Z" fill="white" />
      )}
      <path d="M26 182 H54 V203 H26Z" fill={blue} />
      <path d="M23 176 H50 V182 H23Z" fill="#fff" />
      <path d="M26 171 H54 V176 H26Z" fill={orange} />
    </svg>
  );
}

export function Skyline({ org }: { org: boolean }) {
  return (
    <svg
      className="office-sky"
      viewBox="0 -70 1100 230"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
    >
      <circle
        cx={org ? 810 : 276}
        cy="35"
        r="39"
        fill={org ? "#fff9de" : "#ffba69"}
      />
      <g fill="white" opacity=".9" className="office-clouds">
        <path d="M152 60 Q156 45 175 46 C180 16 223 20 228 46 Q247 44 253 60Z M710 44 Q719 28 735 33 C741 8 778 11 779 34 Q800 31 806 44Z M925 78 Q930 62 949 66 Q964 37 984 65 Q1002 65 1007 78Z" />
      </g>
      <path
        d="M0 73 Q125 43 282 108 T614 100 T911 105 Q1012 49 1100 71 V160 H0Z"
        fill={org ? "#a9c7e6" : "#bdd5bd"}
      />
      <g fill={org ? "#8faed1" : "#9fbea9"}>
        {[
          70, 42, 89, 63, 39, 61, 85, 54, 46, 71, 38, 64, 79, 49, 86, 58, 38,
          45, 68, 81, 52, 36,
        ].map((h, i) => (
          <rect key={i} x={i * 51} y={160 - h} width="44" height={h} />
        ))}
      </g>
      <path
        d="M355 47 q8 -2 13 6 q3 -8 12 -9 M385 32 q5 -2 9 4 q3 -6 9 -6 M676 66 q7 -2 12 5 q4 -8 12 -8"
        stroke={ink}
        strokeWidth="2.3"
        fill="none"
        strokeLinecap="round"
      />
      {[0, 1].map((i) => (
        <g key={i} transform={i ? "translate(1100 0) scale(-1 1)" : undefined}>
          <path
            d="M0 160 V55 C42 41 58 73 53 90 Q95 74 109 122 Q138 115 165 160Z"
            fill="#649b87"
          />
          <path d="M0 160 V98 Q39 83 51 130 Q70 112 98 160Z" fill="#397668" />
        </g>
      ))}
    </svg>
  );
}

export function Garden() {
  return (
    <svg className="office-garden" viewBox="0 0 1120 200" aria-hidden="true">
      <rect width="1120" height="200" fill="#b9d5a9" />
      <path d="M0 20H1120V68H0ZM488 60H632L710 200H410Z" fill="#f9e7ca" />
      <path d="M44 0H1076L1105 31H15Z" fill="#333f54" opacity=".14" />
      <path d="M44 0H1076V10H44Z" fill="#c7b798" />
      {[0, 1].map((i) => (
        <g key={i} transform={i ? "translate(1120 0) scale(-1 1)" : undefined}>
          <ellipse
            cx="230"
            cy="132"
            rx="150"
            ry="11"
            fill="#548066"
            opacity=".2"
          />
          <path d="M213 98H343M213 111H343" stroke="#b96d42" strokeWidth="10" />
          <path d="M222 116V134M334 116V134" stroke={ink} strokeWidth="6" />
          <path d="M209 118H347" stroke="#e49b60" strokeWidth="7" />
          <path
            d="M0 200V66 Q38 33 64 90 Q131 65 140 132 Q191 121 208 200Z"
            fill="#508976"
          />
          <path
            d="M0 200V125 Q35 91 61 146 Q94 129 115 170 Q153 158 163 200Z"
            fill="#30695e"
          />
          {[70, 107, 167, 240, 355, 388].map((x, j) => (
            <path
              key={j}
              d={`M${x} ${160 + (j % 2) * 16}l-3 -7m6 7l4 -9`}
              stroke="#fff2bb"
              strokeWidth="3"
              strokeLinecap="round"
            />
          ))}
        </g>
      ))}
    </svg>
  );
}
