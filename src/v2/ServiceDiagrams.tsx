import { accent, ink, line, paper, tint, soft, shade } from "../SceneParts";
import type { ScenePath } from "../SolutionScenes";

const ticks = (n: number) => Array.from({ length: n }, (_, i) => i);
function Node({
  x,
  y,
  r = 7,
  active = false,
}: {
  x: number;
  y: number;
  r?: number;
  active?: boolean;
}) {
  return (
    <circle
      className={active ? "artDot" : undefined}
      cx={x}
      cy={y}
      r={r}
      fill={active ? accent : paper}
      stroke={active ? accent : ink}
    />
  );
}
function Radar() {
  return (
    <g transform="translate(120 80)">
      {[1, 0.75, 0.5, 0.25].map((s) => (
        <path
          key={s}
          transform={`scale(${s})`}
          d="M0-64 56-32 56 32 0 64-56 32-56-32Z"
          stroke={line}
        />
      ))}
      <path d="M0-64V64M-56-32 56 32M-56 32 56-32" stroke={line} />
      <g className="artRadar">
        <path
          d="M0-48 49-28 28 16 0 55-42 24-14-8Z"
          stroke={accent}
          strokeWidth="3"
          fill={soft}
          fillOpacity=".6"
        />
        {[
          [0, -48],
          [49, -28],
          [28, 16],
          [0, 55],
          [-42, 24],
          [-14, -8],
        ].map(([x, y]) => (
          <Node key={x! + y!} x={x!} y={y!} r={4} active />
        ))}
      </g>
    </g>
  );
}
function Sound() {
  return (
    <>
      <path d="M30 81H210" stroke={line} strokeDasharray="3 6" />
      {[8, 22, 41, 22, 63, 91, 53, 34, 12, 23, 43, 67, 41, 15, 32, 13, 6].map(
        (h, i) => (
          <path
            key={i}
            className="artVoice"
            d={`M${40 + i * 10} ${80 - h / 2}v${h}`}
            strokeWidth="5"
            stroke={i > 8 ? accent : ink}
          />
        ),
      )}
      <path d="M32 47v-19h34m106 99h35v-19" stroke={line} />
    </>
  );
}
function Flight() {
  return (
    <>
      <path
        d="M28 125Q114 27 212 125M34 117H206M62 94H181M119 77Q82 97 83 126M119 77Q153 96 153 126"
        stroke={line}
      />
      <path d="M59 109Q99-14 186 102" stroke={ink} strokeDasharray="5 6" />
      <Node x={59} y={109} />
      <Node x={186} y={102} active />
      <path
        className="artFlight"
        d="M111 40 148 44 120 67 121 51Z"
        fill={accent}
        stroke={accent}
      />
    </>
  );
}
function Modules() {
  return (
    <>
      {[0, 1, 2].map((i) => (
        <g
          className={i === 2 ? "artSheet" : undefined}
          key={i}
          transform={`translate(120 ${107 - i * 27})`}
        >
          <path
            d="M-68 0 0-31 68 0 0 31Z"
            fill={i === 2 ? tint : paper}
            stroke={i === 2 ? accent : ink}
          />
        </g>
      ))}
      <path
        className="artSheet"
        d="M95 54l12-7m-12 7 12 6m37-6-12-7m12 7-12 6m-7-17-9 21"
        stroke={accent}
        strokeWidth="3"
      />
    </>
  );
}
function Course() {
  return (
    <>
      {[60, 47, 34].map((r, i) => (
        <circle
          key={r}
          cx="120"
          cy="80"
          r={r}
          stroke={i ? line : accent}
          strokeWidth={i ? 2 : 6}
          className={i === 0 ? "artProgress" : undefined}
          strokeDasharray={i === 1 ? "3 6" : i === 0 ? "266 120" : undefined}
          transform="rotate(-90 120 80)"
        />
      ))}
      <path d="M111 64 135 80 111 96Z" fill={ink} />
    </>
  );
}
function Hours() {
  return (
    <>
      <path d="M73 24H167M73 136H167" strokeWidth="5" />
      <path
        d="M83 24Q83 62 115 80Q83 98 83 136H157Q157 98 125 80Q157 62 157 24Z"
        fill={paper}
      />
      <path
        d="M91 130Q120 93 149 130ZM95 48H145Q136 65 120 73Q104 65 95 48"
        fill={accent}
        stroke="none"
      />
      <path
        className="artSand"
        d="M120 75V109"
        stroke={accent}
        strokeDasharray="2 6"
        strokeWidth="3"
      />
    </>
  );
}
function Timeline() {
  return (
    <>
      {ticks(6).map((i) => (
        <path
          key={i}
          d={`M${42 + i * 31} 21v116`}
          stroke={line}
          strokeDasharray="2 6"
        />
      ))}
      {[72, 48, 62, 35].map((w, i) => (
        <rect
          key={i}
          className="artTimeline"
          x={39 + i * 36}
          y={32 + 26 * i}
          width={w}
          height="14"
          rx="4"
          fill={i === 2 ? accent : paper}
          stroke={i === 2 ? accent : ink}
        />
      ))}
      <g className="artCursor" fill={accent} stroke={accent}>
        <path d="M135 20V140" strokeWidth="2.5" />
        <path d="M131 17h8l-4 6Z" />
      </g>
    </>
  );
}
function Match() {
  return (
    <>
      {[34, 80, 126].map((y, i) => (
        <g key={y}>
          <path
            d={`M60 ${y}C120 ${y} 83 80 144 80`}
            stroke={i === 1 ? accent : line}
            strokeDasharray={i === 1 ? undefined : "4 4"}
          />
          <rect
            x="24"
            y={y - 13}
            width="44"
            height="26"
            rx="4"
            fill={i === 1 ? tint : paper}
            stroke={i === 1 ? accent : ink}
          />
          <path
            d={`M34 ${y}h23`}
            stroke={i === 1 ? accent : line}
            strokeWidth="3"
          />
        </g>
      ))}
      <circle cx="172" cy="80" r="32" fill={paper} />
      <path
        className="artTrace"
        pathLength="1"
        d="m158 81 10 10 19-22"
        stroke={accent}
        strokeWidth="5"
      />
    </>
  );
}
function Resume() {
  return (
    <>
      <rect x="62" y="19" width="109" height="122" rx="5" fill={paper} />
      <path d="M78 39h54m-54 12h28" strokeWidth="5" />
      {[70, 89, 108, 127].map((y, i) => (
        <path
          key={i}
          d={`M78 ${y}h${66 - 7 * i}`}
          stroke={line}
          strokeWidth="4"
        />
      ))}
      <path
        className="artPencil"
        d="M133 108 177 55 190 66 145 119 128 124Z"
        fill={tint}
      />
      <path
        className="artPencil"
        d="M133 108l-5 16 17-5Z"
        fill={accent}
        stroke={accent}
      />
    </>
  );
}
function Gallery() {
  return (
    <>
      <rect x="32" y="26" width="98" height="108" rx="6" fill={paper} />
      <path d="M42 121 73 75 89 98 101 85 121 121Z" fill={shade} />
      <Node x={100} y={54} active r={10} />
      <rect
        x="141"
        y="26"
        width="65"
        height="47"
        rx="5"
        fill={tint}
        stroke={accent}
      />
      <path
        className="artTrace"
        pathLength="1"
        d="M150 59l17-19 12 16 13-12"
        stroke={accent}
      />
      <rect x="141" y="84" width="65" height="50" rx="5" fill={paper} />
      <path d="M153 98h40m-40 11h24m-24 11h34" stroke={line} />
    </>
  );
}
function Finder() {
  return (
    <>
      {ticks(5).map((i) => (
        <path
          key={i}
          d={`M${52 + i * 33} 29v104M36 ${33 + i * 23}h168`}
          stroke={line}
          strokeWidth="1"
        />
      ))}
      <path
        className="artTrace"
        pathLength="1"
        d="M52 102H85V79H151V56H184"
        stroke={accent}
        strokeWidth="4"
      />
      <Node x={52} y={102} />
      <Node x={85} y={79} />
      <Node x={151} y={79} />
      <path d="M184 58C125-1 242-1 184 58Z" fill={accent} stroke="none" />
      <circle cx="184" cy="31" r="6" fill={paper} stroke="none" />
    </>
  );
}
function Founder() {
  return (
    <>
      <path
        d="M95 102C92 84 75 86 75 60a45 45 0 0 1 90 0C165 86 148 84 145 102Z"
        fill={tint}
      />
      <path d="M99 113h42m-37 11h32m-23 11h14" strokeWidth="5" />
      <path
        d="M111 100V69l-11-12 9-10 11 12 11-12 9 10-11 12v31"
        stroke={accent}
        strokeWidth="3"
      />
    </>
  );
}
function Launch() {
  return (
    <>
      <path d="M40 128H207M49 136V30" stroke={line} />
      <path
        className="artTrace"
        pathLength="1"
        d="M49 121C108 121 155 106 185 30"
        stroke={accent}
        strokeWidth="5"
      />
      <path d="M162 40 187 22 193 53" stroke={accent} strokeWidth="5" />
      <path d="M49 122 182 54" stroke={line} strokeDasharray="3 6" />
      <Node x={119} y={108} />
      <Node x={158} y={79} />
    </>
  );
}
function Strengths() {
  return (
    <g transform="translate(120 80)">
      {ticks(12).map((i) => (
        <path
          key={i}
          transform={`rotate(${i * 30})`}
          d={`M0-24v-${[38, 24, 15, 31, 16, 24, 34, 31, 14, 17, 29, 23][i]}`}
          strokeWidth="10"
          stroke={i % 3 === 0 ? accent : ink}
        />
      ))}
    </g>
  );
}
function Personality() {
  return (
    <>
      {ticks(3).map((i) => (
        <ellipse
          key={i}
          transform={`rotate(${60 * i} 120 80)`}
          cx="120"
          cy="80"
          rx="32"
          ry="62"
          stroke={i === 1 ? accent : ink}
          fill={i === 1 ? soft : "none"}
          fillOpacity=".38"
        />
      ))}
      <Node x={120} y={80} active />
    </>
  );
}
function Paths() {
  return (
    <>
      {[32, 64, 96, 128].map((y, i) => (
        <g key={i}>
          <path
            d={`M47 80C122 80 104 ${y} 185 ${y}`}
            stroke={i === 1 ? accent : line}
            strokeWidth={i === 1 ? 4 : 2}
          />
          <Node x={188} y={y} active={i === 1} />
        </g>
      ))}
      <Node x={47} y={80} r={12} />
    </>
  );
}
function Aptitude() {
  return (
    <>
      {ticks(9).map((i) => (
        <g
          key={i}
          transform={`translate(${80 + (i % 3) * 40} ${40 + Math.floor(i / 3) * 40})`}
        >
          {i === 8 ? (
            <path
              className="artRoute"
              d="M-14-14H14V14H-14Z"
              stroke={accent}
              strokeDasharray="4 3"
            />
          ) : (i + Math.floor(i / 3)) % 3 === 0 ? (
            <circle r="13" fill={shade} />
          ) : (
            <path
              d="M0-14 14 13H-14Z"
              transform={`rotate(${(i % 2) * 90})`}
              fill={i % 2 ? paper : tint}
            />
          )}
        </g>
      ))}
    </>
  );
}

