import { sourceFor, type PanelSource } from "./usePanelMotion";
import { createRoot } from "react-dom/client";
import { useState, useEffect, useLayoutEffect, useRef } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Menu,
  Search,
  X,
} from "lucide-react";
import "../index.css";
import { DirectoryPage } from "../Directory";
import { Library } from "../Library";
import { useEditionPage } from "../useEditionPage";
import { SiteLink as Link, siteBase } from "../SiteLink";
import { homeFor, platforms, remember, type Person } from "../discovery";

import { WavelengthOrgPage } from "./Organization";
import { WavelengthIndividualsPage } from "./Individuals";
import { NavServiceMenu, ServiceCommandModal } from "./ServiceFinder";
import { traceAudienceChange } from "./RouteLines";
import { AudienceTabs } from "./AudienceTabs";
import {
  QuickFinishModal,
  WavelengthFooter,
  type QuickServiceTarget,
} from "./WavelengthShell";
import { Studio } from "./Studio";
import "./campus.css";
import "./journal.css";
import "./finishing.css";
import "./signal.css";
import "./motion.css";

import { art } from "./Guide";

function Login({ onOpen }: { onOpen: () => void }) {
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
      onToggle={(event) => { if (event.currentTarget.open) onOpen(); }}
      ref={ref}
      onKeyDown={(e) => {
        if (e.key === "Escape" && ref.current) {
          ref.current.open = false;
          ref.current.querySelector("summary")?.focus();
        }
      }}
    >
      <summary className="tg-action">
        Log in <ArrowDown size={14} aria-hidden="true" />
      </summary>
      <div>
        {platforms.map(([name, desc, url]) => (
          <a key={name} href={url} target="_blank" rel="noopener noreferrer">
            <span>
              <strong>{name}</strong>
              <small>{desc}</small>
            </span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        ))}
      </div>
    </details>
  );
}

