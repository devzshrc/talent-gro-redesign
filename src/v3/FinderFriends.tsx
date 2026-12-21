import { useRef } from "react";
import "./friends.css";

const crew = [
  {
    name: "Mira",
    role: "designer",
    skin: "#bd704d",
    shade: "#924733",
    hair: "#242036",
    jacket: "#e85c35",
    trim: "#ffae67",
  },
  {
    name: "Dev",
    role: "student",
    skin: "#e8a575",
    shade: "#ba6647",
    hair: "#272638",
    jacket: "#3769ba",
    trim: "#99c9f5",
  },
  {
    name: "Noor",
    role: "graduate",
    skin: "#a95e44",
    shade: "#7b382e",
    hair: "#261f2d",
    jacket: "#343550",
    trim: "#ffc765",
  },
  {
    name: "Arun",
    role: "mentor",
    skin: "#d5895c",
    shade: "#a55538",
    hair: "#272331",
    jacket: "#1b716a",
    trim: "#b7ead7",
  },
] as const;

const leaders = [
  {
    name: "Anita",
    role: "school principal",
    skin: "#cb845e",
    shade: "#a2543b",
    hair: "#403748",
    jacket: "#28558c",
    trim: "#8bc8de",
  },
  {
    name: "Kabir",
    role: "college professor",
    skin: "#df9967",
    shade: "#a85a3d",
    hair: "#282638",
    jacket: "#40506b",
    trim: "#97afe0",
  },
  {
    name: "Leena",
    role: "hiring manager",
    skin: "#aa6247",
    shade: "#793c30",
    hair: "#272434",
    jacket: "#2261c9",
    trim: "#88b7ff",
  },
  {
    name: "Ravi",
    role: "government program director",
    skin: "#da9466",
    shade: "#a95b42",
    hair: "#454453",
    jacket: "#223450",
    trim: "#6582ae",
  },
] as const;

function LeaderHair({ index, hair }: { index: number; hair: string }) {
  switch (index) {
    case 0:
      return (
        <g>
          <path
            fill={hair}
            d="M28 46Q12 31 27 18Q40 4 61 13Q79 18 75 39Q65 35 58 24Q51 36 34 38L33 49Z"
          />
          <path fill="#b3adba" d="M25 30Q43 32 57 18Q48 33 29 36Z" />
          <circle cx="57" cy="37" r="1.7" fill="#963930" />
        </g>
      );
    case 1:
      return (
        <g>
          <path
            fill={hair}
            d="M33 42Q42 57 50 54Q58 50 65 55L72 49Q73 70 56 72Q36 68 33 42"
          />
          <path
            fill="#204886"
            d="M24 45Q12 14 48 6Q81 7 76 41L57 29Q42 38 24 45"
          />
          <path
            fill="#3b6ec2"
            d="M21 35Q44 28 65 11Q72 14 74 19Q55 32 23 41Z"
          />
          <path fill="#163460" d="M35 11Q55 13 77 32L76 39Q51 20 28 17Z" />
        </g>
      );
    case 2:
      return (
        <path
          fill={hair}
          d="M25 45Q18 11 50 11Q78 11 76 40Q64 35 62 24Q53 35 35 37L32 47Z"
        />
      );
    default:
      return (
        <g>
          <path
            fill={hair}
            d="M27 44Q15 31 25 18Q30 11 45 12Q63 14 71 9Q85 23 70 31Q50 25 37 31L33 48Z"
          />
          <path
            fill="#adaeba"
            d="M23 28L36 25L32 44L26 41ZM38 16Q61 19 71 13Q66 22 38 16"
          />
          <path fill={hair} d="M46 56Q56 49 59 53Q65 51 70 56L58 55Z" />
        </g>
      );
  }
}

function LeaderOutfit({ index, trim }: { index: number; trim: string }) {
  if (index === 0)
    return (
      <g>
        <path fill={trim} d="M23 76L33 72L81 94L84 108H59Z" />
        <path stroke="#f7d390" strokeWidth="3" d="M26 75L74 106" />
        <circle cx="45" cy="84" r="4" fill="#ffda8e" />
      </g>
    );
  if (index === 3)
    return (
      <g>
        <path fill="#f8fafc" d="M34 72L50 79L66 72L58 94H43Z" />
        <path fill={trim} d="M31 68L50 80L68 68V81L50 89L31 81Z" />
        <circle cx="50" cy="94" r="2" fill="#eccc95" />
        <path fill="white" d="M20 87L32 84L36 89H20Z" />
      </g>
    );
  return (
    <g>
      <path fill="#f6f9ff" d="M35 70L51 78L65 70L54 108H45Z" />
      <path
        fill={trim}
        d="M35 70L24 78L33 82L29 86L48 108ZM64 70L76 78L67 82L72 86L52 108Z"
      />
      {index === 1 ? (
        <g transform="rotate(-12 24 91)">
          <rect x="5" y="75" width="28" height="35" rx="3" fill="#277c7d" />
          <path stroke="#a8e1de" strokeWidth="2" d="M11 75V105M15 82H29" />
        </g>
      ) : (
        <g>
          <path fill="#e3eeff" d="M19 84H34V96H19Z" />
          <path stroke="#32569b" strokeWidth="2" d="M26 81V86M23 90H30" />
        </g>
      )}
    </g>
  );
}

