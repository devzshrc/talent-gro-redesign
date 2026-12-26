// Shared isometric projection: both ground axes rise one unit for every two across.
const ink = "var(--city-ink)";
const accent = "var(--city-accent)";
const soft = "var(--city-soft)";
const edge = "var(--city-edge)";
const tile = "var(--city-tile)";

function Block({x, y, w, d, h, color = "white", side = soft, top = "white"}: {
  x:number; y:number; w:number; d:number; h:number; color?:string; side?:string; top?:string;
}) {
  const base = (w+d)/2;
  return <g transform={`translate(${x} ${y})`}>
    <path fill={color} d={`M0 ${base}l${-w} ${-w/2}v${-h}l${w} ${w/2}Z`}/>
    <path fill={side} d={`M0 ${base}l${d} ${-d/2}v${-h}l${-d} ${d/2}Z`}/>
    <path fill={top} d={`M0 ${base-h}l${-w} ${-w/2} ${d} ${-d/2} ${w} ${w/2}Z`}/>
  </g>;
}

function Tower({x,y,levels=3,dark=false}: {x:number;y:number;levels?:number;dark?:boolean}) {
  const h = levels*11+7;
  return <g transform={`translate(${x} ${y})`}>
    <Block x={0} y={-32} w={32} d={32} h={h} color={dark?ink:"white"} side={dark?"#43343c":tile} top={dark?ink:soft}/>
    {[-1,1].map(sign=><g key={sign} transform={`matrix(${sign} -.5 0 1 0 ${-h+4})`} stroke="none">
      {Array.from({length:levels},(_,i)=>[4,13,22].map(j=>
        <rect key={i+j*10} x={j} y={i*11} width="6" height="7" rx="1" fill={dark?(j===13 && i===1?"#ffcf52":"#ffffff55"):sign===1?edge:soft}/>
      ))}
    </g>)}
  </g>;
}

function Tree({x,y,small=false}:{x:number;y:number;small?:boolean}) {
  return <g transform={`translate(${x} ${y}) scale(${small ? .69 : 1})`}>
    <ellipse rx="10" ry="3" cx="4" stroke="none" fill={soft}/>
    <path d="M0 0v-16" stroke={ink} strokeWidth="1.6"/>
    <ellipse cy="-20" rx="9" ry="12" fill={tile}/>
    <path d="M-5-20q0-6 5-8" stroke="white" strokeWidth="2"/>
  </g>;
}

function Campus() {
  return <>
    <Tower x={173} y={93} levels={4}/>
    <Tower x={99} y={86} levels={2}/>
    <Block x={140} y={66} w={64} d={40} h={37}/>
    <g transform="matrix(1 .5 0 1 76 49)">
      <path d="M0 0 32-18 64 0Z" fill={accent}/>
      <circle cx="32" cy="-7" r="4" fill="white"/>
      <rect x="24" y="14" width="16" height="23" fill={ink}/>
      {[5,16,44,55].map(x=><rect key={x} x={x} y="4" width="5" height="32" rx="1"/>)}
    </g>
    <Block x={122} y={101} w={32} d={11} h={4}/>
    <Tree x={189} y={116}/><Tree x={206} y={107} small/>
  </>;
}

