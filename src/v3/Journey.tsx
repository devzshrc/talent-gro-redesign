import { HeroHorizon } from "./HeroHorizon";
import { useRef, type PointerEvent } from "react";
import { audiences, homeFor, type Person } from "../discovery";
import { SiteLink, siteBase } from "../SiteLink";
import student from "./student.jpg";
import college from "./college.jpg";
import professional from "./professional.jpg";
import school from "./school.jpg";
import campus from "./campus.jpg";
import team from "./team.jpg";
import training from "./training.jpg";
import "./journey.css";

const pathways: Record<Person["id"], { image: string; detail: string }> = {
  school: { image: student, detail: "Explore subjects and careers" },
  college: { image: college, detail: "Find a mentored internship" },
  professional: { image: professional, detail: "Build skills for your next role" },
  schools: { image: school, detail: "Teacher development" },
  campus: { image: campus, detail: "Internships and placements" },
  employer: { image: team, detail: "Leadership training" },
  government: { image: training, detail: "Public education programs" },
};

function OrganizationHeadline() {
  return (
    <>
      Practical training{" "}
      <em>
        for <span className="compass-word">y<span className="compass-letter">o</span>ur<svg
          aria-hidden="true"
          viewBox="0 0 48 48"
          fill="none"
          strokeLinecap="round"
        >
          <circle cx="24" cy="24" r="22" fill="#eef6ff" stroke="currentColor" strokeWidth="4" />
          <path d="M24 7v2m0 30v2M7 24h2m30 0h2" stroke="#608ada" strokeWidth="2.5" />
          <g className="compass-bearing">
            <g className="compass-needle">
              <path d="M24 6 31 24H17Z" fill="#2459d6" />
              <path d="M24 42 17 24H31Z" fill="#72b6ee" />
              <circle cx="24" cy="24" r="3" fill="white" />
            </g>
          </g>
        </svg></span> team.
      </em>
    </>
  );
}

function IndividualHeadline() {
  return (
    <>
      What’s next?{" "}
      <em>
        Let’s find <span className="sun-word">out.<svg
          aria-hidden="true"
          viewBox="0 0 48 48"
          fill="none"
          strokeLinecap="round"
        >
          <path d="M9 -1 5 -7 M22 -5 23 -14 M35 -2 41 -9"
            stroke="#ff7438" strokeWidth="3.4" />
          <circle cx="24" cy="24" r="22" fill="#ffcf42" stroke="#f46525" strokeWidth="3" />
          <g className="sun-face" stroke="#482919" strokeWidth="3.6">
            <path d="M17 16v4" />
            <path className="sun-eye" d="M31 16v4" />
            <path d="M13 27c3 12 19 12 22 -1" />
          </g>
        </svg></span>
      </em>
    </>
  );
}

export function Journey({
  person,
  select,
}: {
  person: Person;
  select: (person: Person) => void;
}) {
  const org = "planner" in person;

  const groups = audiences(org);
  const frame = useRef<HTMLDivElement>(null);

  function follow(event: PointerEvent<HTMLDivElement>) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const mark = event.currentTarget.querySelector<SVGElement>("#pathway-heading svg");
    if (!mark) return;
    const rect = mark.getBoundingClientRect();
    const dx = event.clientX - rect.left - rect.width / 2;
    const dy = event.clientY - rect.top - rect.height / 2;
    const distance = Math.max(90, Math.hypot(dx, dy));
    mark.style.setProperty("--look-x", String(dx / distance));
    mark.style.setProperty("--look-y", String(dy / distance));
  }

  function resetLook() {
    const mark = frame.current?.querySelector<SVGElement>("#pathway-heading svg");
    mark?.style.removeProperty("--look-x");
    mark?.style.removeProperty("--look-y");
  }

  return (
    <section className="wl-hero pathway-hero" aria-labelledby="pathway-heading">
      <div className="wl-hero-frame" ref={frame}
        onPointerMove={event => { if (event.pointerType === "mouse") follow(event); }}
        onPointerDown={follow}
        onPointerUp={event => { if (event.pointerType !== "mouse") resetLook(); }}
        onPointerCancel={resetLook}
        onPointerLeave={resetLook}
      >
        <div className="wl-hero-stage">
          <HeroHorizon org={org} />
          <h1 id="pathway-heading">
            {org ? <OrganizationHeadline /> : <IndividualHeadline />}
          </h1>
          <p id="pathway-prompt">
            <span className="prompt-anchor">Choose your</span>{" "}
            <span className="prompt-detail">{org ? "organization to explore workshops, internships or coaching."
              : "stage for career guidance, internships or skills training."}</span>
          </p>
        </div>
        <div className="pathway-photos" id="service-finder" role="group" aria-labelledby="pathway-prompt">
          {groups.map((group, index) => (
            <SiteLink
              key={group.id}
              className="portrait-link"
              data-audience={group.id}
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
                const instant =
                  event.detail === 0 ||
                  window.matchMedia("(prefers-reduced-motion: reduce)").matches;
                const destination = siteBase() + homeFor(group) + "#our-solutions";
                if (person.id !== group.id) select(group);
                else if (location.hash !== "#our-solutions") history.pushState(null, "", destination);
                requestAnimationFrame(() => {
                  const section = document.getElementById("our-solutions");
                  if (section) history.replaceState(history.state, "", destination);
                  section?.focus({ preventScroll: true });
                  section?.scrollIntoView({
                    block: "start",
                    behavior: instant ? "instant" : "auto",
                  });
                });
              }}
            >
              <span className="portrait-photo">
                <img src={pathways[group.id].image} alt="" fetchPriority={index === 0 ? "high" : "auto"} />
              </span>
              <span className="pathway-name">{group.nav}</span>
              <span className="pathway-detail">{pathways[group.id].detail}</span>
            </SiteLink>
          ))}
        </div>
      </div>
    </section>
  );
}
