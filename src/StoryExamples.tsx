import { useState } from "react";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import {
  aboutService,
  accessLabel,
  people,
  remember,
  services,
  type Person,
} from "./discovery";
import { serviceBrief } from "./serviceBrief";
import { SiteLink } from "./SiteLink";
import { walks } from "./walks";

// Look up the live catalogue entry so the guide, service page and enquiry agree.
export const comparisons: Record<
  Person["id"],
  [string, ...[string, string][]]
> = {
  school: [
    "Where do you want to study?",
    ["In India", "/university-finder"],
    ["Abroad", "/study-abroad"],
    ["Still deciding", "/career-counselling"],
  ],
  college: [
    "What comes after your internship?",
    ["Work", "/resume-builder"],
    ["Start a business", "/courses/startup-launchpad"],
    ["Study abroad", "/study-abroad"],
    ["Study in India", "/university-finder"],
  ],
  professional: [
    "What would you like to work on?",
    ["Skills", "/professional-courses"],
    ["Résumé", "/resume-builder"],
    ["Career change", "/career-counselling?for=professionals"],
  ],
  schools: [
    "What does your school need?",
    ["Teacher training", "/faculty-development"],
    ["Progress cards", "/holistic-progress-card"],
    ["Career guidance", "/group-counselling"],
  ],
  campus: [
    "Which program fits your campus?",
    ["Vocational training", "/universities"],
    ["Internships", "/internship"],
    ["Faculty workshops", "/faculty-development"],
  ],
  employer: [
    "Which team needs support?",
    ["Managers", "/leadership-training"],
    ["Staff", "/staff-upskilling"],
  ],
  government: [
    "Who needs training?",
    ["Teachers", "/government-teachers"],
    ["Students", "/government-skilling"],
  ],
};

export function GuideSource({ profile }: { profile: Person["id"] }) {
  const guide = walks[profile];
  return (
    <a className="guideSource" href={guide.source}>
      View{" "}
      {profile === "government"
        ? "institution collaborations"
        : profile === "professional"
          ? "the course catalogue"
          : guide.title.toLowerCase()}{" "}
      on TalentGro <ArrowUpRight size={15} aria-hidden="true" />
    </a>
  );
}

export function ServiceComparison({
  person,
  compact = false,
}: {
  person: Person;
  compact?: boolean;
}) {
  const [title, ...options] = comparisons[person.id];
  const [choice, choose] = useState(0);
  const service = services(person).find((s) => s.href === options[choice]![1])!;
  const [summary, question] = serviceBrief(person, service);
  const panel = (
    <>
      <div className="localFilters" role="group" aria-label={title}>
        {options.map(([name], i) => (
          <button
            key={name}
            type="button"
            aria-pressed={choice === i}
            onClick={() => choose(i)}
          >
            {name}
          </button>
        ))}
      </div>
      <dl aria-live="polite" aria-atomic="true">
        <div>
          <dt>{service.name}</dt>
          <dd>{summary}</dd>
        </div>
        <div>
          <dt>What to ask</dt>
          <dd>{question}</dd>
        </div>
      </dl>
      <SiteLink
        href={aboutService(person, service.href)}
        onClick={() => remember(person)}
      >
        {service.action} <ArrowRight size={16} aria-hidden="true" />
      </SiteLink>
      <small>{accessLabel(person, service)}</small>
    </>
  );
  return compact ? (
    <details className="storyExample storyCopy serviceCompare">
      <summary>
        {title}
        <Plus aria-hidden="true" />
      </summary>
      {panel}
    </details>
  ) : (
    <div className="storyExample serviceCompare">
      <h3>{title}</h3>
      {panel}
    </div>
  );
}

export function StoryExamples({ profile }: { profile: Person["id"] }) {
  return (
    <ServiceComparison compact person={people.find((p) => p.id === profile)!} />
  );
}
