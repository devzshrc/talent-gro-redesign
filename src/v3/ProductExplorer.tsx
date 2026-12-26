import { LandingHeading } from "./LandingHeading";
import { useState } from "react";
import { serviceName } from "./serviceName";
import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from "@ui-sdk/react/tabs";
import { ArrowDown, ArrowRight } from "lucide-react";
import { aboutService, audiences, remember, services, type Person } from "../discovery";
import { SiteLink as Link } from "../SiteLink";
import { conciseCopyFor } from "./scannableCopy";
import { ServiceArt } from "./ServiceArt";
import { OrganizationProgramPreview } from "./OrganizationProgramPreview";
import { SchoolProgramEvidence } from "./SchoolProgramEvidence";
import "./explorerEvidence.css";
import "./discoveryPolish.css";

const goalsByAudience = {
  school: [
    { label: "Choose subjects", paths: ["/assessments", "/career-counselling"] },
    { label: "Compare colleges", paths: ["/study-abroad", "/university-finder"] },
    { label: "Explore startups", paths: ["/school-courses"] },
  ],
  college: [
    { label: "Find an internship", paths: ["/internship", "/resume-builder"] },
    { label: "Build a skill", paths: ["/college-courses", "/courses/startup-launchpad"] },
    { label: "Explore career paths", paths: ["/assessments", "/career-counselling", "/university-finder", "/study-abroad"] },
  ],
  professional: [
    { label: "Build a skill", paths: ["/professional-courses", "/courses/startup-launchpad"] },
    { label: "Plan a career change", paths: ["/assessments", "/career-counselling?for=professionals", "/resume-builder"] },
  ],
};

export function ProductExplorer({
  person, onSelectAudience, onQuickFinish,
}: {
  person: Person;
  onSelectAudience: (next: Person) => void;
  onQuickFinish: (p: Person, s: ReturnType<typeof services>[number]) => void;
}) {
  const org = "planner" in person;
  const groups = audiences(org);
  const [selectedGoals, setSelectedGoals] = useState<Partial<Record<Person["id"], string>>>({});
  const goals = org ? [] : goalsByAudience[person.id];
  const selection = goals.find(goal => goal.label === selectedGoals[person.id]);
  const relevantServices = services(person).filter(service => !selection || selection.paths.includes(service.href));
  return (
    <section className={`wl-section wl-container program-explorer${org ? " org-programs" : ""}`} id="our-solutions" tabIndex={-1}>
      <LandingHeading
        title={org ? "Explore programs" : "Explore services"}
        description={org ? "Choose your organization type to compare options." : undefined}
      >
        {org && (
          <a className="wl-text-link" href="#program-shortlist">
            Shortlist programs <ArrowDown size={15} aria-hidden="true" />
          </a>
        )}
      </LandingHeading>
      <Tabs value={person.id} activation="manual" onValueChange={(id) => {
        const group = groups.find(p => p.id === id);
        if (group && group.id !== person.id) onSelectAudience(group);
      }}>
        <TabsList className="explore-tabs" aria-label={org ? "Organization type" : "Career stage"}>
          <TabsIndicator className="explore-marker" />
          {groups.map(group => (
            <TabsTab key={group.id} value={group.id}>{group.nav}</TabsTab>
          ))}
        </TabsList>
        {groups.map(group => (
          <TabsPanel key={group.id} value={group.id}>
            {person.id === group.id && <>
              {!org && (
                <div className="explore-goals">
                  <h3 id="explore-goals-title">What’s your goal?</h3>
                  <div className="explore-goal-options" role="group" aria-labelledby="explore-goals-title">
                    {["All services", ...goals.map(goal => goal.label)].map(label => (
                      <button
                        type="button"
                        key={label}
                        aria-controls="explore-service-results"
                        aria-pressed={label === (selection?.label ?? "All services")}
                        onClick={() => setSelectedGoals(current => ({ ...current, [person.id]: label }))}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                  <span className="sr-only" role="status">
                    {relevantServices.length} {relevantServices.length === 1 ? "service" : "services"} for {selection?.label ?? group.nav}
                  </span>
                </div>
              )}
              <div className="wl-service-cards" id="explore-service-results">
                {relevantServices.map(s => (
                  <article className="wl-service-card" key={s.href}>
                    {org ? <OrganizationProgramPreview href={s.href} /> : (
                      <div className="program-card-preview">
                        <ServiceArt href={s.href} />
                      </div>
                    )}
                    <div className="wl-service-card-body">
                      <h3>
                        <Link href={aboutService(person, s.href)} onClick={() => remember(person)}>
                          <span>{serviceName(s)}</span> <ArrowRight size={17} aria-hidden="true" />
                        </Link>
                      </h3>
                      <p className="wl-service-desc">{conciseCopyFor(s.href, person, s.details).oneLiner}</p>
                      <button className="wl-card-primary" type="button"
                        aria-label={`Ask a question about ${serviceName(s)}`} onClick={() => onQuickFinish(person, s)}>
                        Ask a question
                      </button>
                    </div>
                  </article>
                ))}
              </div>
              {person.id === "schools" && <SchoolProgramEvidence />}
            </>}
          </TabsPanel>
        ))}
      </Tabs>
    </section>
  );
}
