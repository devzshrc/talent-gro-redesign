import { ArrowUpRight, ClipboardList } from "lucide-react";
import type { Person } from "../discovery";
import { walks, type Visual } from "../walks";
import "./programExamples.css";

const featuredSteps: Record<Person["id"], readonly number[]> = {
  school: [0, 1, 2, 3],
  college: [0, 1, 3, 4],
  professional: [0, 1, 2, 3],
  schools: [0, 1, 2, 3],
  campus: [0, 1, 2, 3],
  employer: [0, 1, 2, 3],
  government: [0, 2, 3, 4],
};

function previewRows(visual: Visual): [string, string][] {
  if (visual[0] === "rows") {
    const [, , ...rows] = visual;
    return rows;
  }
  if (visual[0] === "flow") {
    const [, , ...steps] = visual;
    return steps.map((step, index) => [`Step ${index + 1}`, step]);
  }
  return [[visual[2], visual[3]]];
}

function ExamplePreview({ visual }: { visual: Visual }) {
  return (
    <div className="program-example-preview">
      <div className="program-example-label">
        <ClipboardList size={16} aria-hidden="true" />
        <span>{visual[1]}</span>
      </div>
      <dl className="program-example-rows">
        {previewRows(visual).map(([label, content]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{content}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function ProgramExamples({ person }: { person: Person }) {
  const guide = walks[person.id];
  const organization = "planner" in person;

  return (
    <section className="wl-section wl-container program-examples" aria-labelledby="program-examples-heading">
      <div className="program-examples-heading">
        <h2 id="program-examples-heading">{guide.heading}</h2>
        <p>{guide.description}</p>
      </div>
      <div className="program-examples-grid">
        {featuredSteps[person.id].map((index) => {
          const step = guide.steps[index]!;
          return (
            <article className="program-example-card" key={step.title}>
              <div className="program-example-copy">
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
              <ExamplePreview visual={step.visual} />
            </article>
          );
        })}
      </div>
      {!organization && (
        <div className="program-examples-action">
          <a className="wl-text-link" href={guide.source}>
            {guide.title} on TalentGro <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      )}
    </section>
  );
}