function Studio({lamp=false}:{lamp?:boolean}) {
  return <>
    <Block x={169} y={43} w={91} d={5} h={39} side={accent}/>
    <path d="M88 17l32 16v18L88 35Z" fill={soft}/>
    <path d="M93 32l7-5 7 9 5-3 5 11Z" fill={accent} stroke="none"/>
    <Block x={149} y={64} w={84} d={33} h={30}/>
    <Block x={149} y={30} w={88} d={37} h={5} top={tile}/>
    {lamp ? <>
      <path d="M152 77l6-24-18-16" stroke={ink} strokeWidth="3" fill="none"/>
      <path d="M139 32q-11-1-18 11l21 9q6-15-3-20" fill={accent}/>
      <path className="city-light" stroke="none" fill="#ffc33c" d="M122 43 94 64q12 15 43 8l5-20Z"/>
      <path d="M91 60l16-8 25 12-16 9Z"/>
      <path d="M111 59l11 5m-16-2 8 4" stroke={ink}/>
    </> : <>
      <Block x={131} y={49} w={38} d={19} h={2} top={ink}/>
      <g className="city-screen">
        <path d="M111 53 108 23q0-3 4-1l32 16q3 1 3 5l3 29Z" fill={ink}/>
        <path d="M116 33l19 10m-18-3 10 5m-9 2 20 10" stroke="white" strokeWidth="2"/>
      </g>
    </>}
    <Block x={95} y={99} w={28} d={25} h={17} color={accent} top={accent}/>
    <Block x={95} y={110} w={28} d={4} h={36} color={accent}/>
    <Tree x={201} y={103}/>
  </>;
}

function Lab() {
  return <>
    <Block x={145} y={62} w={74} d={50} h={28} side={ink}/>
    <Block x={145} y={31} w={78} d={54} h={4} top={tile}/>
    <g transform="matrix(1 .5 0 1 78 65)">
      {[13,24,19,30,38].map((v,i)=><rect key={i} className="city-result" x={i*11} width="7" y={23-v/2} height={v/2} rx="1" fill={accent}/>)}
    </g>
    {[0,1,2].map(i=><g key={i} transform={`translate(${101+i*15} ${46+i*7})`}>
      <rect x="-6" y="-27" width="12" height="30" rx="5"/>
      <rect className="city-result" x="-5" y={-10-i*4} width="10" height={12+i*4} rx="3" fill={accent}/>
      <ellipse cy="-27" rx="7" ry="3"/>
    </g>)}
    <path d="M159 32v12l-12 13q-5 9 13 11t18-8l-10-16V32Z"/>
    <path d="M152 56q6-4 20 0l4 6q-9 8-28 0Z" fill={accent}/>
    <ellipse cx="164" cy="32" rx="7" ry="3"/>
  </>;
}

function Airport() {
  return <>
    <Tower x={94} y={88} levels={3}/>
    <Block x={94} y={22} w={22} d={22} h={10} color={ink} side={ink} top={accent}/>
    <path d="M94 12V4" stroke={ink}/>
    <path d="M58 106l123-61 37 18-123 61Z" fill={ink} stroke="none"/>
    <path d="M78 115l121-61" stroke="white" strokeDasharray="8 6"/>
    <g className="city-plane" stroke={accent}>
      <path d="M142 68 99 55l10-6 58 7 25 34-11 5-25-21Z" fill={soft}/>
      <path d="M102 88l68-41q20-9 26-3t-14 17l-68 36Z"/>
      <path d="M113 93 92 74l9-4 24 12Z" fill={accent}/>
      <path d="M137 77l38-21" stroke={ink} strokeDasharray="2 5" strokeWidth="3"/>
    </g>
  </>;
}

function Printer() {
  return <>
    <Block x={145} y={64} w={78} d={59} h={40} side={ink}/>
    <Block x={145} y={23} w={78} d={59} h={8} color={accent} side={accent}/>
    <g transform="matrix(1 .5 0 1 76 55)">
      <rect y="9" width="60" height="11" rx="3" fill={ink}/>
      <circle cx="54" cy="29" r="3" fill={accent}/>
    </g>
    <g transform="matrix(1 .5 -1 .5 82 70)">
      <rect width="49" height="21" fill={tile}/>
      <g className="city-sheet">
        <rect width="49" height="27" rx="2"/>
        <path d="M6 7h27M6 13h37M6 19h24" stroke={ink} strokeWidth="2"/>
      </g>
    </g>
    <g transform="matrix(1 .5 0 1 119 11)">
      <rect width="56" height="36" rx="2"/>
      <rect x="6" y="6" width="12" height="12" rx="2" fill={accent}/>
      <path d="M24 9h24M24 15h16M6 24h42M6 29h36" stroke={ink}/>
    </g>
  </>;
}

