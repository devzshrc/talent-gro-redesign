
import { ArrowUpRight } from "lucide-react";
import { audiences, homeFor, type Person } from "../discovery";
import { SiteLink } from "../SiteLink";
import student from "./student.jpg";
import college from "./college.jpg";
import professional from "./professional.jpg";
import school from "./school.jpg";
import campus from "./campus.jpg";
import team from "./team.jpg";
import training from "./training.jpg";
import "./journey.css";

export function Journey({
  person,
  select,
}: {
  person: Person;
  select: (person: Person) => void;
}) {
  const org = "planner" in person;
  const images = org ? [school, campus, team, training] : [student, college, professional];
  const captions = org
    ? ["Teacher training and assessments", "Internships and placement support", "Leadership and team training", "Public sector skills training"]
    : ["Find subjects and careers that fit you", "Try an internship and build new skills", "Plan your next career move"];
  return (
    <>
      <div
        role="group"
        id="service-finder"
        className="portrait-strip"
        data-org={org}
        aria-label={
          org ? "Programs by organization" : "Services by learner stage"
        }
      >
        <div className="portrait-grid">
          {audiences(org).map((group, index) => (
            <SiteLink
              key={group.id}
              className="portrait-link"
              aria-current={group.id === person.id ? "true" : undefined}
              href={homeFor(group) + "#our-solutions"}
              onClick={(event) => {
                if (
                  event.button ||
                  event.metaKey ||
                  event.ctrlKey ||
                  event.shiftKey ||
                  event.altKey
                )
                  return;
                event.preventDefault();
                if (person.id !== group.id) select(group);
                requestAnimationFrame(() => {
                  const section = document.getElementById("our-solutions");
                  section?.focus({ preventScroll: true });
                  section?.scrollIntoView({ block: "start" });
                });
              }}
            >
              <div className="portrait"><img src={images[index]} alt="" /></div>
              <span>
                {group.nav}
                <ArrowUpRight size={17} aria-hidden="true" />
              </span>
              <small>{captions[index]}</small>
            </SiteLink>
          ))}
        </div>
      </div>
    </>
  );
}
