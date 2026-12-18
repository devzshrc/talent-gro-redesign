import { useGuideSelection } from "../useGuideSelection";
import {
  ArrowRight,
  ArrowUpRight,
  Plus,
  Compass,
  ListChecks,
  BookOpen,
  MessagesSquare,
  GraduationCap,
  Lightbulb,
} from "lucide-react";
import { services, accessLabel, aboutService, type Person } from "../discovery";
import { SiteLink as Link } from "../SiteLink";
import { walks, type Visual } from "../walks";
import { Studio } from "./Studio";
export function art(path: string) {
  if (/abroad|university|college-finder/.test(path)) return 0;
  if (/resume|counselling|card/.test(path)) return 1;
  if (/startup|founder/.test(path)) return 6;
  if (/course|training|skilling/.test(path)) return 2;
  if (/school|universities|college|alumni/.test(path)) return 3;
  if (/career|assessment|strength|personality/.test(path)) return 4;
  if (/internship|corporate|leadership/.test(path)) return 5;
  return 6;
}

const steps = [
  Compass,
  ListChecks,
  BookOpen,
  MessagesSquare,
  GraduationCap,
  Lightbulb,
];
function Worksheet({ visual }: { visual: Visual }) {
  return (
    <div className="tg-paper">
      <strong>{visual[1]}</strong>
      {visual[0] === "rows" ? (
        visual.slice(2).map(
          (row) =>
            Array.isArray(row) && (
              <div key={row[0]}>
                <b>{row[0]}</b>
                <span>{row[1]}</span>
              </div>
            ),
        )
      ) : visual[0] === "finding" ? (
        <div>
          <b>{visual[2]}</b>
          <span>{visual[3]}</span>
        </div>
      ) : (
        visual.slice(2).map((label, i) => (
          <div key={label}>
            <b>0{i + 1}</b>
            {label}
          </div>
        ))
      )}
    </div>
  );
}

export function Guide({
  person,
  walkOnly = false,
}: {
  person: Person;
  walkOnly?: boolean;
}) {
  const list = services(person);
  const [open, set] = useGuideSelection("program-" + person.id, list.length, true);
  const guide = walks[person.id];
  const [step, select] = useGuideSelection("step-" + person.id, guide.steps.length);
  const active = guide.steps[step]!;
  return (
    <>
      {!walkOnly && (
        <div className="tg-grid">
          <Studio
            path={list[Math.max(open, 0)]!.href}
            kind={art(list[Math.max(open, 0)]!.href)}
          />
          <div>
            {list.map((s, i) => (
              <div className="tg-item" key={s.href}>
                <button
                  aria-expanded={open === i}
                  aria-controls={"program-info-" + i}
                  onClick={() => set(open === i ? -1 : i)}
                >
                  {s.name}
                  <Plus aria-hidden="true" />
                </button>
                <div id={"program-info-" + i} className="tg-fold" inert={open !== i}>
                  <div>
                    <div>
                      <small>{accessLabel(person, s)}</small>
                      <p>{s.details}</p>
                      <Link href={aboutService(person, s.href)}>
                        View details <ArrowRight size={17} />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
      <div id="walkthrough" className="tg-walk">
        <span className="tg-kicker">{guide.title}</span>
        <h2>{guide.heading}</h2>
        <div className="tg-steps" role="group" aria-label={guide.heading}>
          {guide.steps.map((s, i) => {
            const Icon = steps[i % steps.length]!;
            return (
              <button
                key={s.title}
                aria-pressed={i === step}
                aria-controls="guide-example"
                onClick={() => select(i)}
              >
                {walkOnly ? (
                  <Icon size={28} strokeWidth={1.25} aria-hidden />
                ) : (
                  <span>0{i + 1}</span>
                )}{" "}
                {s.title}
              </button>
            );
          })}
        </div>
        <div className="tg-sheet" id="guide-example">
          <Worksheet visual={active.visual} />
          <div aria-live="polite" aria-atomic="true">
            <h3>{active.title}</h3>
            <p>{active.body}</p>
            <a href={guide.source}>
              Explore on TalentGro <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
