import "./projectArt.css";

const paint = "var(--paint)";
const wash = "var(--wash)";
const shade = "var(--shade)";
const ink = "#363b47";

export const projectArt = {
  desk: (
    <g>
      <g transform="rotate(-8 112 75)">
        <rect x="44" y="25" width="138" height="94" rx="9" fill={shade} />
        <rect x="44" y="21" width="138" height="94" rx="9" fill={wash} />
        <path d="M55 29h37" stroke={paint} strokeWidth="3" />
      </g>
      <g transform="rotate(3 120 76)">
        <rect x="53" y="34" width="138" height="92" rx="9" fill={shade} />
        <rect x="53" y="30" width="138" height="92" rx="9" />
        <path d="M53 47h138" />
        {[64, 71, 78].map((x) => (
          <circle
            key={x}
            cx={x}
            cy="39"
            r="2"
            fill={x === 64 ? paint : shade}
            stroke="none"
          />
        ))}
        <path d="M96 39h63" stroke={shade} strokeWidth="5" />
        <rect x="63" y="57" width="58" height="54" rx="4" fill={wash} />
        <path
          d="m82 76-8 8 8 8m20-16 8 8-8 8m-6-22-8 28"
          fill="none"
          strokeWidth="3"
        />
        <path d="M132 63h39" strokeWidth="4" />
        <path d="M132 74h48m-48 7h37" strokeWidth="2.5" stroke={shade} />
        <rect x="131" y="92" width="36" height="14" rx="5" fill={paint} />
        <path d="M141 99h15" stroke="white" strokeWidth="2.5" />
      </g>
      <g className="pj-pointer">
        <path d="m158 105 35 9-13 6 9 10-6 5-9-11-7 12z" fill={shade} />
        <path d="m158 101 35 9-13 6 9 10-6 5-9-11-7 12z" />
      </g>
    </g>
  ),
  format: (
    <g>
      <path d="M56 108V36q0-7 7-7h113q7 0 7 7v72" fill={shade} />
      <rect x="54" y="26" width="126" height="90" rx="7" />
      <rect x="60" y="33" width="114" height="73" rx="3" fill={wash} />
      <path
        d="M89 34v19L62 79m0 21 31-31 37 36m-15-70v22l21 21 36-34m-15 61 16-16"
        stroke="white"
        strokeWidth="7"
        fill="none"
      />
      <path
        d="M81 82h35q12 0 12-9t12-9h19"
        strokeDasharray="3 5"
        strokeWidth="2.3"
        fill="none"
      />
      <circle cx="81" cy="82" r="5" fill={paint} />
      <path d="M54 108h126l17 13q1 8-10 8H48q-11 0-11-8z" fill={shade} />
      <path d="M54 108h126l17 13H37z" />
      <path d="M100 121l4-6h27l4 6z" fill={wash} />
      <path d="M71 112h91" strokeWidth="2" />
      <ellipse cx="155" cy="70" rx="14" ry="4" stroke="none" fill={shade} />
      <g className="pj-pin">
        <path
          d="M155 70q-19-20-19-34a19 19 0 0 1 38 0q0 14-19 34z"
          fill={paint}
        />
        <circle cx="155" cy="36" r="8" />
        <path
          d="M142 35q1-9 10-12"
          fill="none"
          stroke="white"
          strokeOpacity=".75"
        />
      </g>
    </g>
  ),
  review: (
    <g>
      <g transform="rotate(-6 102 80)">
        <rect x="52" y="25" width="104" height="105" rx="7" fill={shade} />
        <rect x="49" y="21" width="104" height="105" rx="7" />
        {[64, 79, 94, 109, 124, 139].map((x) => (
          <g key={x}>
            <circle cx={x} cy="29" r="2.4" fill={ink} />
            <path d={`M${x} 29v-11a3 3 0 0 1 6 0v2`} fill="none" />
          </g>
        ))}
        <path d="M64 46h38" strokeWidth="4" />
        <path
          d="M64 61h69M64 72h53M64 102h39M64 112h53"
          stroke={shade}
          strokeWidth="3"
        />
        <path d="M62 87h70" stroke={wash} strokeWidth="12" />
        <path d="M64 87h64" strokeWidth="2.2" />
        <path
          className="pj-line"
          pathLength="1"
          d="M63 93q28-4 64 0"
          fill="none"
          stroke={paint}
          strokeWidth="3"
        />
      </g>
      <g transform="rotate(6 164 57)">
        <path
          d="M142 41h45q9 0 9 9v21q0 9-9 9h-21l-16 12V80h-8q-9 0-9-9V50q0-9 9-9z"
          fill={shade}
        />
        <path
          d="M142 37h45q9 0 9 9v21q0 9-9 9h-21l-16 12V76h-8q-9 0-9-9V46q0-9 9-9z"
          fill={wash}
        />
        <path d="M144 51h39m-39 10h25" strokeWidth="2.6" />
      </g>
      <g className="pj-pencil">
        <g transform="translate(129 90) rotate(22)">
          <path d="M0 0 15-7h55q6 0 6 7t-6 7H15Z" fill={paint} />
          <path d="m0 0 15-7V7zM60-7h6V7h-6z" />
          <path d="m0 0 6-3v6z" fill={ink} />
          <path d="M20-3h34" stroke="white" strokeOpacity=".7" />
        </g>
      </g>
    </g>
  ),
  award: (
    <g transform="rotate(-5 120 75)">
      <rect x="41" y="27" width="153" height="101" rx="7" fill={shade} />
      <rect x="41" y="23" width="153" height="101" rx="7" />
      <rect x="48" y="30" width="139" height="87" rx="3" fill={wash} />
      <path
        d="M54 46q10 0 10-10h107q0 10 10 10v55q-10 0-10 10H64q0-10-10-10Z"
        strokeWidth="1.2"
      />
      <path d="M87 51h61" strokeWidth="4" />
      <path d="M78 64h79m-69 9h59" strokeWidth="3" stroke={shade} />
      <path d="M69 99h50" strokeWidth="1" />
      <path d="M68 95q18-28 16-8t13 1q-1 8 13 3" fill="none" />
      <g className="pj-seal">
        <path
          d="m154 107-9 29 12-5 6 8 6-30 7 30 6-10 12 5-12-32"
          fill={paint}
        />
        <circle cx="169" cy="98" r="21" fill={shade} />
        <circle cx="169" cy="95" r="21" fill={paint} />
        <circle cx="169" cy="95" r="16" fill={wash} />
        <path d="m160 95 6 6 12-13" fill="none" strokeWidth="3" />
      </g>
    </g>
  ),
};
