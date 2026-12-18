import { objects } from "./ServiceObjects";
import {
  ink,
  paper,
  tint,
  shade,
  accent,
  line,
  soft,
  Person,
  Pencil,
  Pin,
  Page,
  Star,
} from "./SceneParts";

function Workshop() {
  return (
    <>
      <rect x="82" y="24" width="120" height="73" rx="3" fill={paper} />
      <path d="M78 24h128M78 97h128" strokeWidth="5" />
      <path d="M104 76V63h13v13Zm24 0V52h13v24Z" fill={shade} />
      <path
        className="artColumn"
        d="M153 76V40h14v36Z"
        fill={accent}
        stroke="none"
      />
      <path d="M95 81h90" stroke={line} strokeWidth="1.4" />
      <path className="artPointer" d="M81 80l53-36" strokeWidth="2.5" />
      <circle cx="57" cy="52" r="14" fill={ink} />
      <path
        d="M31 121V87Q32 68 57 68Q72 68 78 82L92 71L100 81L77 102 68 94V121Z"
        fill={accent}
      />
      <path d="M31 121h38" stroke={line} />
      {[89, 136, 183].map((x) => (
        <Person key={x} x={x} y={121} scale={1.12} />
      ))}
    </>
  );
}
function Progress() {
  return (
    <>
      <g transform="rotate(-8 113 80)">
        <rect x="47" y="22" width="128" height="115" rx="6" fill={ink} />
        <Page x={54} y={28} w={114} h={102} />
        <path d="M94 20H131V34H94Z" fill={shade} />
        <path d="M67 50h46M67 59h32" strokeWidth="4" />
        {[77, 94, 111].map((y, i) => (
          <g key={y}>
            <path d={`M68 ${y}h42`} stroke={line} strokeWidth="3" />
            {[123, 137, 151].map((x, j) => (
              <circle
                key={x}
                cx={x}
                cy={y}
                r="4"
                className={i === j ? "artDot" : undefined}
                fill={i === j ? accent : shade}
                stroke="none"
              />
            ))}
          </g>
        ))}
      </g>
      <Pencil x={187} y={74} angle={19} />
    </>
  );
}
function School() {
  return (
    <>
      <path d="M15 131H225M120 47V14L151 22 120 30" fill={accent} />
      <path d="M41 71H199V129H41Z" fill={shade} />
      {[51, 70, 159, 178].map((x) => (
        <path
          key={x}
          d={`M${x} 82h10v13h-10ZM${x} 104h10v13h-10Z`}
          fill={paper}
        />
      ))}
      <path d="M89 130V63L120 36 151 63V130Z" fill={paper} />
      <path d="M81 68 120 34 159 68" strokeWidth="5" />
      <path d="M106 130V107a14 14 0 0 1 28 0v23Z" fill={accent} />
      <circle cx="120" cy="69" r="11" fill={tint} />
      <path d="M120 69l5 3" />
      <path className="artMinute" d="M120 62v7" />
      {[29, 211].map((x) => (
        <g key={x}>
          <ellipse cx={x} cy="98" rx="13" ry="22" fill={soft} />
          <path d={`M${x} 103v27`} />
        </g>
      ))}
    </>
  );
}
function AssessGroup() {
  return (
    <>
      {[0, 1, 2].map((i) => (
        <g
          className={i === 2 ? "artSheet" : undefined}
          key={i}
          transform={`translate(${44 + i * 40} ${41 - i * 10}) rotate(${i * 11 - 12} 36 48)`}
        >
          <Page x={0} y={0} w={79} h={99} />
          <Person x={21} y={23} scale={0.7} color={i === 2 ? accent : ink} />
          <path d="M39 18h27m-27 9h17" strokeWidth="3" />
          {[47, 63, 79].map((y) => (
            <path
              key={y}
              d={`M12 ${y}h42m6-3 3 4 6-8`}
              stroke={line}
              strokeWidth="3"
            />
          ))}
        </g>
      ))}
    </>
  );
}
function RoundTable() {
  return (
    <>
      <ellipse cx="118" cy="98" rx="83" ry="34" fill={shade} />
      <ellipse cx="118" cy="91" rx="83" ry="34" fill={paper} />
      <path d="M97 92l16-13 29 6-14 14Z" fill={tint} />
      <Person x={45} y={65} scale={1.23} />
      <Person x={190} y={65} scale={1.23} />
      <Person x={117} y={121} scale={1.43} color={accent} />
      <g transform="translate(116 43) scale(.77)">
        <objects.Dialogue />
      </g>
    </>
  );
}
function Basket() {
  return (
    <>
      <g transform="rotate(-24 94 96)">
        <rect x="68" y="27" width="25" height="94" rx="3" fill={paper} />
        {[36, 46, 56, 66].map((y) => (
          <path key={y} d={`M69 ${y}h11`} />
        ))}
      </g>
      <g transform="translate(155 65) rotate(17)">
        <path d="M-20-31Q-36 0-10 7V54H10V7Q36 0 20-31L8-10H-8Z" fill={shade} />
      </g>
      <Pencil x={114} y={56} angle={4} />
      <path d="M39 78H201L188 132H52Z" fill={paper} />
      <rect x="34" y="71" width="172" height="12" rx="5" fill={ink} />
      {[75, 98, 121, 144, 167].map((x) => (
        <path key={x} d={`M${x} 98v19`} stroke={accent} strokeWidth="7" />
      ))}
    </>
  );
}
function FieldWork() {
  return (
    <>
      <path d="M20 132H218" stroke={line} />
      <path
        d="M65 119H43V81Q43 74 57 74M143 119H164V81Q164 74 147 74"
        fill={shade}
      />
      <path d="M89 41V28H118V41" strokeWidth="5" />
      <path d="M55 130V73Q55 39 104 39Q152 39 152 73V130Z" fill={paper} />
      <rect x="68" y="79" width="71" height="43" rx="10" fill={tint} />
      <path d="M69 93H138M122 93v9" strokeWidth="3" />
      <path d="M97 58h14l-7 12Z" fill={accent} />
      <path
        className="artFlag"
        d="M182 133V41M182 42l35 12-35 14Z"
        fill={accent}
      />
    </>
  );
}
function Campus() {
  return (
    <>
      <rect x="23" y="31" width="172" height="97" rx="6" fill={ink} />
      <path d="M30 38H188V119H30Z" fill={paper} />
      <path d="M36 43h36v68H36Z" fill={shade} stroke="none" />
      <path d="M43 54h20M43 65h14M43 76h18" strokeWidth="3" />
      <path d="M84 50h61" strokeWidth="4" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <path
          key={i}
          d={`M${83 + i * 15} 105v-${[19, 29, 23, 35, 27, 44][i]}`}
          className="artColumn"
          stroke={i === 5 ? accent : line}
          strokeWidth="9"
          strokeLinecap="butt"
        />
      ))}
      <path d="M13 127H206L197 135H22Z" fill={shade} />
      <g transform="translate(179 102) scale(.82)">
        <objects.Hall />
      </g>
    </>
  );
}
function Technical() {
  return (
    <>
      <path d="M21 132H219" stroke={line} />
      <path d="M47 129h73l-11-19H58Z" fill={ink} />
      <path d="M71 110 50 51 72 44 95 109Z" fill={shade} />
      <path d="M56 36 142 22 152 45 65 62Z" fill={paper} />
      <path
        d="M85 43l33-6m-32 12 20-4M72 72l10 29"
        stroke={line}
        strokeWidth="3"
      />
      <path d="M62 119h23" stroke={accent} strokeWidth="3" />
      <g className="artGripper">
        <path d="M142 33 172 59" strokeWidth="14" />
        <circle cx="62" cy="49" r="16" fill={paper} />
        <circle cx="62" cy="49" r="7" fill={accent} />
        <circle cx="144" cy="34" r="11" fill={shade} />
        <path d="M153 86V70L171 57 191 70V86" strokeWidth="5" />
        <path d="M159 83h26v23h-26Z" fill={accent} />
        <path d="M172 84v7" stroke={paper} strokeWidth="4" />
      </g>
      <rect x="130" y="111" width="82" height="20" rx="10" fill={paper} />
      {[142, 162, 182, 201].map((x) => (
        <circle key={x} cx={x} cy="121" r="5" fill={shade} />
      ))}
    </>
  );
}
function Collaboration() {
  return (
    <>
      <g transform="translate(117 103) scale(1.39) rotate(-9)">
        <objects.Book />
      </g>
      <path
        className="artRoute"
        d="M39 51h38Q106 51 117 76Q133 51 155 51h43"
        stroke={line}
        strokeDasharray="4 5"
      />
      {[74, 162].map((x, i) => (
        <g key={x} transform={`translate(${x} 39) scale(.56)`}>
          <objects.Hall />
          <path d="M-29-9h58" stroke={i ? accent : ink} strokeWidth="6" />
        </g>
      ))}
    </>
  );
}
function Alumni() {
  return (
    <>
      <ellipse
        cx="120"
        cy="80"
        rx="84"
        ry="48"
        strokeDasharray="4 5"
        stroke={line}
      />
      {[
        [43, 57],
        [195, 56],
        [63, 116],
        [175, 116],
        [119, 30],
      ].map(([x, y]) => (
        <g key={x}>
          <circle cx={x} cy={y} r="17" fill={paper} />
          <Person x={x!} y={y!} scale={0.7} />
        </g>
      ))}
      <path d="M90 75V96Q120 116 150 96V75Z" fill={accent} />
      <path d="M73 70 120 51 167 70 120 89Z" fill={ink} />
      <path
        className="artTassel"
        d="M120 70 158 79V98"
        stroke={accent}
        strokeWidth="3"
      />
    </>
  );
}
function Leadership() {
  return (
    <>
      <path d="M49 130V85H96V64H143V42H189V130Z" fill={shade} />
      <path d="M96 64h47V42h46v7h-39v22H96Z" fill={soft} stroke="none" />
      <path d="M36 130H204M96 85v45m47-66v66" />
      <Person x={72} y={62} />
      <Person x={120} y={40} />
      <path className="artFlag" d="M165 42V12L201 22 165 33Z" fill={accent} />
    </>
  );
}
function Upskill() {
  return (
    <>
      <path
        d="M48 52H201M48 80H201M48 107H201"
        stroke={line}
        strokeWidth="1"
        strokeDasharray="3 6"
      />
      <path d="M36 130H203M48 120V39" stroke={line} />
      {[0, 1, 2, 3].map((i) => (
        <rect
          key={i}
          className="artColumn"
          x={63 + 34 * i}
          y={100 - 17 * i}
          width="21"
          height={30 + i * 17}
          fill={i === 3 ? accent : shade}
        />
      ))}
      <path d="M59 84 106 47 131 53 182 17M158 17H182V38" strokeWidth="4" />
    </>
  );
}
function StaffReview() {
  return (
    <>
      <circle cx="113" cy="80" r="61" stroke={line} strokeDasharray="3 6" />
      <circle cx="113" cy="80" r="42" fill={paper} />
      <Person x={113} y={80} scale={1.65} />
      <path d="M113 19A61 61 0 0 1 174 80" stroke={accent} strokeWidth="8" />
      <circle
        cx="161"
        cy="115"
        r="21"
        fill={accent}
        stroke={paper}
        strokeWidth="3"
      />
      <path
        className="artTrace"
        pathLength="1"
        d="M151 115l7 7 13-16"
        stroke={paper}
        strokeWidth="4"
      />
    </>
  );
}
function Hiring() {
  return (
    <>
      <path d="M40 43H199" stroke={line} />
      {[0, 1, 2].map((i) => (
        <g
          className={i === 1 ? "artSheet" : undefined}
          key={i}
          transform={`translate(${53 + i * 67} ${i === 1 ? 72 : 90})`}
        >
          <rect x="-29" y="-37" width="58" height="77" fill={paper} rx="7" />
          <Person x={0} y={-7} color={i === 1 ? accent : ink} />
          <path d="M-16 20H16M-10 28H10" stroke={line} />
        </g>
      ))}
      <Star x={120} y={19} />
    </>
  );
}
function TeacherTraining() {
  return (
    <>
      <path d="M19 132H218" stroke={line} />
      <rect x="38" y="26" width="126" height="88" rx="5" fill={ink} />
      <path
        className="artTrace"
        pathLength="1"
        d="M51 85 74 47 95 85ZM51 96h45M104 47h42M104 59h29M104 71h37"
        stroke={paper}
        strokeWidth="2"
      />
      <path d="M39 114H170" strokeWidth="6" />
      <Person x={179} y={89} scale={2.1} color={accent} />
      <path d="M171 111 143 88 122 81" stroke={accent} strokeWidth="9" />
      <path d="M123 79 91 59" stroke={paper} />
    </>
  );
}
function Workforce() {
  return (
    <>
      <g transform="translate(59 12) rotate(7)">
        <Page x={0} y={0} w={101} h={116} />
        <path d="M16 18H80M16 32H65M16 46H82" stroke={line} strokeWidth="4" />
        <path
          className="artTrace"
          pathLength="1"
          d="M14 94q28-40 12-6t16 0q-4 10 13 3"
          stroke={accent}
        />
      </g>
      <path d="M121 101Q121 61 161 61Q201 61 201 101Z" fill={soft} />
      <path d="M150 89V56H172V89" fill={accent} />
      <rect x="111" y="100" width="100" height="15" rx="7" fill={paper} />
    </>
  );
}
function PublicSkills() {
  return (
    <>
      <path d="M22 128H220" stroke={line} />
      <path d="M46 96V32H192V96L129 126H102Z" fill={paper} />
      <path
        d="M46 32 103 62 129 62 192 32M102 62V126M129 62V126"
        stroke={line}
      />
      <path
        className="artRoute"
        d="M71 99C31 10 197 108 164 44"
        stroke={accent}
        strokeWidth="3"
        strokeDasharray="3 6"
      />
      <Pin x={71} y={102} />
      <Pin x={164} y={57} />
      <g transform="translate(120 111) scale(.73)">
        <objects.Book />
      </g>
    </>
  );
}
function Bulk() {
  return (
    <>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${53 + i * 17} ${43 - i * 13})`}>
          <Page x={0} y={0} w={104} h={94} />
          <path d="M14 16H65" strokeWidth="4" />
          {[31, 46, 61, 76].map((y) => (
            <path
              key={y}
              d={`M14 ${y}h12m10 0h52`}
              stroke={line}
              strokeWidth="4"
              strokeDasharray="3 6"
            />
          ))}
        </g>
      ))}
      <path
        className="artScanner"
        d="M43 84H200"
        stroke={accent}
        strokeWidth="4"
      />
      <path d="M33 65v35M210 65v35" strokeWidth="5" />
    </>
  );
}
function Invitation() {
  return (
    <>
      <path d="M47 69 120 20 193 69V137H47Z" fill={soft} />
      <Page x={64} y={31} w={112} h={93} />
      <path d="M82 52h69M82 65h49" stroke={line} strokeWidth="4" />
      <path d="M47 69 120 112 193 69V137H47Z" fill={paper} />
      <path className="artSheet" d="M47 137 120 96 193 137" fill={shade} />
      <circle cx="120" cy="104" r="13" fill={accent} />
    </>
  );
}
export const institutionScenes = {
  "/faculty-development": Workshop,
  "/holistic-progress-card": Progress,
  "/schools": School,
  "/group-assessments": AssessGroup,
  "/group-counselling": RoundTable,
  "/vocational-basket": Basket,
  "/school-internships": FieldWork,
  "/colleges": Campus,
  "/universities": Technical,
  "/collaboration-courses": Collaboration,
  "/alumni-network": Alumni,
  "/leadership-training": Leadership,
  "/staff-upskilling": Upskill,
  "/staff-assessments": StaffReview,
  "/corporates": Hiring,
  "/government-teachers": TeacherTraining,
  "/contract-workforce": Workforce,
  "/government-skilling": PublicSkills,
  "/government-assessments": Bulk,
  "/contact-us": Invitation,
};
