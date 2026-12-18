import { ink, paper, shade, tint, line, accent, Star } from "./SceneParts";

function Marketing() {
  return (
    <g transform="rotate(-15 120 80)">
      <path d="M57 89 65 132H88L78 89Z" fill={ink} />
      <rect x="32" y="60" width="62" height="36" rx="8" fill={paper} />
      <path d="M76 60 162 29V127L76 96Z" fill={tint} />
      <ellipse cx="162" cy="78" rx="14" ry="49" fill={accent} />
      <path d="M51 62v32M58 62v32" stroke={line} />
      <path
        className="artForward"
        d="M189 78h23M187 57l17-10M187 99l17 10"
        stroke={accent}
        strokeWidth="4"
      />
    </g>
  );
}
function Analytics() {
  return (
    <>
      <path d="M27 129H205M38 126V35" stroke={line} />
      {[20, 57, 38, 82].map((h, i) => (
        <rect
          key={i}
          x={52 + i * 35}
          y={128 - h}
          width="20"
          height={h}
          fill={shade}
        />
      ))}
      <path
        className="artTrace"
        pathLength="1"
        d="M62 77 97 46 132 69 167 26"
        strokeWidth="3"
      />
      {[77, 46, 69, 26].map((y, i) => (
        <circle
          key={y}
          cx={62 + i * 35}
          cy={y}
          r="5"
          fill={accent}
          stroke={paper}
        />
      ))}
      <path d="m174 103 32 30" strokeWidth="11" />
      <circle cx="156" cy="87" r="32" fill={paper} strokeWidth="4" />
      <path
        d="M142 98 159 81 169 87M163 72h7v7"
        stroke={accent}
        strokeWidth="3"
      />
    </>
  );
}
function AI() {
  return (
    <>
      <rect x="72" y="33" width="96" height="96" rx="12" fill={paper} />
      {[0, 90, 180, 270].map((a) => (
        <g key={a} transform={`rotate(${a} 120 81)`}>
          {[94, 111, 128, 145].map((x) => (
            <path key={x} d={`M${x} 33V18`} strokeWidth="4" />
          ))}
        </g>
      ))}
      <rect x="84" y="45" width="72" height="72" rx="6" fill={ink} />
      <g transform="translate(118 83) scale(2.2)">
        <Star x={0} y={0} />
      </g>
      <Star x={140} y={63} small />
    </>
  );
}
function Automation() {
  return (
    <>
      {[0, 1].map((i) => (
        <g
          key={i}
          transform={i ? "translate(161 105) scale(.76)" : "translate(94 68)"}
        >
          {Array.from({ length: 10 }, (_, j) => (
            <path
              key={j}
              d="M0-34v-12"
              strokeWidth="14"
              strokeLinecap="butt"
              transform={`rotate(${j * 36})`}
            />
          ))}
          <circle r="37" fill={paper} strokeWidth="4" />
          <circle r="16" fill={i ? shade : accent} />
        </g>
      ))}
      <path
        d="M53 106q13 25 48 29m-13-15 15 15-19 3M132 24q32 3 47 29m-19-4 21 6-2-19"
        stroke={accent}
        strokeWidth="3"
      />
    </>
  );
}
function Speech() {
  return (
    <>
      <rect x="94" y="18" width="52" height="87" rx="26" fill={ink} />
      {[39, 51, 63, 75].map((y) => (
        <path key={y} d={`M95 ${y}h13m24 0h13`} stroke={paper} />
      ))}
      <path d="M82 74a38 38 0 0 0 76 0M120 113v26M93 139h54" strokeWidth="5" />
      <path
        className="artTrace"
        pathLength="1"
        d="M40 67H48L54 53 61 88 67 67H74M166 67H174L180 53 187 88 193 67H201"
        stroke={accent}
        strokeWidth="3"
      />
    </>
  );
}
function Sales() {
  return (
    <>
      <path d="M40 48 99 21 161 83 97 139 37 78Z" fill={paper} />
      <circle cx="63" cy="58" r="7" fill={shade} />
      <path d="M63 58C4 30 39 0 72 33" stroke={line} />
      <path d="M74 77l26-24m-16 35 24-22" strokeWidth="4" />
      <circle cx="162" cy="89" r="43" fill={paper} />
      <circle cx="162" cy="89" r="29" fill={tint} />
      <circle className="artDot" cx="162" cy="89" r="14" fill={accent} />
      <path
        d="M162 89 207 44M189 62V43L206 26V45H225L208 62Z"
        fill={ink}
        strokeWidth="3"
      />
    </>
  );
}
export const courseScenes = {
  "/courses/digital-marketing": Marketing,
  "/courses/digital-marketing-advance": Analytics,
  "/courses/ai-and-automation": AI,
  "/courses/ai-and-automation-advance": Automation,
  "/courses/master-communication": Speech,
  "/courses/sales-and-marketing": Sales,
};