function Edition() {
  const { home, person, entry, requested, library, refresh } =
    useEditionPage();
  const [menu, toggle] = useState(false);
  const source = useRef<PanelSource | null>(null);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [quickTarget, setQuickTarget] = useState<QuickServiceTarget | null>(
    null,
  );
  const org = "planner" in person;
  const hubspot = !org;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const typing =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable);
      if (quickTarget || cmdOpen) return;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        source.current = sourceFor(
          document.querySelector<HTMLElement>(".wl-nav-search")!,
        );
        setCmdOpen(true);
      } else if (!typing && e.key === "/" && !e.metaKey && !e.ctrlKey) {
        source.current = sourceFor(
          document.querySelector<HTMLElement>(".wl-nav-search")!,
        );
        e.preventDefault();
        setCmdOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [cmdOpen, quickTarget]);

  const previousMode = useRef(org);
  const stage = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const changed = previousMode.current !== org;
    previousMode.current = org;
    const root = stage.current;
    if (
      !changed ||
      !root ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;

    // Move only the changed content. Keep the finder frame and page landmarks stable.
    const direction = org ? 1 : -1;
    const easing = getComputedStyle(root)
      .getPropertyValue("--page-slide-ease")
      .trim();
    const animations: Animation[] = [];
    function reveal(
      selector: string,
      distance: number,
      delay: number,
      opacity = 0,
    ) {
      root?.querySelectorAll(selector).forEach((node) => {
        animations.push(
          node.animate(
            [
              {
                opacity,
                transform: `translate3d(${distance * direction}px, 0, 0)`,
              },
              { opacity: 1, transform: "translate3d(0, 0, 0)" },
            ],
            { duration: 280, delay, easing, fill: "backwards" },
          ),
        );
      });
    }
    reveal(".wl-hero-copy h1", 18, 0);
    reveal(".wl-hero-copy p", 14, 28);
    reveal(".wl-hero-actions", 10, 50);
    reveal(".wl-app-chrome-left", 12, 95, 0.7);
    reveal(".wl-app-toolbar", 8, 95, 0.75);

    animations.push(...traceAudienceChange(root, org));
    return () => animations.forEach((animation) => animation.cancel());
  }, [org]);

  function selectAudience(next: Person) {
    remember(next);
    history.pushState(null, "", siteBase() + homeFor(next));
    refresh();
  }

  function handleModeSwitch() {
    toggle(false);
    refresh();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  const AudiencePage = org ? WavelengthOrgPage : WavelengthIndividualsPage;

  return (
    <div
      className="tg3"
      onClickCapture={(event) => {
        if (cmdOpen || quickTarget) return;
        const button = (event.target as Element).closest<HTMLElement>("button");
        if (button) source.current = sourceFor(button);
      }}
      data-signal="true"
      data-hubspot={hubspot}
      data-org={org}
    >
      <a className="wl-skip-link" href="#main-content">
        Skip to main content
      </a>

      <div className="wl-announce">
        {org ? (
          <>
            <span>
              PARAKH-NCERT certified · 15+ years mentoring educators across
              1,000+ schools
            </span>
            <Link href="/collaborations">Collaborations</Link>
          </>
        ) : (
          <>
            <span>
              Career assessments, live internships across 14 fields &amp; free
              career tools
            </span>
            <Link href="/courses">Browse courses</Link>
          </>
        )}
      </div>

      <div className="wl-nav-shell">
        <div
          className="tg-bar tg-bound"
          role="navigation"
          aria-label="Primary navigation"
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
          <AudienceTabs
            organization={org}
            onSwitch={home ? handleModeSwitch : undefined}
          />
          <div
            className="tg-links"
            id="navigation"
            data-open={menu}
            onClick={(e) => {
              if ((e.target as Element).closest("a")) toggle(false);
            }}
          >
            <NavServiceMenu
              organization={org}
              activePerson={person}
              onOpenSearch={() => {
                toggle(false);
                setCmdOpen(true);
              }}
            />
            {org && <Link href="/collaborations">Collaborations</Link>}
            <Link href="/blog">Resources</Link>
            <Link href="/about-us">About</Link>
          </div>
          <button
            type="button"
            className="wl-nav-search"
            aria-label="Search all TalentGro services"
            onClick={() => setCmdOpen(true)}
          >
            <Search size={15} aria-hidden="true" />
            <span>Search</span>
            <kbd>⌘K</kbd>
          </button>
          <Login onOpen={() => toggle(false)} />
          <button
            type="button"
            className="tg-menu"
            aria-label="Toggle navigation menu"
            aria-controls="navigation"
            aria-expanded={menu}
            onClick={() => toggle(!menu)}
          >
            {menu ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>

      <ServiceCommandModal
        source={source.current}
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        activePerson={person}
      />

      <QuickFinishModal
        source={source.current}
        target={quickTarget}
        onClose={() => setQuickTarget(null)}
      />

      {library ? (
        <main id="main-content" className="wl-subpage">
          <div className="wl-container wl-library-shell">
            <Library />
          </div>
        </main>
      ) : home ? (
        <div className="wl-mode-stage" ref={stage}>
          <AudiencePage
            person={person}
            onSelectAudience={selectAudience}
            onOpenSearch={() => setCmdOpen(true)}
            onQuickFinish={(p, s) => setQuickTarget({ person: p, service: s })}
          />
        </div>
      ) : entry ? (
        <main id="main-content" className="wl-subpage">
          <div className="wl-container wl-directory-shell">
            <DirectoryPage
              entry={entry}
              audience={requested}
              illustration={<Studio path={entry.path} kind={art(entry.path)} />}
            />
          </div>
        </main>
      ) : (
        <main id="main-content" className="wl-subpage">
          <div className="wl-container wl-not-found">
            <h1>Page not found</h1>
            <p>Use Search (⌘K) or return to the service finder.</p>
            <div
              className="wl-hero-actions"
              style={{ justifyContent: "start" }}
            >
              <Link className={org ? "wl-btn-blue" : "wl-btn-primary"} href="/">
                Return home <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <button
                type="button"
                className="wl-btn-outline"
                onClick={() => setCmdOpen(true)}
              >
                <Search size={15} aria-hidden="true" />
                Search services
              </button>
            </div>
          </div>
        </main>
      )}

      <WavelengthFooter person={person} home={home && !library} />
    </div>
  );
}

createRoot(document.getElementById("edition")!).render(<Edition />);
