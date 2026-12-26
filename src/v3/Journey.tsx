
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
    ? ["Teacher workshops and student assessments", "Internships and placement support", "Leadership and team training", "Training for teachers and students"]
    : ["Choose subjects and explore careers", "Find internships and build job skills", "Compare courses and plan a career change"];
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
                // Keep keyboard focus and the visible section together, even
                // when the browser is still scrolling to the focused card.
                const behavior = event.detail === 0 ? "instant" : "auto";
                if (person.id !== group.id) select(group);
                requestAnimationFrame(() => {
                  const section = document.getElementById("our-solutions");
                  section?.focus({ preventScroll: true });
                  section?.scrollIntoView({ block: "start", behavior });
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