function Faculty() {
  return (
    <>
      <rect x="51" y="21" width="138" height="74" rx="5" fill={paper} />
      <path d="M72 42h54M72 56h34M72 70h47" stroke={line} strokeWidth="4" />
      <path
        className="artPulse"
        d="M143 40 171 57 143 74Z"
        fill={accent}
        stroke="none"
      />
      {[75, 120, 165].map((x) => (
        <g key={x}>
          <Node x={x} y={114} r={9} />
          <path d={`M${x - 17} 141q17-27 34 0`} />
        </g>
      ))}
    </>
  );
}
function Progress() {
  return (
    <>
      {[35, 63, 91, 119].map((y, i) => (
        <g key={i}>
          <path d={`M35 ${y}h32`} stroke={ink} strokeWidth="4" />
          <path d={`M88 ${y}h111`} stroke={line} />
          {ticks(4).map((j) => (
            <Node
              key={j}
              x={88 + j * 37}
              y={y}
              active={j === [2, 1, 3, 2][i]}
            />
          ))}
        </g>
      ))}
    </>
  );
}
function Plan() {
  return (
    <>
      <path
        d="M32 126V34H206V126H32ZM32 89H75V34M75 89H149V34M149 89H206M107 126V89"
        fill={paper}
      />
      <path
        className="artRoute"
        d="M75 62h44v44h67"
        strokeDasharray="5 5"
        stroke={accent}
        strokeWidth="3"
      />
      <Node x={75} y={62} active />
      <Node x={119} y={106} active />
      <Node x={186} y={106} active />
    </>
  );
}
function Cohort() {
  return (
    <>
      {ticks(7).map((i) => (
        <g key={i}>
          {ticks([2, 3, 5, 6, 4, 3, 1][i]!).map((j) => (
            <Node key={j} x={48 + i * 24} y={119 - j * 19} active={i === 3} />
          ))}
        </g>
      ))}
      <path d="M30 134H210" stroke={line} />
    </>
  );
}
function Forum() {
  return (
    <g transform="translate(120 80)">
      {ticks(6).map((i) => (
        <g transform={`rotate(${60 * i})`} key={i}>
          <path d="M0-56V0" stroke={line} />
          <Node x={0} y={-56} r={9} />
        </g>
      ))}
      <path
        className="artPulse"
        d="M-24-18H24V12H-1L-13 24V12H-24Z"
        fill={accent}
        stroke={accent}
      />
      <path
        className="artPulse"
        d="M-12-3h24"
        stroke={paper}
        strokeWidth="4"
        strokeDasharray="1 10"
      />
    </g>
  );
}
function Basket() {
  return (
    <>
      {[0, 1, 2].map((i) => (
        <g
          className={i === 1 ? "artSheet" : undefined}
          key={i}
          transform={`translate(${54 + i * 66} 80)`}
        >
          <rect
            x="-27"
            y="-37"
            width="54"
            height="74"
            rx="6"
            fill={i === 1 ? tint : paper}
            stroke={i === 1 ? accent : ink}
          />
          <path d="M-13 22h26" stroke={line} />
          {i === 0 ? (
            <path d="M-6-16l-9 8 9 8m12-16 9 8-9 8" />
          ) : i === 1 ? (
            <path
              d="M-13 4v-13M0 4v-22M13 4v-32"
              stroke={accent}
              strokeWidth="4"
            />
          ) : (
            <path d="M-15-11 13-22V1L-15-5ZM-6-4l4 11" />
          )}
        </g>
      ))}
    </>
  );
}
function SchoolIntern() {
  return (
    <>
      <rect x="49" y="32" width="142" height="101" rx="6" fill={paper} />
      <path d="M74 22v19m92-19v19M50 54H190" strokeWidth="4" />
      {ticks(15).map((i) => (
        <rect
          key={i}
          x={63 + (i % 5) * 25}
          y={66 + Math.floor(i / 5) * 21}
          width="14"
          height="11"
          rx="2"
          stroke="none"
          className={i >= 6 && i <= 9 ? "artDot" : undefined}
          fill={i >= 6 && i <= 9 ? accent : shade}
        />
      ))}
    </>
  );
}
function Platform() {
  return (
    <>
      <rect x="34" y="25" width="172" height="110" rx="5" fill={paper} />
      <path d="M34 47H206M94 47V135M94 92H206" stroke={line} />
      <circle cx="64" cy="90" r="19" stroke={shade} strokeWidth="9" />
      <circle
        cx="64"
        cy="90"
        r="19"
        stroke={accent}
        strokeWidth="9"
        className="artProgress"
        strokeDasharray="78 130"
      />
      <path d="M108 79l22-13 20 7 34-16M109 107h76m-76 12h38" />
    </>
  );
}
// Entrepreneurship, AI, visualization, marketing, sales and communication.
function Subjects() {
  const symbols = [
    <path d="M-6 5C-6 0-10-1-10-6a10 10 0 0 1 20 0C10-1 6 0 6 5ZM-5 10h10m-8 5h6" />,
    <path d="M-10-10h20v20h-20ZM-4-4h8v8h-8Zm-1-6v-5m10 5v-5m-10 25v5m10-5v5M-10-5h-5m5 10h-5m25-10h5m-5 10h5" />,
    <path d="M-11 12V2M0 12V-6m11 18v-25" strokeWidth="5" />,
    <path d="M-14-4h7L10-13v25L-7 5h-7ZM-7-4v9l3 9h-5l-3-9" />,
    <path d="M-14 10-5 0 2 6 14-10H4m10 0V0" />,
    <path d="M-14-10H14V7H0l-8 7V7h-6ZM-7-2H6" />,
  ];
  return (
    <>
      <path d="M40 80H200M61 40v80m59-80v80m59-80v80" stroke={line} />
      {symbols.map((symbol, i) => (
        <g
          key={i}
          transform={`translate(${61 + 59 * (i % 3)} ${i < 3 ? 49 : 111})`}
        >
          <g className="artModule">
            <rect
              x="-25"
              y="-25"
              width="50"
              height="50"
              rx="7"
              fill={i === 2 ? tint : paper}
              stroke={i === 2 ? accent : line}
            />
            <g stroke={i === 2 ? accent : ink}>{symbol}</g>
          </g>
        </g>
      ))}
    </>
  );
}
function Collaboration() {
  return (
    <>
      <rect
        x="35"
        y="50"
        width="109"
        height="61"
        rx="30"
        strokeWidth="8"
        transform="rotate(-25 90 80)"
      />
      <rect
        x="96"
        y="50"
        width="109"
        height="61"
        rx="30"
        strokeWidth="8"
        stroke={accent}
        className="artLink"
        transform="rotate(-25 150 80)"
      />
    </>
  );
}
function Network() {
  return (
    <>
      <path
        d="M40 92 73 34 120 81 155 25 200 66 172 129 120 81 40 92 97 134 172 129M97 134 120 81 200 66M73 34 155 25"
        stroke={line}
      />
      {[
        [40, 92],
        [73, 34],
        [155, 25],
        [200, 66],
        [172, 129],
        [97, 134],
        [120, 81],
      ].map(([x, y], i) => (
        <Node key={i} x={x!} y={y!} active={i === 6} r={i === 6 ? 15 : 9} />
      ))}
    </>
  );
}
function Leadership() {
  return (
    <>
      <path d="M120 40V76H52V108M120 76H188V108M120 75v33" />
      <rect
        x="94"
        y="18"
        width="52"
        height="34"
        rx="6"
        fill={accent}
        stroke="none"
      />
      {[52, 120, 188].map((x) => (
        <rect
          key={x}
          className="artSheet"
          x={x - 25}
          y="102"
          width="50"
          height="33"
          rx="5"
          fill={paper}
        />
      ))}
    </>
  );
}
function Skills() {
  return (
    <>
      <path d="M30 127H77V101H117V74H156V47H206" strokeWidth="5" />
      <path
        className="artTrace"
        pathLength="1"
        d="M40 92 145 21H121M145 21V44"
        strokeWidth="4"
        stroke={accent}
      />
    </>
  );
}
function Review() {
  return (
    <>
      <path d="M57 113A70 70 0 1 1 183 113" stroke={shade} strokeWidth="15" />
      <path d="M57 113A70 70 0 0 1 161 25" stroke={accent} strokeWidth="15" />
      <path className="artGauge" d="M111 93 166 45 127 102Z" fill={ink} />
      <Node x={120} y={95} r={10} />
      <path d="M93 132h54" strokeWidth="4" />
    </>
  );
}
function Hiring() {
  return (
    <>
      {[0, 1, 2].map((i) => (
        <path
          key={i}
          transform={`translate(${32 + i * 23} ${27 + i * 38})`}
          className={i === 2 ? "artSheet" : undefined}
          d={`M0 0h${176 - i * 46}l-18 27H18Z`}
          fill={[paper, shade, accent][i]}
        />
      ))}
    </>
  );
}
function Training() {
  return (
    <>
      <path d="M120 39V115M82 115H158" strokeWidth="4" />
      <path
        d="M120 50Q85 17 34 31V103Q88 95 120 121Q151 95 206 103V31Q155 17 120 50Z"
        fill={paper}
      />
      <path d="M120 50v70M49 50q31-5 54 10M49 68q31-5 54 10M49 86q31-5 54 10" />
      <path
        className="artTrace"
        pathLength="1"
        d="M142 75 155 86 190 49"
        stroke={accent}
        strokeWidth="5"
      />
    </>
  );
}
function Staff() {
  return (
    <>
      <path d="M103 44 88 16H104L120 41 136 16H152L136 44" fill={tint} />
      <rect x="52" y="44" width="136" height="92" rx="7" fill={paper} />
      <path d="M106 53h28M114 80h53m-53 13h39M70 117h98" strokeWidth="4" />
      <Node x={86} y={82} r={10} active />
      <path d="M71 105q15-22 30 0" />
    </>
  );
}
function Outreach() {
  return (
    <g transform="translate(120 80)">
      {[21, 41, 61].map((r) => (
        <circle key={r} r={r} stroke={line} strokeDasharray="4 4" />
      ))}
      <path d="M-56 24 0 0 26-31M0 0 9 40M0 0-30-47M0 0 59 13" />
      {[
        [0, 0],
        [-56, 24],
        [26, -31],
        [9, 40],
        [-30, -47],
        [59, 13],
      ].map(([x, y], i) => (
        <Node key={i} x={x!} y={y!} active={i === 0} r={i ? 6 : 12} />
      ))}
    </g>
  );
}
function Scan() {
  return (
    <>
      {ticks(35).map((i) => (
        <rect
          key={i}
          x={56 + (i % 7) * 19}
          y={35 + Math.floor(i / 7) * 20}
          width="12"
          height="12"
          rx="2"
          fill={i % 5 === 1 ? ink : paper}
          stroke={line}
        />
      ))}
      <path d="M34 51V22H60M179 22H206V51M34 108V136H60M179 136H206V108" />
      <path
        className="artScanner"
        d="M27 82H213"
        stroke={accent}
        strokeWidth="4"
      />
    </>
  );
}

