import type { LucideIcon } from "lucide-react";

// Paper cutouts sit on the same horizon as the program finder.
export function FieldNote({mark: Mark, path}:{mark:LucideIcon;path:string}) {
  const travel = /abroad/.test(path);
  const compass = /assessment|strength-finder|career-audit/.test(path);
  const conversation = /counselling|contact|communication|mentor/.test(path);
  const record = /resume|progress-card|credential/.test(path);
  const campus = /^\/(schools|colleges|universities|university-finder|alumni-network)$/.test(path);
  const launch = /startup|founder|school-courses/.test(path);
  const work = /internship|corporate|leadership|staff/.test(path);
  return <div className="v-cover" aria-hidden>
    <svg viewBox="0 0 360 240" fill="none" className="fieldNote">
      <circle cx="262" cy="57" r="29" fill="#fff4cc"/>
      <path d="M30 115Q18 46 112 86T260 154Q350 146 321 87" stroke="white" strokeWidth="2" strokeDasharray="4 6"/>
      <g className="noteLayer" stroke="#302d29" strokeWidth="1.6" strokeLinejoin="round" strokeLinecap="round">
        {conversation ? <>
          <path d="M88 45h126q21 0 21 22v45q0 21-21 21h-70l-36 26 4-26H88q-21 0-21-21V67q0-22 21-22Z" fill="#fffdf5"/>
          {[119,150,181].map(x=><circle key={x} className="noteDot" cx={x} cy="88" r="7" fill="var(--paperTone)"/>)}
          <path d="M176 113h92q19 0 19 20v31q0 19-19 19h-42l-28 20 1-20h-23q-19 0-19-19v-31q0-20 19-20Z" fill="var(--paperTone)"/>
          <path d="M182 137h61m-61 19h36" strokeWidth="3"/>
        </> : record ? <g transform="rotate(-9 172 120)">
          <rect x="113" y="32" width="149" height="181" rx="9" fill="var(--paperTone)" transform="rotate(16 170 116)"/>
          <rect x="95" y="26" width="147" height="183" rx="8" fill="#fffdf6"/>
          <circle cx="132" cy="67" r="20" fill="#c4e7dc"/>
          <circle cx="132" cy="61" r="6"/>
          <path d="M120 79q12-19 24 0M166 58h54m-54 14h32M115 111h103m-103 16h103m-103 16h66m-66 34h50"/>
          <path d="m181 185 53-78 13 9-54 77-18 12Z" fill="var(--paperTone)"/>
        </g> : campus ? <>
          <path d="M65 105 177 34l112 71Z" fill="var(--paperTone)"/>
          <path d="M82 105h190v88H82zM70 193h216v14H70z" fill="#fffdf5"/>
          {[98,140,182,224].map(x=><path key={x} d="M0 117h24v76H0zM7 124v62m10-62v62" transform={`translate(${x} 0)`} fill="#cee7df"/>)}
          <circle cx="177" cy="77" r="16" fill="white"/>
          <path d="M177 66v11l8 4"/>
        </> : launch ? <g transform="rotate(32 175 118)">
          <path d="M137 116q-33 19-31 70l38-20h62l38 20q2-51-31-70Z" fill="var(--paperTone)"/>
          <path d="M175 17q-58 50-30 154h60q28-104-30-154Z" fill="#fffdf5"/>
          <path d="M147 57q10-23 28-40 18 17 28 40Zm13 124q-2 23 15 41 17-18 15-41Z" fill="var(--paperTone)"/>
          <circle cx="175" cy="97" r="21" fill="#bfdfed"/>
          <path d="M147 154h56m-36-62 8-8"/>
        </g> : compass ? <g transform="translate(176 126)">
          <circle r="87" fill="var(--paperTone)" />
          <circle r="77" fill="#fffdf6" />
          <circle r="68" strokeWidth="6" strokeDasharray="1 8"/>
          <path d="M-56 0h112M0-56v112" opacity=".4"/>
          <g className="noteNeedle" transform="rotate(32)">
            <path d="M0-62 16 0 0 62-16 0Z" fill="#c9e2da" />
            <path d="M0-62 16 0H-16Z" fill="var(--paperTone)" />
            <circle r="7" fill="#fffdf6"/>
          </g>
        </g> : travel ? <>
          <circle cx="172" cy="122" r="82" fill="#efffff"/>
          <ellipse cx="172" cy="122" rx="41" ry="82"/>
          <path d="M90 122h164M172 40v164M105 75q66 31 134 0M105 169q66-31 134 0"/>
          <path d="m202 87 93-58-37 87-14-31Z" fill="var(--paperTone)"/>
          <path d="m244 85 51-56-62 59-3 20 16-19" fill="white"/>
        </> : work ? <>
          <rect x="133" y="50" width="94" height="48" rx="13" fill="#fff7dd"/>
          <rect x="145" y="61" width="70" height="29" rx="6" fill="#bcd8d7"/>
          <rect x="76" y="81" width="208" height="126" rx="16" fill="var(--paperTone)"/>
          <path d="M76 98q0-17 17-17h174q17 0 17 17v36q-104 36-208 0Z" fill="#fff5db"/>
          <rect x="164" y="137" width="32" height="26" rx="5" fill="#ffc963"/>
          <path d="M175 148h10M94 158v32h118" strokeDasharray="3 5"/>
        </> : <>
          <path d="M63 65q67-9 117 22 49-31 117-22v131q-59-10-117 15-58-25-117-15Z" fill="var(--paperTone)"/>
          <path d="M74 47q61-4 106 30 45-34 106-30v136q-59-5-106 21-47-26-106-21Z" fill="#fffdf6"/>
          <path d="M180 77v127M94 81q31-1 65 15M94 100q31-1 65 15M94 119q20-1 42 8M201 95q25-13 67-15M201 114q25-13 67-15"/>
          <path d="M232 53v73l12-14 12 9V48Z" fill="var(--paperTone)"/>
        </>}
      </g>
      <g className="noteSeal" transform="translate(254 165) rotate(9)">
        <rect x="-36" y="-36" width="72" height="72" rx="19" fill="white"/>
        <Mark x="-20" y="-20" width="40" height="40" strokeWidth="1.4"/>
      </g>
    </svg>
  </div>;
}
