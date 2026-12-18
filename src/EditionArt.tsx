import { diagrams } from "./v2/ServiceDiagrams";
import { Blueprint, type Subject } from "./v2/Blueprint";
import type { Person } from "./discovery";

const topics: [RegExp, Subject][] = [
  [/startup|founder|entrepreneur/, "startup"],
  [/study-abroad|international/, "globe"],
  [/university-finder/, "campus"],
  [/jobs|hiring/, "search"],
  [/portfolio|gallery/, "portfolio"],
  [/internship|corporate|workforce/, "work"],
  [/resume|progress-card|news|privacy|terms/, "file"],
  [/counselling|contact|feedback|reviews/, "chat"],
  [/leadership|marketing|growth|upskilling/, "growth"],
  [/development|training|teacher|skilling/, "teach"],
  [/universities/, "lab"],
  [/colleges|schools|government/, "campus"],
  [/assessment|finder|audit|tools/, "discover"],
  [/automation|coding|vocational/, "lab"],
  [/collaboration|alumni|mentor|about|organizations/, "team"],
];
export const audienceSubjects: Record<Person["id"], Subject> = {
  school: "study",
  college: "campus",
  professional: "work",
  schools: "teach",
  campus: "team",
  employer: "growth",
  government: "file",
};
export function EditionMark({
  subject,
  mini = false,
}: {
  subject: Subject;
  mini?: boolean;
}) {
  return <Blueprint subject={subject} mini={mini} />;
}
export function AudienceArt({ person }: { person: Person }) {
  return <EditionMark subject={audienceSubjects[person.id]} mini />;
}
export function ProgramArt({
  href,
  mini = false,
}: {
  href: string;
  mini?: boolean;
}) {
  const path = href.split("?")[0]!;
  const Diagram = Object.hasOwn(diagrams, path)
    ? diagrams[path as keyof typeof diagrams]
    : undefined;
  const subject = topics.find(([re]) => re.test(path))?.[1] ?? "study";
  return (
    <span className="programArt" aria-hidden="true">
      {Diagram ? (
        <svg
          className="serviceIllustration"
          data-service={path}
          viewBox={mini ? "23 -17 194 194" : "0 0 240 160"}
          stroke="var(--scene-ink)"
          strokeWidth={mini ? 5 : 2.4}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <Diagram />
        </svg>
      ) : (
        <EditionMark subject={subject} mini={mini} />
      )}
    </span>
  );
}