function Campaign() {
  return (
    <>
      <Node x={93} y={80} r={10} active />
      {[25, 45, 65].map((r) => (
        <path
          key={r}
          d={`M${93 + r * 0.5} ${80 - r * 0.86}a${r} ${r} 0 0 1 0 ${r * 1.72}`}
          strokeWidth="4"
        />
      ))}
      <path d="M93 80 67 36M93 80 42 80M93 80 67 124" stroke={line} />
      {[36, 80, 124].map((y) => (
        <Node key={y} x={y === 80 ? 42 : 67} y={y} />
      ))}
    </>
  );
}
function Comparison() {
  return (
    <>
      <path
        d="M45 25v109h158M45 54h152M45 94h152"
        stroke={line}
        strokeDasharray="4 4"
      />
      <path d="M45 108 88 67 128 83 163 61 197 69" strokeWidth="3" />
      <path
        className="artTrace"
        pathLength="1"
        d="M45 117 88 98 128 63 163 69 197 30"
        stroke={accent}
        strokeWidth="4"
      />
      <Node x={197} y={30} active />
      <Node x={197} y={69} />
    </>
  );
}
function NeuralNet() {
  return (
    <>
      {[40, 80, 120].map((y) =>
        [25, 62, 99, 136].map((z) => (
          <path
            key={y + "-" + z}
            d={`M55 ${y} 118 ${z} 184 80`}
            stroke={line}
          />
        )),
      )}
      {[40, 80, 120].map((y) => (
        <Node key={y} x={55} y={y} />
      ))}
      {[25, 62, 99, 136].map((y) => (
        <Node key={y} x={118} y={y} />
      ))}
      <Node x={184} y={80} r={14} active />
    </>
  );
}
function Workflow() {
  return (
    <>
      <path d="M55 80H109M138 80H186V43M186 80V117" stroke={line} />
      <rect x="23" y="62" width="40" height="36" rx="5" fill={paper} />
      <path d="M114 54 140 80 114 106 88 80Z" fill={tint} stroke={accent} />
      <Node x={186} y={42} r={15} active />
      <Node x={186} y={118} r={15} />
    </>
  );
}
function Talk() {
  return (
    <>
      <path d="M45 33H194V112H119L81 140V112H45Z" fill={paper} />
      {[19, 33, 59, 31, 43, 20, 10].map((h, i) => (
        <path
          key={i}
          className="artVoice"
          d={`M${76 + i * 14} ${73 - h / 2}v${h}`}
          stroke={accent}
          strokeWidth="6"
        />
      ))}
    </>
  );
}
function Sales() {
  return (
    <>
      {[60, 43, 26].map((r) => (
        <circle key={r} cx="120" cy="80" r={r} stroke={line} />
      ))}
      <path d="M120 80 165 40M122 80H180M120 80 81 112" strokeDasharray="4 4" />
      <Node x={120} y={80} active r={11} />
      <Node x={165} y={40} />
      <Node x={81} y={112} />
      <Node x={180} y={80} />
    </>
  );
}

