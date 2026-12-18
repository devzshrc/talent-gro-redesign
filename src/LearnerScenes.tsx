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

function CareerSuite() {
  return (
    <>
      <path
        d="M25 114 46 45 99 29 143 48 190 30 207 114 153 133 99 115 47 132Z"
        fill={paper}
      />
      <path
        d="M99 29 143 48 153 133 99 115ZM25 114 46 45 47 132Z"
        fill={shade}
        stroke="none"
      />
      <path
        d="M99 29V115M143 48 153 133M33 92 87 72 130 96M73 37 81 75 63 126"
        stroke={line}
        strokeWidth="1.3"
      />
      <path
        className="artRoute"
        d="M54 106Q105 105 91 75C78 44 52 93 87 88S110 47 153 68"
        stroke={accent}
        strokeWidth="3"
        strokeDasharray="4 6"
      />
      <Pin x={54} y={103} />
      <g transform="translate(163 83) scale(1.22)">
        <objects.Compass />
      </g>
    </>
  );
}
function Counselling() {
  return (
    <>
      <path d="M21 133H220" stroke={line} />
      <path d="M29 81v41h46M211 81v41h-46" strokeWidth="5" />
      <path d="M45 134V121M197 134V121M119 88v43M96 132h46" strokeWidth="3" />
      <path d="M74 87h93" strokeWidth="6" />
      <g transform="translate(20 4)">
        <Seated />
      </g>
      <g transform="translate(222 4) scale(-1 1)">
        <Seated mentor />
      </g>
      <path d="M91 77h17v9H91Z" fill={accent} />
      <path d="M116 85h24l10-21h-26Z" fill={shade} />
      <g transform="translate(115 36) scale(.66)">
        <objects.Dialogue />
      </g>
    </>
  );
}
function Seated({ mentor = false }: { mentor?: boolean }) {
  return (
    <>
      <path d="M23 106h42l8 23h9M22 103l-2 10h37l5 16h9" strokeWidth="6" />
      <path
        d="M15 108Q11 61 34 63 48 66 46 101L49 108Z"
        fill={mentor ? ink : accent}
      />
      <circle cx="34" cy="49" r="13" fill={paper} />
      <path d="M22 56Q9 31 37 34Q51 35 49 43L30 45 26 55Z" fill={ink} />
      <path d="M33 76l15 13 22-9" stroke={ink} strokeWidth="10" />
      <path d="M33 76l15 13 22-9" stroke={paper} strokeWidth="6" />
    </>
  );
}
function StudyAbroad() {
  return (
    <>
      <path
        d="M22 73C-2 140 204 94 184 53 170 25 146 84 208 29"
        strokeDasharray="4 6"
        stroke={line}
      />
      <g transform="translate(95 87) rotate(-12)">
        <objects.Globe />
      </g>
      <g className="artFlight" transform="translate(174 41) rotate(-28)">
        <path
          d="M-48-5H-19L-34-36H-22L9-5H31Q55 0 31 6H9L-22 37H-34L-19 6H-48L-55 16H-63L-59 0-63-16H-55Z"
          fill={paper}
        />
        <path d="M-46-5V6H-51L-57 16H-63L-59 0-63-16H-55Z" fill={accent} />
        <path
          d="M-21 0H21"
          stroke={line}
          strokeDasharray="1 5"
          strokeWidth="3"
        />
      </g>
      <path d="M27 137h166M145 118h56M38 46h15" stroke={line} />
    </>
  );
}
function SchoolCourse() {
  return (
    <>
      <g transform="translate(109 101) scale(1.25) rotate(-9)">
        <objects.Book />
      </g>
      <g transform="translate(102 45) rotate(-7)">
        <rect x="-42" y="-23" width="84" height="47" rx="8" fill={ink} />
        <path
          d="M-18-7-28 0-18 7M18-7 28 0 18 7M4-12-4 12"
          stroke={paper}
          strokeWidth="4"
        />
      </g>
      <Pencil x={183} y={75} angle={21} />
      <Star x={45} y={56} />
      <Star x={160} y={24} />
    </>
  );
}
function CollegeCourse() {
  return (
    <>
      <path d="M36 119V36Q36 27 45 27H169Q178 27 178 36V119Z" fill={ink} />
      <path d="M42 34H172V112H42Z" fill={paper} />
      <path d="M20 119H194Q192 131 179 131H35Q22 131 20 119Z" fill={shade} />
      <path d="M93 120h28" strokeWidth="4" />
      <rect
        x="53"
        y="44"
        width="73"
        height="48"
        rx="3"
        fill={tint}
        stroke="none"
      />
      <circle cx="89" cy="68" r="17" fill={accent} stroke="none" />
      <circle cx="88" cy="32" r="0.9" fill={line} stroke="none" />
      <path d="M85 60 97 68 85 76Z" fill={paper} stroke="none" />
      <path
        d="M138 47h23m-23 11h17m-17 11h23m-23 11h12M54 101h81"
        stroke={line}
        strokeWidth="3"
      />
      <path
        className="artPlayback"
        d="M55 101h47"
        stroke={accent}
        strokeWidth="3"
      />
      <circle
        className="artPlayhead"
        cx="102"
        cy="101"
        r="3.5"
        fill={accent}
        stroke="none"
      />
      <g transform="translate(169 111) scale(.84)">
        <objects.Book />
      </g>
    </>
  );
}
function ProfessionalCourse() {
  return (
    <>
      <path d="M29 135H184" stroke={line} />
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${40 + i * 7} ${112 - i * 25})`}>
          <path d="M111 0H9Q-7 12 9 23H111Z" fill={i === 1 ? ink : paper} />
          <path
            d="M18 0v23m6-23v23m64-23v23m6-23v23"
            stroke={i === 1 ? paper : line}
          />
          <path d="M37 12h35" stroke={i === 1 ? paper : ink} strokeWidth="3" />
        </g>
      ))}
      <circle cx="159" cy="62" r="46" fill={paper} />
      {Array.from({ length: 12 }, (_, i) => (
        <path
          key={i}
          transform={`rotate(${i * 30} 159 62)`}
          d="M159 23v5"
          stroke={line}
        />
      ))}
      <path className="artMinute" d="M159 32V62" strokeWidth="4" />
      <path d="M159 62L182 75" strokeWidth="4" />
      <path d="M159 108a46 46 0 0 1-45-37" stroke={shade} strokeWidth="3" />
      <path d="M159 23A39 39 0 0 1 198 62" stroke={accent} strokeWidth="6" />
      <circle cx="159" cy="62" r="4" fill={accent} />
    </>
  );
}
function Internship() {
  return (
    <>
      <path d="M42 130h150" stroke={line} />
      <g className="artBadge">
        <g transform="rotate(-12 104 74)">
          <path d="M72 17h14l31 54-14 7ZM143 17h-14l-32 54 15 7Z" fill={ink} />
          <path
            d="m75 18 30 52m31-52-28 52"
            stroke={paper}
            strokeDasharray="3 4"
          />
          <rect x="48" y="58" width="121" height="78" rx="10" fill={paper} />
          <path d="M95 67h26" strokeWidth="6" />
          <rect
            x="61"
            y="79"
            width="38"
            height="44"
            rx="4"
            fill={soft}
            stroke="none"
          />
          <Person x={80} y={101} scale={0.85} />
          <path d="M111 87h43" strokeWidth="5" />
          <path d="M111 99h30m-30 9h40" stroke={line} strokeWidth="3" />
          <path d="M62 72h10m5 0h5" stroke={accent} strokeWidth="2.5" />
          <path d="M111 119h22m4 0h4m4 0h6" stroke={ink} strokeWidth="2" />
        </g>
      </g>
      <g transform="translate(172 107) scale(.77)">
        <objects.Case />
      </g>
    </>
  );
}
function Jobs() {
  return (
    <>
      <path d="M38 131V39H77L84 49H172V131Z" fill={ink} />
      {[0, 1, 2].map((i) => (
        <g
          key={i}
          transform={`translate(${52 + i * 34} ${36 - i * 6}) rotate(${i * 8 - 10})`}
        >
          <rect width="66" height="92" rx="4" fill={paper} />
          <path
            d="M12 14h36M12 25h25"
            stroke={i === 2 ? accent : line}
            strokeWidth="4"
          />
        </g>
      ))}
      <path d="M38 131 29 74H160L171 131Z" fill={shade} />
      <path d="M50 86h35v12H50Z" fill={paper} />
      <path d="M57 92h20" stroke={accent} strokeWidth="3" />
      <path d="M57 109h48m-48 8h35" stroke={line} strokeWidth="2" />
      <g className="artLens" transform="translate(169 91) scale(1.15)">
        <objects.SearchLens />
      </g>
    </>
  );
}
function Resume() {
  return (
    <>
      <g transform="rotate(-7 110 80)">
        <Page x={57} y={20} w={104} h={119} />
        <circle cx="82" cy="49" r="15" fill={tint} stroke="none" />
        <Person x={82} y={49} scale={0.59} />
        <path d="M106 42h39" strokeWidth="5" />
        <path
          d="M106 53h26M72 76h73m-73 15h65m-65 15h73m-73 15h42"
          strokeWidth="3"
          stroke={line}
        />
        <path
          className="artTrace"
          pathLength="1"
          d="M72 91h39"
          stroke={accent}
          strokeWidth="4"
        />
      </g>
      <Pencil x={163} y={88} angle={32} />
      <Star x={183} y={32} />
      <Star x={202} y={47} small />
    </>
  );
}
function Portfolio() {
  return (
    <>
      <g transform="rotate(-11 90 80)">
        <path d="M42 124V45Q42 40 47 40H82L93 51H181V124Z" fill={ink} />
        <rect x="54" y="27" width="83" height="84" rx="3" fill={paper} />
        <path d="M63 38H128V94H63Z" fill={tint} stroke="none" />
        <path
          d="M63 86 90 57 102 71 112 63 128 82V95H63Z"
          fill={line}
          stroke="none"
        />
        <circle cx="112" cy="51" r="7" fill={accent} stroke="none" />
      </g>
      <g className="artSheet" transform="rotate(10 160 72)">
        <Page x={120} y={23} w={72} h={83} />
        <path d="M131 68l15-14 12 4 20-22" stroke={accent} strokeWidth="3" />
        <path d="M132 78h45m-45 8h31" stroke={line} />
      </g>
      <path d="M52 138 64 80 205 70 190 128Z" fill={paper} />
      <path d="M79 99l33-2" strokeWidth="6" stroke={accent} />
      <path d="M79 111l52-4" />
    </>
  );
}
function UniversityFinder() {
  return (
    <>
      <path
        d="M18 126 49 53 114 66 184 43 220 115 146 139 81 121Z"
        fill={paper}
      />
      <path d="M81 121 114 66 146 139Z" fill={shade} stroke="none" />
      <path
        d="M44 72 119 89 196 66M31 98 131 117 210 95M81 121 114 66 146 139"
        stroke={line}
      />
      <g transform="translate(109 71) scale(.94)">
        <objects.Hall />
      </g>
      <Pin x={176} y={97} scale={1.45} />
      <Pin x={50} y={115} scale={0.8} />
    </>
  );
}
function Founder() {
  return (
    <>
      <path d="M22 131H215M58 132V58H183V132" fill={paper} />
      <path d="M71 80h50v37H71ZM136 81h34v50H136Z" fill={tint} />
      <path d="M78 105l16-17m-6 20 16-18" stroke={paper} strokeWidth="4" />
      <path d="M62 30H178L195 57H45Z" fill={paper} />
      {Array.from({ length: 6 }, (_, i) => (
        <path
          key={i}
          d={`M${62 + i * 19.33} 30h19.33L${70 + i * 25} 57v4q-12.5 18-25 0v-4Z`}
          fill={i % 2 ? paper : accent}
        />
      ))}
      <path className="artForward" d="M147 104v6" strokeWidth="4" />
    </>
  );
}
function Launchpad() {
  return (
    <>
      <path
        d="M31 112Q38 51 85 40m53 91q51-5 65-57"
        stroke={line}
        strokeDasharray="4 6"
      />
      <g className="artFlight" transform="translate(122 74) rotate(39)">
        <path d="M-15-2Q-40 10-35 43L-11 28H11L35 43Q40 10 15-2Z" fill={ink} />
        <path d="M-14 31Q-31-27 0-64Q31-27 14 31Z" fill={paper} />
        <path d="M-15-36Q-10-54 0-64Q10-54 15-36Z" fill={accent} />
        <circle r="11" cy="-11" fill={tint} />
        <path d="M-14 25h28" />
        <path d="M-7 37Q-15 55 0 74Q14 55 7 37Z" fill={accent} stroke="none" />
      </g>
      <Star x={58} y={81} />
      <Star x={185} y={59} small />
    </>
  );
}
function Strengths() {
  return (
    <>
      <path
        d="M121 131H46l21-28h108l20 28ZM60 103 82 75h75l24 28ZM78 75 103 46h37l22 29Z"
        fill={shade}
      />
      <path d="M55 120 120 47 185 120Z" fill={paper} />
      <path d="M120 48v-32l39 10-39 11" fill={accent} />
      <path
        className="artRoute"
        d="M83 121l23-24-6-8 14-10 6-20"
        stroke={accent}
        strokeDasharray="4 5"
        strokeWidth="3"
      />
    </>
  );
}
function Personality() {
  return (
    <>
      {[0, 1, 2].map((i) => (
        <g key={i} transform={`translate(${36 + i * 35} ${22 + i * 4})`}>
          <path
            d="M15 108V86C-26 10 62-35 82 32L94 54 81 57V76Q81 84 69 84H55V108Z"
            fill={[shade, paper, tint][i]}
          />
          <path d="M63 37h7" strokeWidth="3" />
        </g>
      ))}
      <path
        className="artPulse"
        d="M151 42C133 24 117 47 151 69 185 47 169 24 151 42Z"
        fill={accent}
        stroke="none"
      />
    </>
  );
}
function Paths() {
  return (
    <>
      <path
        d="M40 137H201M86 137q88-12 23-42M161 137q37-34-33-44"
        stroke={line}
      />
      <path d="M114 130V21h9v109" fill={ink} />
      <path d="M64 28H169L188 43 169 58H64Z" fill={accent} />
      <path d="M161 66H57L38 81 57 96H161Z" fill={paper} />
      <path
        className="artForward"
        d="M139 43h26m-7-7 7 7-7 7"
        stroke={paper}
        strokeWidth="3"
      />
      <path d="M94 81H62m7-7-7 7 7 7" strokeWidth="3" />
    </>
  );
}
function Aptitude() {
  return (
    <>
      {[0, 1, 2, 3].map((i) => (
        <g
          key={i}
          transform={`translate(${i % 2 ? 126 : 66} ${i < 2 ? 24 : 84})`}
        >
          <rect width="50" height="50" rx="7" fill={i === 3 ? accent : paper} />
          {i === 0 ? (
            <circle cx="25" cy="25" r="13" fill={shade} />
          ) : i === 1 ? (
            <path d="M10 38 25 10 40 38Z" fill={tint} />
          ) : i === 2 ? (
            <path d="M25 8 42 25 25 42 8 25Z" fill={ink} />
          ) : (
            <path
              className="artPulse"
              d="M17 17c0-12 24-12 16 0l-8 9v3m0 7v1"
              stroke={paper}
              strokeWidth="4"
            />
          )}
        </g>
      ))}
    </>
  );
}
export const learnerScenes = {
  "/assessments": CareerSuite,
  "/career-counselling": Counselling,
  "/study-abroad": StudyAbroad,
  "/school-courses": SchoolCourse,
  "/college-courses": CollegeCourse,
  "/professional-courses": ProfessionalCourse,
  "/internship": Internship,
  "/jobs": Jobs,
  "/resume-builder": Resume,
  "/portfolio": Portfolio,
  "/university-finder": UniversityFinder,
  "/courses/future-founder": Founder,
  "/courses/startup-launchpad": Launchpad,
  "/strength-finder": Strengths,
  "/personality-assessment": Personality,
  "/career-audit": Paths,
  "/aptitude-assessment": Aptitude,
};
