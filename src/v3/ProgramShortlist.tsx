import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { services, type Person } from "../discovery";
import { siteBase } from "../SiteLink";
import { ServiceArt } from "./ServiceArt";
import { serviceName } from "./serviceName";
import "./programShortlist.css";

export function ProgramShortlist({ person }: { person: Extract<Person, { planner: number }> }) {
  const [shortlists, setShortlists] = useState<Partial<Record<typeof person.id, string[]>>>({});
  const selected = shortlists[person.id] ?? [];
  const count = selected.length;

  function toggleProgram(href: string, checked: boolean) {
    setShortlists(previous => {
      const current = previous[person.id] ?? [];
      return {
        ...previous,
        [person.id]: checked ? [...current, href] : current.filter(item => item !== href),
      };
    });
  }

  return (
    <section id="program-shortlist" className="wl-section wl-container" aria-labelledby="shortlist-heading" tabIndex={-1}>
      <form className="program-shortlist" action={siteBase() + "/contact-us#enquiry"}>
        <div className="program-shortlist-intro">
          <h2 id="shortlist-heading">What would you like to work on first?</h2>
          <p id="shortlist-instructions">Choose the programs you’d like to discuss with TalentGro.</p>
        </div>
        <input type="hidden" name="audience" value={person.id} />
        <input type="hidden" name="topic" value={person.name + " · Program enquiry"} />
        <div className="program-shortlist-options" role="group" aria-labelledby="shortlist-heading" aria-describedby="shortlist-instructions">
          {services(person).map((service) => (
            <label className="program-shortlist-option" key={service.href}>
              <input
                type="checkbox"
                name="program"
                value={service.href}
                checked={selected.includes(service.href)}
                onChange={event => toggleProgram(service.href, event.currentTarget.checked)}
              />
              <ServiceArt href={service.href} />
              <span>{serviceName(service)}</span>
            </label>
          ))}
        </div>
        <div className="program-shortlist-actions">
          <div className="program-shortlist-summary">
            <p role="status">{count ? `${count} ${count === 1 ? "program" : "programs"} selected` : "No programs selected"}</p>
            <button
              type="button"
              className="program-shortlist-clear wl-text-link"
              aria-disabled={count === 0}
              onClick={() => {
                if (count) setShortlists(previous => ({ ...previous, [person.id]: [] }));
              }}
            >
              Clear selection
            </button>
          </div>
          <button className="wl-btn-blue" disabled={count === 0}>
            Continue to enquiry <ArrowRight size={16} aria-hidden="true" />
          </button>
        </div>
      </form>
    </section>
  );
}
