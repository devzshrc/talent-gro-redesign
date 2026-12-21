import { useRef } from "react";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import { audiences, homeFor, type Person } from "../discovery";
import { SiteLink } from "../SiteLink";
import { Garden, Room, Skyline } from "./Office";
import "./journey.css";

export function Journey({
  person,
  select,
}: {
  person: Person;
  select: (person: Person) => void;
}) {
  const org = "planner" in person;
  const floor = useRef<HTMLDivElement>(null);
  function move(direction: number) {
    const el = floor.current;
    if (!el) return;
    const count = el.children.length;
    const current = Math.round(el.scrollLeft / el.clientWidth);
    el.scrollTo({
      left: ((current + direction + count) % count) * el.clientWidth,
    });
  }
  return (
    <>
      <div
        role="group"
        id="service-finder"
        className="wl-journey"
        data-org={org}
        aria-label={
          org ? "Programs by organization" : "Services by learner stage"
        }
      >
        <Skyline org={org} />
        <div className="office-sign" aria-hidden="true">
          <svg width="25" height="20" viewBox="0 0 25 20" fill="currentColor">
            <path d="M2 1H25L23 6H14L9 19H3L8 6H0ZM16 8H22L18 19H12Z" />
          </svg>
          TalentGro
        </div>
        <Garden />
        <div className="office-floor" ref={floor}>
          {audiences(org).map((group, index) => (
            <SiteLink
              key={group.id}
              className="office-door"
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
              <Room kind={group.id} index={index} />
              <span>
                {group.nav}
                <ArrowUpRight size={17} aria-hidden="true" />
              </span>
            </SiteLink>
          ))}
        </div>
        <button
          className="office-prev"
          aria-label="Previous room"
          onClick={() => move(-1)}
        >
          <ChevronLeft size={20} />
        </button>
        <button
          className="office-next"
          aria-label="Next room"
          onClick={() => move(1)}
        >
          <ChevronRight size={20} />
        </button>
      </div>
      <div className="journey-proof" aria-label="Credentials">
        {[
          "15+ years mentoring educators",
          "Workshops in 1,000+ schools",
          "PARAKH-NCERT certified",
          "PHDCCI Campus to Corporate Award",
        ].map((t) => (
          <span key={t}>{t}</span>
        ))}
      </div>
    </>
  );
}