export const diagrams = {
  "/courses/digital-marketing": Campaign,
  "/courses/digital-marketing-advance": Comparison,
  "/courses/ai-and-automation": NeuralNet,
  "/courses/ai-and-automation-advance": Workflow,
  "/courses/master-communication": Talk,
  "/courses/sales-and-marketing": Sales,

  "/faculty-development": Faculty,
  "/holistic-progress-card": Progress,
  "/schools": Plan,
  "/group-assessments": Cohort,
  "/group-counselling": Forum,
  "/vocational-basket": Basket,
  "/school-internships": SchoolIntern,
  "/colleges": Platform,
  "/universities": Subjects,
  "/collaboration-courses": Collaboration,
  "/alumni-network": Network,
  "/leadership-training": Leadership,
  "/staff-upskilling": Skills,
  "/staff-assessments": Review,
  "/corporates": Hiring,
  "/government-teachers": Training,
  "/contract-workforce": Staff,
  "/government-skilling": Outreach,
  "/government-assessments": Scan,

  "/assessments": Radar,
  "/career-counselling": Sound,
  "/study-abroad": Flight,
  "/school-courses": Modules,
  "/college-courses": Course,
  "/professional-courses": Hours,
  "/internship": Timeline,
  "/jobs": Match,
  "/resume-builder": Resume,
  "/portfolio": Gallery,
  "/university-finder": Finder,
  "/courses/future-founder": Founder,
  "/courses/startup-launchpad": Launch,
  "/strength-finder": Strengths,
  "/personality-assessment": Personality,
  "/career-audit": Paths,
  "/aptitude-assessment": Aptitude,
} satisfies Record<Exclude<ScenePath, "/contact-us">, () => React.JSX.Element>;
