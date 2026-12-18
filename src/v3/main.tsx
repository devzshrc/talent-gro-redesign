import { createRoot } from "react-dom/client";
import { useState, useEffect, useRef } from "react";
import { ArrowDown, ArrowUpRight, ArrowRight, Menu, X } from "lucide-react";
import "../index.css";
import { DirectoryPage } from "../Directory";
import { Library } from "../Library";
import { useEditionPage } from "../useEditionPage";
import { SiteLink as Link } from "../SiteLink";
import { audiences, homeFor, platforms } from "../discovery";

import { Campus } from "./Campus";
import { Studio } from "./Studio";
import logo from "../logo.svg";
import { AudienceSwitch } from "../AudienceSwitch";
import { Stories } from "./Stories";
import "./campus.css";
import "./journal.css";
import "./finishing.css";

import { Guide, art } from "./Guide";
function Login() {
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const dismiss = (event: Event) => {
      if (ref.current && !ref.current.contains(event.target as Node))
        ref.current.open = false;
    };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, []);
  return (
    <details
      className="tg-login"
      ref={ref}
      onKeyDown={(e) => {
        if (e.key === "Escape" && ref.current) {
          ref.current.open = false;
          ref.current.querySelector("summary")?.focus();
        }
      }}
    >
      <summary>
        Log in <ArrowDown size={14} />
      </summary>
      <div>
        {platforms.map(([name, , url]) => (
          <a key={name} href={url}>
            {name}
            <ArrowUpRight size={15} />
          </a>
        ))}
      </div>
    </details>
  );
}

function Edition() {
  const { home, person, entry, requested, contact, library, refresh } =
    useEditionPage();
  const [menu, toggle] = useState(false);
  const org = "planner" in person;

  return (
    <div className="tg3" data-org={org}>
      <div
        className="tg-bar tg-bound"
        onKeyDown={(e) => {
          if (e.key === "Escape" && menu) {
            toggle(false);
            e.currentTarget
              .querySelector<HTMLButtonElement>(".tg-menu")
              ?.focus();
          }
        }}
        onBlur={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) toggle(false);
        }}
      >
        <Link className="tg-logo" href="/">
          <img src={logo} alt="" />
          TalentGro
        </Link>
        {!library && (
          <AudienceSwitch
            organization={org}
            onSwitch={
              home
                ? () => {
                    toggle(false);
                    refresh();
                    window.scrollTo({ top: 0, behavior: "instant" });
                  }
                : undefined
            }
          />
        )}
        <div
          className="tg-links"
          id="navigation"
          data-open={menu}
          onClick={(e) => {
            if ((e.target as Element).closest("a")) toggle(false);
          }}
        >
          <Link
            href={home ? "#our-solutions" : homeFor(person) + "#our-solutions"}
          >
            Programs
          </Link>
          <Link href="/about-us">About</Link>
          <Link href="/blog">Resources</Link>
          <Login />
        </div>
        <Link href={contact} className="tg-action">
          Contact us
        </Link>
        <button
          className="tg-menu"
          aria-label="Navigation"
          aria-controls="navigation"
          aria-expanded={menu}
          onClick={() => toggle(!menu)}
        >
          {menu ? <X /> : <Menu />}
        </button>
      </div>
      {library ? (
        <div className="tg-bound">
          <Library />
        </div>
      ) : home ? (
        <div>
          <div className="tg-track">
            <div className="tg-hero">
              <div className="tg-copy">
                <h1 key={String(org)}>
                  {org ? "Skills training for" : "Career guidance"}
                  <br />
                  <em>{org ? "your organization" : "and practical skills"}</em>
                </h1>
                <p>
                  {org
                    ? "Plan faculty workshops, campus internships or training for your team."
                    : "Choose what to study, learn with mentors or apply for an internship."}
                </p>
                <a href="#our-solutions">
                  {org ? "Find a program" : "Explore your options"}{" "}
                  <ArrowDown size={17} />
                </a>
              </div>
              <Campus org={org} />
            </div>
          </div>
          <div className="tg-bound tg-guide" id="our-solutions">
            <span className="tg-kicker">
              {org ? "Organizations" : "Individuals"}
            </span>
            <h2>
              {org ? "Who are you planning for?" : "Where are you today?"}
            </h2>
            <div className="tg-picks">
              {audiences(org).map((p) => (
                <Link
                  key={p.id}
                  onClick={(event) => {
                    if (
                      event.metaKey ||
                      event.ctrlKey ||
                      event.altKey ||
                      event.shiftKey ||
                      event.button !== 0
                    )
                      return;
                    event.preventDefault();
                    if (p.id === person.id) return;
                    history.pushState(null, "", event.currentTarget.href);
                    refresh();
                  }}
                  href={homeFor(p) + "#our-solutions"}
                  aria-current={p.id === person.id ? "true" : undefined}
                >
                  {p.nav}
                </Link>
              ))}
            </div>
            <Guide key={person.id} person={person} />
            <Stories key={"stories-" + person.id} person={person} />
          </div>
        </div>
      ) : entry ? (
        <div className="tg-bound">
          <DirectoryPage
            entry={entry}
            audience={requested}
            illustration={<Studio path={entry.path} kind={art(entry.path)} />}
          />
        </div>
      ) : (
        <div className="tg-bound">
          <h1>Page not found</h1>
          <Link href="/">Return home</Link>
        </div>
      )}
      <div className="tg-end">
        <div className="tg-bound">
          {home ? (
            <>
              <h2>
                {person.closingStart} {person.highlight}
                {person.closingEnd === "?" ? "?" : " " + person.closingEnd}
              </h2>
              <p>{person.closingCopy}</p>
            </>
          ) : (
            <h2>Talk to TalentGro.</h2>
          )}
          <Link className="tg-action" href={contact}>
            Get in touch <ArrowUpRight size={17} />
          </Link>
          <div className="tg-bottom">
            <Link href="/">TalentGro Global</Link>
            <Link href="/courses">Courses</Link>
            <Link href="/docs">Guides</Link>
            <Link href="/collaborations">Collaborations</Link>
            <Link href="/pricing">Pricing</Link>
            <Link href="/terms-and-conditions">Terms</Link>
            <Link href="/refund-policy">Refunds</Link>
            <Link href="/privacy-policy">Privacy</Link>
            <Link href="/contact-us">Contact</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
createRoot(document.getElementById("edition")!).render(<Edition />);