export function Portrait({
  index: i,
  organization,
}: {
  index: number;
  organization: boolean;
}) {
  const { skin, shade, hair, jacket, trim } = (organization ? leaders : crew)[
    i
  ]!;
  const glasses = i === 0 || (organization ? i === 1 : i === 3);
  return (
    <svg aria-hidden="true" viewBox="0 0 100 108" className="crew-art">
      <g transform={i > 1 ? "translate(100 0) scale(-1 1)" : undefined}>
        <g className="crew-head">
          {i === 0 && (
            <g fill={hair}>
              {!organization && <circle cx="35" cy="17" r="14" />}
              <path d="M20 49Q10 13 48 14Q81 14 76 53L69 74H23Z" />
            </g>
          )}
          {i === 2 && (
            <path
              fill={hair}
              d={
                organization
                  ? "M19 66Q13 9 49 10Q83 10 78 66Q52 77 19 66Z"
                  : "M19 82Q24 65 22 39Q23 14 50 14Q78 17 76 44Q74 64 87 88Z"
              }
            />
          )}
          <path fill={skin} d="M39 55H61V82H39Z" />
          <path fill={shade} d="M39 56L62 57Q59 70 39 74Z" />
          <path
            fill={skin}
            d="M29 38Q29 20 51 20Q74 20 73 43L72 51Q70 68 56 68Q39 67 33 54Q23 56 23 47Q23 41 30 44Z"
          />
          <path
            fill="none"
            stroke={shade}
            strokeWidth="2"
            strokeLinecap="round"
            d="M27 47l3 3m29-6 2 6-3 1"
          />
          {organization ? (
            <LeaderHair index={i} hair={hair} />
          ) : (
            <>
              {i === 0 && (
                <path
                  fill={hair}
                  d="M26 44Q14 13 49 14Q72 13 76 39Q65 34 61 25Q52 38 35 40L32 49 29 44Z"
                />
              )}
              {i === 1 && (
                <path
                  fill={hair}
                  d="M27 44Q16 40 20 29Q13 24 24 20Q21 10 35 14Q40 2 49 13Q60 4 65 15Q79 12 78 25Q83 38 68 34L65 28Q54 37 43 31L34 42V52L29 45Z"
                />
              )}
              {i === 2 && (
                <path
                  fill={hair}
                  d="M28 47Q15 18 52 17Q79 18 74 40Q59 38 54 29Q46 39 35 40L32 55Z"
                />
              )}
              {i === 3 && (
                <g fill={hair}>
                  <path d="M26 42Q12 12 42 14Q59 12 68 5L67 12L76 9Q84 30 61 29L41 28Q34 28 35 47Z" />
                  <path d="M34 43Q39 60 51 56Q59 50 66 56L72 51Q72 70 58 71Q36 70 34 43" />
                  <path fill="#55505c" d="M25 28L36 23 31 35Z" />
                </g>
              )}
            </>
          )}
          <path
            fill="none"
            stroke={hair}
            strokeWidth="2.3"
            strokeLinecap="round"
            d="M43 39l7-1m13 0 6 1"
          />
          <g className="crew-eyes" fill={hair}>
            <ellipse cx="48" cy="45" rx="1.8" ry="2.6" />
            <ellipse cx="66" cy="45" rx="1.8" ry="2.6" />
          </g>
          {glasses && (
            <g fill="none" stroke="#262335" strokeWidth="2.2">
              <rect x="39" y="40" width="16" height="11" rx="4" />
              <rect x="60" y="40" width="14" height="11" rx="4" />
              <path d="M55 43h5M39 43l-9-1" />
            </g>
          )}
          <path
            d="M52 56q6 5 11 0"
            stroke={(organization ? i === 1 : i === 3) ? "#fff1dc" : "#522932"}
            strokeWidth="2.1"
            fill="none"
            strokeLinecap="round"
          />
          {(i === 0 || i === 2) && (
            <circle cx="29" cy="54" r="2.6" fill="#ffd568" />
          )}
          {!organization && i === 1 && (
            <g>
              <path
                d="M21 44Q10 12 44 9Q73 5 77 35"
                stroke="#38436b"
                fill="none"
                strokeWidth="5"
              />
              <rect
                x="16"
                y="34"
                width="17"
                height="23"
                rx="7"
                fill="#172c57"
              />
              <rect
                x="16"
                y="36"
                width="12"
                height="19"
                rx="5"
                fill="#91c4f7"
              />
            </g>
          )}
          {!organization && i === 2 && (
            <g>
              <path fill="#29283f" d="M23 16h52v16q-23-10-52 1Z" />
              <path fill="#535578" d="M7 15 49 2 91 15 49 26Z" />
              <path
                stroke={trim}
                fill="none"
                strokeWidth="2.5"
                d="M49 14 15 17V38"
              />
              <path fill={trim} d="M15 33 11 45H19Z" />
            </g>
          )}
        </g>
        <path fill={jacket} d="M5 108Q6 75 38 71L51 78 62 71Q93 74 96 108Z" />
        {organization ? (
          <LeaderOutfit index={i} trim={trim} />
        ) : (
          <>
            {i === 0 && (
              <g>
                <path
                  d="M37 71q10 16 26 0"
                  fill="none"
                  stroke={trim}
                  strokeWidth="6"
                />
                <path fill="#f7d6b3" d="M65 87h14v8H65Z" />
              </g>
            )}
            {i === 1 && (
              <g>
                <path
                  d="M40 71Q16 57 19 78L47 90ZM62 71Q86 59 83 78L57 90Z"
                  fill={trim}
                />
                <path d="M43 87v17m16-17v17" stroke="white" strokeWidth="2.4" />
              </g>
            )}
            {i === 2 && <path fill="#fbf1ce" d="M34 72 53 83 68 72 54 102Z" />}
            {i === 3 && (
              <g>
                <path fill="white" d="M36 71 51 78 63 71 54 108H45Z" />
                <path
                  fill={trim}
                  d="M35 70 26 78 35 82 30 86 48 108ZM64 70 75 78 67 82 72 86 52 108Z"
                />
              </g>
            )}
          </>
        )}
        <g className="crew-wave" fill={skin}>
          <path d="M78 98L75 86Q70 75 73 73Q76 71 79 79L77 68Q77 63 80 65L83 75 83 63Q85 59 87 64L87 75 90 66Q94 64 94 69L92 80Q98 74 99 79L92 92 91 99Z" />
          <path fill={trim} d="M75 94 94 91 97 110H77Z" />
        </g>
      </g>
    </svg>
  );
}

