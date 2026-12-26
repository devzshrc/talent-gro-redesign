import type { Shortlist } from "./ProgramShortlist";
import { accessLabel } from "./availability";
import { LandingHeading } from "./LandingHeading";
import { useState } from "react";
import { serviceName } from "./serviceName";
import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from "@ui-sdk/react/tabs";
import { ArrowDown, ArrowRight, Bookmark, MessageCircle, X } from "lucide-react";
import { aboutService, audiences, remember, services, type Person } from "../discovery";
import { SiteLink as Link } from "../SiteLink";
import { conciseCopyFor } from "./scannableCopy";
import { ServiceScene } from "./ServiceScenes";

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
  person, onSelectAudience, onQuickFinish, shortlist,
}: {
  person: Person;
  shortlist?: Shortlist;
  onSelectAudience: (next: Person) => void;
  onQuickFinish: (p: Person, s: ReturnType<typeof services>[number]) => void;
}) {
  const org = "planner" in person;
  const groups = audiences(org);
  const [selectedGoals, setSelectedGoals] = useState<Partial<Record<Person["id"], string>>>({});
  const [preview, setPreview] = useState<string>();
  const goals = org ? [] : goalsByAudience[person.id];
  const selection = goals.find(goal => goal.label === selectedGoals[person.id]);
  const previewPaths = !selection && goals.find(goal => goal.label === preview)?.paths;
  const catalogue = services(person);
  const relevantServices = selection
    ? catalogue.filter(service => selection.paths.includes(service.href))
    : catalogue;
  const resultCount = selection
    ? `${relevantServices.length} of ${catalogue.length} services`
    : `${catalogue.length} services`;

  function selectGoal(label: string) {
    setPreview(undefined);
    setSelectedGoals(current => ({
      ...current,
      [person.id]: label === "All services" || current[person.id] === label ? undefined : label,
    }));
  }

  return (
    <section className={`wl-section wl-container program-explorer${org ? " org-programs" : ""}`} id="our-solutions" tabIndex={-1}>
      {org && <LandingHeading
        title="Explore programs"
        description={person.id === "employer" ? "These programs are planned. Shortlist topics to discuss with TalentGro." : "Save programs to build your shortlist."}
      >
          <a className="wl-text-link" href="#program-shortlist">
            {shortlist?.selected.length ? `Review shortlist (${shortlist.selected.length})` : "Build your shortlist"} <ArrowDown size={15} aria-hidden="true" />
          </a>
      </LandingHeading>}
      <Tabs value={person.id} activation="manual" onValueChange={(id) => {
        setPreview(undefined);
        const group = groups.find(p => p.id === id);
        if (group && group.id !== person.id) onSelectAudience(group);
      }}>
        <div className={org ? "program-tabs-wrap" : "service-atlas-heading"}>
          {!org && <h2>Explore <em>services</em></h2>}
          <TabsList className="explore-tabs" aria-label={org ? "Organization type" : "Career stage"}>
            <TabsIndicator className="explore-marker" />
            {groups.map(group => (
              <TabsTab key={group.id} value={group.id} aria-label={group.nav}>
                {group.id === "school" || group.id === "college" ? (
                  <>{group.id === "school" ? "School" : "College"}<span className="stage-suffix"> students</span></>
                ) : group.nav}
              </TabsTab>
            ))}
          </TabsList>
        </div>
        {groups.map(group => (
          <TabsPanel key={group.id} value={group.id}>
            {person.id === group.id && <>
              {!org && (
                <div className="explore-goals">
                  <div className="goal-heading">
                    <h3 id="explore-goals-title">What’s your goal?</h3>
                    <span role="status" aria-atomic="true">
                      {resultCount}
                      <span className="sr-only"> shown for {selection?.label ?? group.nav}</span>
                    </span>
                  </div>
                  <div className="explore-goal-options" role="group" aria-labelledby="explore-goals-title">
                    {["All services", ...goals.map(goal => goal.label)].map(label => (
                      <button
                        type="button"
                        key={label}
                        aria-controls="explore-service-results"
                        aria-pressed={label === (selection?.label ?? "All services")}
                        onPointerEnter={event => {
                          if (event.pointerType === "mouse") setPreview(label);
                        }}
                        onPointerLeave={() => setPreview(undefined)}
                        onFocus={event => {
                          if (event.currentTarget.matches(":focus-visible")) setPreview(label);
                        }}
                        onBlur={() => setPreview(undefined)}
                        onClick={() => selectGoal(label)}
                      >
                        {label}
                        {label !== "All services" && <X size={14} aria-hidden="true" />}
                      </button>
                    ))}
                  </div>
                </div>
              )}
              <div className="wl-service-cards" id="explore-service-results">
                {relevantServices.map(s => (
                  <article className="wl-service-card" key={s.href}
                    data-preview={previewPaths && previewPaths.includes(s.href) || undefined}>
                    <ServiceScene org={org} href={s.href} />
                    <div className="wl-service-card-body">
                      <h3>
                        <Link href={aboutService(person, s.href)} onClick={() => remember(person)}>
                          <span>{serviceName(s)}</span> <ArrowRight size={17} aria-hidden="true" />
                        </Link>
                      </h3>
                      <p className="wl-service-desc">
                        {person.id !== "employer" && ["Planned", "In development"].includes(accessLabel(person, s)) &&
                          <strong>{accessLabel(person, s)}. </strong>}
                        {conciseCopyFor(s.href, person, s.details).oneLiner}
                      </p>
                      <div className="service-actions">
                        <button className="wl-card-primary" type="button"
                          aria-haspopup="dialog"
                          aria-label={`Ask a question about ${serviceName(s)}`} onClick={() => onQuickFinish(person, s)}>
                          <MessageCircle size={16} aria-hidden="true" />
                          <span>Ask a question</span>
                        </button>
                        {shortlist && (
                          <button className="save-program" type="button" aria-label={`Save ${serviceName(s)}`}
                            title={shortlist.selected.includes(s.href) ? "Remove from shortlist" : "Save to shortlist"}
                            aria-pressed={shortlist.selected.includes(s.href)}
                            onClick={() => shortlist.toggleProgram(s.href, !shortlist.selected.includes(s.href))}>
                            <Bookmark size={16} aria-hidden="true" />
                            {shortlist.selected.includes(s.href) ? "Saved" : "Save"}
                          </button>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
              {shortlist && shortlist.selected.length > 0 && (
                <a className="wl-text-link review-saved" href="#program-shortlist">
                  Review shortlist ({shortlist.selected.length}) <ArrowDown size={15} aria-hidden="true" />
                </a>
              )}
              {person.id === "schools" && <SchoolProgramEvidence />}
            </>}
          </TabsPanel>
        ))}
      </Tabs>
    </section>
  );
}
