import "./learningArt.css";

const accent = "var(--paint)";
const tint = "var(--wash)";
const shade = "var(--shade)";

function Prospectus({ selected = false }: { selected?: boolean }) {
  return (
    <g>
      <rect
        x="3"
        y="4"
        width="78"
        height="96"
        rx="7"
        fill={shade}
        stroke="none"
      />
      <rect width="78" height="96" rx="7" />
      <rect
        x="7"
        y="8"
        width="64"
        height="46"
        rx="4"
        fill={selected ? tint : shade}
        stroke="none"
      />
      <path d="M19 29l20-13 20 13zM23 29v15h32V29M18 48h42M32 29v15m14-15v15" />
      <circle cx="39" cy="24" r="2" fill={accent} stroke="none" />
      <path d="M11 65h38m-38 9h54m-54 8h25" fill="none" />
      {selected && <path fill={accent} d="M55 0h13v23l-6.5-5-6.5 5z" />}
    </g>
  );
}

export const learningArt = {
  scope: (
    <g>
      <g transform="rotate(-8 106 75)">
        <rect x="56" y="25" width="98" height="104" rx="8" fill={shade} />
        <rect x="56" y="20" width="98" height="104" rx="8" />
        <path d="M68 40h47" strokeWidth="3" />
        {[51, 75, 99].map((y) => (
          <g key={y} transform={`translate(69 ${y})`}>
            <rect width="12" height="12" rx="3" fill={tint} />
            <path d="M22 4h43m-43 6h28" />
          </g>
        ))}
        <path
          fill="none"
          d="M72 56l3 3 7-8m-10 53 3 3 7-8"
          stroke={accent}
          strokeWidth="2.8"
        />
      </g>
      <g className="la-search">
        <path d="M151 79l13 12-6 6-14-12" fill={shade} />
        <path d="M153 95l10-11 30 29c7 7-3 18-11 11z" fill={accent} />
        <path d="M158 100l10-11M166 96l19 18" strokeWidth="1.3" fill="none" />
        <circle cx="130" cy="61" r="35" fill={tint} />
        <circle cx="130" cy="61" r="29" />
        <path
          d="M110 53q4-10 15-13"
          stroke={shade}
          strokeWidth="4"
          fill="none"
        />
        <path
          d="M130 44l5 11 12 2-9 9 2 12-10-6-11 6 2-12-9-9 13-2z"
          fill={accent}
        />
      </g>
    </g>
  ),
  degree: (
    <g>
      <path
        d="M188 98H66a15 15 0 0 0 0 30h122v-5H68a10 10 0 0 1 0-20h120z"
        fill={accent}
      />
      <path d="M184 103H68a10 10 0 0 0 0 20h116q-5-10 0-20z" />
      <path d="M71 110h61m17 5h29" stroke={shade} strokeWidth="2.5" />
      <path d="M134 108h14v25l-7-5-7 5z" fill={accent} />
      <path
        d="M64 70h101a14 14 0 0 1 0 28H64v-5h99a9 9 0 0 0 0-18H64z"
        fill={tint}
      />
      <path d="M68 75h95a9 9 0 0 1 0 18H68q5-9 0-18z" />
      <path d="M73 84h52m14 4h22" stroke={shade} strokeWidth="2.5" />
      <g className="la-cap">
        <path d="M79 45v19q40 29 80 0V45z" fill={tint} />
        <path d="M49 40l69-23 70 23-70 23z" fill={accent} />
        <path d="M56 40l62 18 45-14" stroke="white" opacity=".7" fill="none" />
        <path d="M118 39l64 12v19" fill="none" />
        <ellipse cx="118" cy="39" rx="5" ry="3" />
        <path d="M177 84l3-15h5l4 15z" fill={accent} />
        <circle cx="182" cy="68" r="4" />
      </g>
    </g>
  ),
  compare: (
    <g>
      <g transform="translate(54 29) rotate(-9 39 48)">
        <Prospectus />
      </g>
      <g transform="translate(110 21) rotate(8 39 48)">
        <g className="la-pick">
          <Prospectus selected />
        </g>
      </g>
    </g>
  ),
  passport: (
    <g>
      <g transform="rotate(12 149 68)">
        <g className="la-ticket">
          <rect x="113" y="17" width="74" height="102" rx="7" />
          <path d="M113 80h74" strokeDasharray="3 4" />
          <path
            d="M148 45l25-18q5-2 4 4l-10 12 6 18-4 4-10-15-11 7-1 7-4 1-2-10-9-6 4-3 7 2z"
            fill={tint}
          />
          <path
            d="M146 91v15m5-15v15m3-15v15m7-15v15m5-15v15m8-15v15"
            strokeWidth="2.6"
          />
        </g>
      </g>
      <g transform="rotate(-9 101 79)">
        <rect x="58" y="29" width="86" height="99" rx="7" fill={shade} />
        <rect x="56" y="24" width="84" height="101" rx="7" fill={accent} />
        <path d="M65 25v99" />
        <circle cx="102" cy="71" r="23" />
        <ellipse cx="102" cy="71" rx="10" ry="23" fill={tint} />
        <path d="M79 71h46M83 58q19 9 38 0M83 84q19-9 38 0" fill="none" />
        <path d="M87 108h30" stroke="white" strokeWidth="3" />
      </g>
    </g>
  ),
  mic: (
    <g>
      <path
        d="M112 97h14v28h-14zM82 132q0-10 12-10h50q12 0 12 10z"
        fill={shade}
      />
      <path
        d="M80 64a39 39 0 0 0 78 0v-7h-6v7a33 33 0 0 1-66 0v-7h-6z"
        fill={tint}
      />
      <rect x="94" y="15" width="50" height="75" rx="25" />
      <path d="M94 57h50v8a25 25 0 0 1-50 0z" fill={accent} />
      <path d="M96 31h11m-13 9h13m-13 9h13m35-18h-11m13 9h-13m13 9h-13" />
      <circle cx="119" cy="72" r="5" />
      <g stroke={accent} strokeWidth="4">
        {[44, 53, 62, 71, 167, 176, 185, 194].map((x, i) => {
          const h = [5, 14, 23, 10][i % 4]!;
          return (
            <path className="la-wave" key={x} d={`M${x} ${58 - h}v${h * 2}`} />
          );
        })}
      </g>
    </g>
  ),
  lesson: (
    <g>
      <path d="M90 78l-21 54h8l21-54m51 0 21 54h-8l-21-54" fill={shade} />
      <rect x="47" y="20" width="146" height="92" rx="6" fill={tint} />
      <rect x="53" y="26" width="134" height="80" rx="2" />
      <path d="M67 42h66m-66 11h41" />
      <rect x="67" y="66" width="53" height="21" rx="2" />
      <path d="M67 66h26.5v21H67z" fill={accent} />
      <path d="M80 66v21m27-21v21" />
      <circle cx="153" cy="70" r="22" fill={tint} />
      <path d="M131 70h44m-22-22v44" />
      <path
        className="la-fraction"
        d="M153 48a22 22 0 0 1 0 44z"
        fill={accent}
      />
      <path d="M44 106h152v7H44z" fill={shade} />
      <rect x="65" y="100" width="23" height="6" rx="3" fill={accent} />
    </g>
  ),
};
