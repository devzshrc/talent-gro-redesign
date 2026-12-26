import { LandingHeading } from "./LandingHeading";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { audiences, services, type Person } from "../discovery";
import { siteBase } from "../SiteLink";
import { serviceName } from "./serviceName";
import "./programShortlist.css";

export function useShortlist(person: Person) {
  const key = "tg:shortlists:" + siteBase();
  const [shortlists, setShortlists] = useState<Partial<Record<Person["id"], string[]>>>(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(key) ?? "{}");
      return Object.fromEntries(audiences(true).map(group => {
        const values = saved?.[group.id];
        const valid = services(group).map(service => service.href);
        return [group.id, Array.isArray(values) ? valid.filter(href => values.includes(href)) : []];
      }));
    } catch { return {}; }
  });
  useEffect(() => {
    try { sessionStorage.setItem(key, JSON.stringify(shortlists)); }
    catch { /* Keep in-memory selection when storage is disabled. */ }
  }, [key, shortlists]);
  const selected = shortlists[person.id] ?? [];

  function toggleProgram(href: string, checked: boolean) {
    setShortlists(previous => {
      const current = previous[person.id] ?? [];
      return {
        ...previous,
        [person.id]: checked ? [...current, href] : current.filter(item => item !== href),
      };
    });
  }

  function clear() {
    setShortlists(previous => ({ ...previous, [person.id]: [] }));
  }

  return { selected, toggleProgram, clear };
}

export type Shortlist = ReturnType<typeof useShortlist>;

export function ProgramShortlist({ person, shortlist }: { person: Person; shortlist: Shortlist }) {
  const { selected, toggleProgram, clear } = shortlist;
  const programs = services(person);
  const count = selected.length;
  const preview = useRef<HTMLDivElement>(null);

  // Track the actual wrapped rows so removing the last item and changing
  // orientation are as smooth as adding the first program.
  useLayoutEffect(() => {
    const outer = preview.current;
    const content = outer?.firstElementChild;
    if (!outer || !content) return;
    const resize = () => { outer.style.height = content.getBoundingClientRect().height + "px"; };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(content);
    return () => observer.disconnect();
  }, []);
  return (
    <section id="program-shortlist" className="wl-section wl-container" aria-labelledby="shortlist-heading" tabIndex={-1}>
      <LandingHeading
        id="shortlist-heading"
        title="Your program shortlist"
        description="Choose the programs you’d like to discuss with TalentGro. You can review your choices on the enquiry form before sending."
      />
      <form className="program-shortlist" action={siteBase() + "/contact-us#enquiry"}>
        <input type="hidden" name="audience" value={person.id} />
        <input type="hidden" name="topic" value={person.name + " · Program enquiry"} />
        <div className="program-shortlist-options" role="group" aria-labelledby="shortlist-heading" aria-describedby="shortlist-heading-description">
          {programs.map((service) => (
            <label className="program-shortlist-option" key={service.href}>
              <input
                type="checkbox"
                name="program"
                value={service.href}
                checked={selected.includes(service.href)}
                onChange={event => toggleProgram(service.href, event.currentTarget.checked)}
              />
              <svg className="program-shortlist-check" viewBox="0 0 20 20" aria-hidden="true">
                <path d="m5 10 3.5 3.5L15 7" pathLength="1" />
              </svg>
              <span>{serviceName(service)}</span>
            </label>
          ))}
        </div>
        <div className="shortlist-tray" data-ready={count > 0}>
          <div ref={preview} className="shortlist-preview" aria-hidden={!count}>
            <div>
              {programs.filter(item => selected.includes(item.href)).map(item => (
                <span key={item.href}>{serviceName(item)}</span>
              ))}
            </div>
          </div>
          <div className="program-shortlist-actions">
            <div className="program-shortlist-summary">
              <p role="status" aria-atomic="true">
                {count === 0 ? "Select at least one program to continue." : (
                  <><strong>{count}</strong> {count === 1 ? "program" : "programs"} selected</>
                )}
              </p>
              {count > 0 && (
                <button
                  type="button"
                  className="program-shortlist-clear wl-text-link"
                  onClick={event => {
                    const first = event.currentTarget.form?.querySelector<HTMLInputElement>('input[name="program"]');
                    clear();
                    first?.focus({ preventScroll: event.detail > 0 });
                  }}
                >
                  Clear all
                </button>
              )}
            </div>
            <button type="submit" className="wl-btn-blue" disabled={count === 0}>
              Continue to enquiry <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      </form>
    </section>
  );
}
