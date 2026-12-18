import { pressFeedback } from "./lib/pressFeedback";
import { useState, useEffect } from "react";
import { ArrowRight, ArrowDown } from "lucide-react";
import { audiences, featuredServices, homeFor, type Person } from "./discovery";
import { SiteLink, siteBase } from "./SiteLink";
import { AudienceArt } from "./EditionArt";
import "./serviceGuide.css";

const hints = {
  school: "Class 6+ and parents",
  college: "Internships & skills",
  professional: "Skills & career changes",
  schools: "Teacher workshops",
  campus: "Training & internships",
  employer: "Team training",
  government: "Public education",
};
export function AudienceGuide({
  business,
  selected,
  choose,
}: {
  business: boolean;
  selected: Person;
  choose: (person: Person) => void;
}) {
  return (
    <div
      role="navigation"
      className="audienceGuide"
      aria-label="Find services by audience"
    >
      <div className="guideChoices" data-org={business}>
        {audiences(business).map((p) => (
          <SiteLink
            {...pressFeedback}
            key={p.id}
            aria-current={selected.id === p.id ? "true" : undefined}
            href={homeFor(p) + "#our-solutions"}
            onClick={(event) => {
              if (
                event.metaKey ||
                event.ctrlKey ||
                event.shiftKey ||
                event.altKey ||
                event.button !== 0
              )
                return;
              event.preventDefault();
              choose(p);
            }}
          >
            <AudienceArt person={p} />
            <span>
              {p.nav}
              <small>{hints[p.id]}</small>
            </span>
            <ArrowRight size={16} />
          </SiteLink>
        ))}
      </div>
    </div>
  );
}

const themes: Record<string, string> = {
  "/assessments": "Career guidance",
  "/career-counselling": "Career guidance",
  "/study-abroad": "Higher studies",
  "/university-finder": "Higher studies",
  "/portfolio": "Portfolio",
  "/internship": "Internships",
  "/jobs": "Jobs",
  "/resume-builder": "Jobs",
  "/courses/startup-launchpad": "Start a business",
  "/faculty-development": "Faculty",
  "/group-counselling": "Guidance",
  "/holistic-progress-card": "Progress reports",
  "/schools": "School plans",
  "/group-assessments": "Assessments",
  "/school-internships": "Internships",
  "/colleges": "Campus tools",
  "/alumni-network": "Campus tools",
  "/staff-assessments": "Assessments",
  "/corporates": "Training",
  "/contract-workforce": "Staffing",
  "/government-assessments": "Assessments",
};
function topic(person: Person, href: string) {
  const path = href.split("?")[0]!;
  const group = themes[path] ?? ("planner" in person ? "Training" : "Courses");
  if (
    person.id === "schools" &&
    ["Progress reports", "School plans", "Assessments"].includes(group)
  )
    return "Student progress";
  if (
    person.id === "schools" &&
    ["Guidance", "Internships", "Training"].includes(group)
  )
    return "Student programs";
  if (person.id === "campus" && ["Guidance", "Assessments"].includes(group))
    return "Student support";
  if (
    ["Jobs", "Internships", "Portfolio"].includes(group) &&
    !("planner" in person)
  )
    return "Work experience & résumés";
  return group;
}
export function useServiceGuide(person: Person) {
  const all = featuredServices(person);
  const options = ["All", ...new Set(all.map((s) => topic(person, s.href)))];
  function readGoal() {
    const params = new URLSearchParams(location.search);
    return params.get("audience") === person.id ? params.get("goal") : null;
  }
  const [selection, select] = useState(readGoal);
  useEffect(() => {
    const restore = () => select(readGoal());
    restore();
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, [person.id, location.search]);
  const goal = selection && options.includes(selection) ? selection : "All";
  function choose(label: string) {
    const url = new URL(location.href);
    url.searchParams.set("audience", person.id);
    if (label === "All") url.searchParams.delete("goal");
    else url.searchParams.set("goal", label);
    url.hash = "our-solutions";
    history.replaceState(history.state, "", url);
    select(label);
  }
  const items = all.filter(
    (s) => goal === "All" || topic(person, s.href) === goal,
  );
  const filters = (
    <div className="guideFilters">
      <select
        className="goalSelect"
        aria-label="Filter by goal"
        value={goal}
        onChange={(e) => choose(e.target.value)}
      >
        {options.map((label) => (
          <option key={label} value={label}>
            {label === "All" ? "All options (" + all.length + ")" : label}
          </option>
        ))}
      </select>
      <div role="group" aria-label="Filter by goal">
        {options.map((label) => (
          <button
            key={label}
            aria-pressed={goal === label}
            onClick={() => choose(label)}
          >
            {label}
            {label === "All" ? " · " + all.length : ""}
          </button>
        ))}
      </div>
      {goal !== "All" && (
        <button className="resetGoal" onClick={() => choose("All")}>Show all {all.length}</button>
      )}
      <span className="guideCount" role="status">
        {items.length} {items.length === 1 ? "result" : "results"}
      </span>
      {siteBase() && (
        <a href="#walkthrough">
          {person.exampleLink} <ArrowDown size={14} />
        </a>
      )}
    </div>
  );
  const headline = goal === "All" ? person.heading : goal;
  const summary =
    goal === "All"
      ? summaries[person.id]
      : items.length === 1
        ? items[0]!.details
        : `${items.length} options for ${person.nav.toLowerCase()}`;
  return { items, filters, goal, headline, summary };
}
export const summaries = {
  school:
    "Explore career choices and Future Founders from Class 6.",
  college:
    "Work on a live project with a mentor. Check which internships your college accepts.",
  professional:
    "Compare AI, marketing and communication courses. Ask which sessions fit your work schedule.",
  schools:
    "Compare school plans for progress cards, assessments and teacher workshops.",
  campus: "Arrange training, internships or faculty workshops for your campus.",
  employer:
    "Explore leadership coaching, AI readiness and digital skills.",
  government:
    "Ask TalentGro about training for your public institution.",
};