function Launch() {
  return <>
    <Tower x={91} y={97} levels={4}/>
    <Block x={153} y={72} w={56} d={56} h={9} top={ink}/>
    <ellipse cx="153" cy="91" rx="27" ry="13" fill="none" stroke="white" strokeDasharray="5 4"/>
    <g className="city-rocket" stroke={accent}>
      <path d="M139 62q-17 7-17 27l24-9h15l24 9q0-20-18-27Z" fill={accent}/>
      <path d="M140 79q-10-43 13-59 23 16 13 59-13 7-26 0Z"/>
      <path d="M139 39q4-12 14-19 10 7 14 19Z" fill={accent}/>
      <circle cx="153" cy="55" r="9" fill={ink} strokeWidth="3"/>
      <path d="M145 82h16l3 6h-22Z" fill={ink}/>
    </g>
  </>;
}

function Class({idea=false}:{idea?:boolean}) {
  return <>
    <Block x={178} y={43} w={85} d={5} h={47} side={accent}/>
    <g transform="matrix(1 .5 0 1 97 5)">
      <rect width="76" height="39" rx="3" fill={ink}/>
      {idea ? <g className="city-idea" fill="#ffc950">
        <circle cx="38" cy="16" r="10"/><path d="M34 29h8" stroke="#ffc950" strokeWidth="4"/>
      </g> : <>
        <path d="M30 8v22l20-11Z" fill="white"/>
        <path d="M7 34h61" stroke="white"/><path className="city-progress" d="M7 34h28" stroke={accent} strokeWidth="3"/>
      </>}
    </g>
    {[0,1].map(i=><g key={i} transform={`translate(${-i*26} ${i*13})`}>
      <Block x={146} y={64} w={72} d={15} h={16} top={accent}/>
      <path d="M97 66l9-5 15 8-9 5Z"/>
    </g>)}
    <Tree x={199} y={104}/>
  </>;
}

const buildings = {
  lab: <Lab/>, guidance: <Studio lamp/>, abroad: <Airport/>, internship: <Studio/>,
  courses: <Class/>, founders: <Class idea/>, launch: <Launch/>, resume: <Printer/>,
  finder: <><Campus/><g className="city-lens" stroke={ink}>
    <path d="M162 83l24 24" strokeWidth="9"/>
    <circle cx="145" cy="66" r="25" fill="#ffffff99" strokeWidth="5"/>
    <path d="M134 66l8 8 15-17" stroke={accent} fill="none" strokeWidth="4"/>
  </g></>,
  campus: <Campus/>,
  office: <><Tower x={111} y={87} levels={3}/><Tower x={157} y={111} levels={6} dark/><Tree x={92} y={106}/></>,
  network: <><Tower x={145} y={74} levels={2}/><Tower x={90} y={97} levels={2}/><Tower x={185} y={111} levels={2}/><path d="M90 61Q134 4 185 76" stroke={accent} fill="none" strokeDasharray="4 4"/></>,
};

export type Building = keyof typeof buildings;
export function City({name}: {name: Building}) {
  return <svg className="city" viewBox="0 0 272 172" aria-hidden="true" fill="white" stroke={edge} strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round">
    <path fill={soft} stroke="none" d="M9 105q-9-5 0-10l120-60q7-4 14 0l120 60q9 5 0 10l-120 60q-7 4-14 0Z"/>
    <path d="M9 100q-9-5 0-10l120-60q7-4 14 0l120 60q9 5 0 10l-120 60q-7 4-14 0Z"/>
    <path stroke={soft} fill="none" strokeDasharray="1 5" d="M20 95l110 55m-96-62 110 55m-91-66 110 55M150 41l101 50-81 41"/>
    <Tree x={49} y={100} small/><Tree x={229} y={98}/>
    <g className="city-building">{buildings[name]}</g>
  </svg>;
}
