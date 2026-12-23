// Ink outlines and a separate moving accent keep each drawing legible at small sizes.
const drawings = {
  report: ["M61 14h50l14 14v66H61z M111 14v15h14 M73 34h21 M73 45h31", "M75 79V65h8v14z M90 79V57h8v22z M105 79V50h8v29z"],
  talk: ["M45 21h72v46H76L58 81V67H45z M60 37h41 M60 49h26", "M92 51h55v32h-11v12l-16-12H92Z M104 67h1m12 0h1m12 0h1"],
  travel: ["M107 56a36 36 0 1 1-72 0 36 36 0 1 1 72 0 M35 56h72 M71 20c-22 16-22 56 0 72 22-16 22-56 0-72 M42 36h58 M42 76h58", "M83 44l69-29-27 61-10-23z M115 53l37-38"],
  campus: ["M43 85h106v8H43z M50 43h92v8H50z M57 51v34h9V51 M91 51v34h10V51 M126 51v34h9V51", "M42 43l54-29 54 29z M96 28a4 4 0 1 0 .1 0"],
  work: ["M44 34h104v57H44z M77 34V21h38v13 M44 50q52 26 104 0", "M87 57h18v16H87z M75 34V19h42v15h-7v-8H82v8z"],
  resume: ["M62 14h66v80H62z M74 57h42 M74 68h32 M74 79h21 M82 26a7 7 0 1 0 .1 0 M71 48q11-15 22 0", "M109 80l28-35 9 7-28 35-13 5z M132 51l9 7"],
  rocket: ["M77 52Q53 51 49 76l25-6 M103 75q2 21-24 24l6-22 M68 79 55 92 M61 76l-8 6", "M69 66Q91 16 139 15q-2 45-51 65z M112 34a9 9 0 1 0 .1 0"],
  teach: ["M67 19h84v57H83 M109 76v17 M94 93h30 M58 35a11 11 0 1 0 .1 0 M36 91V76q0-12 14-12h22l20-15 6 8-24 21v13", "M105 56V43h6v13z M117 56V36h6v20z M129 56V28h6v28z"],
  network: ["M96 30 60 76h72z M60 63a13 13 0 1 0 .1 0 M132 63a13 13 0 1 0 .1 0", "M96 14a16 16 0 1 0 .1 0 M53 75l6 6 9-11 M125 75l6 6 9-11"],
  book: ["M96 33Q75 18 44 24v60q29-6 52 8 23-14 52-8V24q-31-6-52 9v59 M56 42l25 3 M56 54l25 3 M56 66l16 2", "M112 23l21-4v42l-11-6-10 10z"],
  check: ["M63 22h66v72H63z M80 16h32v13H80z M74 44h6v6h-6z M89 47h25 M74 62h6v6h-6z M89 65h17 M74 80h23", "M127 61a18 18 0 1 0 .1 0 M118 79l6 6 12-13"],
};
function subject(path: string) {
  if (/assessment/.test(path)) return "check";
  if (/counselling/.test(path)) return "talk";
  if (/abroad/.test(path)) return "travel";
  if (/university|colleges|universities|schools/.test(path)) return "campus";
  if (/internship|corporates|vocational/.test(path)) return "work";
  if (/resume/.test(path)) return "resume";
  if (/startup/.test(path)) return "rocket";
  if (/faculty|teacher/.test(path)) return "teach";
  if (/alumni|leadership/.test(path)) return "network";
  if (/progress|upskilling/.test(path)) return "report";
  return "book";
}
export function ServiceArt({href}: {href: string}) {
  const [outline, accent] = drawings[subject(href)];
  return <div className="service-sketch" aria-hidden="true">
    <svg viewBox="0 0 192 110" fill="white" stroke="#233047" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx="96" cy="98" rx="54" ry="4" fill="currentColor" opacity=".12" stroke="none"/>
      <path d={outline}/>
      <path d={accent} fill="currentColor"/>
    </svg>
  </div>;
}