export function FinderFriends({
  organization = false, onChoose,
}: {
  organization?: boolean; onChoose?:(index:number)=>void;
}) {
  const group = useRef<HTMLDivElement>(null);
  function greet(index: number) {
    const nodes = group.current?.querySelectorAll<HTMLButtonElement>("button");
    if (!nodes || matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const hand = nodes[index]!.querySelector(".crew-wave")!;
    if (hand.getAnimations().length) return;
    hand.animate(
      [
        { transform: "translateY(50px)" },
        { transform: "translateY(-6px) rotate(-14deg)" },
        { transform: "translateY(-6px) rotate(11deg)" },
        { transform: "translateY(-6px) rotate(-12deg)" },
        { transform: "translateY(50px)" },
      ],
      { duration: 780, easing: "ease-in-out" },
    );
    const neighbor = nodes[index ^ 1]!.querySelector(".crew-head")!;
    neighbor.animate(
      [{ rotate: "0deg" }, { rotate: "-7deg" }, { rotate: "0deg" }],
      { delay: 100, duration: 620, easing: "ease-in-out" },
    );
  }
  return (
    <div ref={group} className="finder-friends">
      {(organization ? leaders : crew).map(({ name, role }, i) => (
        <button
          type="button"
          key={name}
          aria-label={onChoose ? `Explore ${name}’s sample career path` : `Wave to ${name}, the ${role}`}
          className="finder-friend"
          onClick={() => {
            greet(i);
            if(onChoose){
              onChoose(i);
              document.getElementById("preview")?.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"});
            }
          }}
          onPointerEnter={(e) => {
            if (e.pointerType === "mouse") greet(i);
          }}
        >
          <Portrait index={i} organization={organization} />
        </button>
      ))}
    </div>
  );
}
