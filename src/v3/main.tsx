import { sourceFor, type PanelSource } from "./usePanelMotion";
import { createRoot } from "react-dom/client";
import { useState, useEffect, useLayoutEffect, useRef } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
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
import "./signal.css";
import "./motion.css";

import { art } from "./Guide";

function Login({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (next: boolean) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const dismiss = (event: PointerEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        onOpenChange(false);
      }
    };
    const onFocusOut = (event: FocusEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node)) {
        onOpenChange(false);
      }
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onOpenChange(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", onFocusOut);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", onFocusOut);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onOpenChange]);

  return (
    <div className="tg-login" ref={ref}>
      <button
        ref={triggerRef}
        type="button"
        className={`tg-action ${open ? "is-open" : ""}`}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-controls="tg-login-menu"
        onClick={() => onOpenChange(!open)}
      >
        <span>Log in</span>
        <ChevronDown size={14} aria-hidden="true" />
      </button>
      <div
        id="tg-login-menu"
        className="tg-login-panel"
        role="menu"
        aria-label="Choose your TalentGro login portal"
        data-open={open}
        inert={!open}
      >
        {platforms.map(([name, desc, url]) => (
          <a
            key={name}
            role="menuitem"
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => onOpenChange(false)}
          >
            <span>
              <strong>{name}</strong>
              <small>{desc}</small>
            </span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        ))}
      </div>
    </div>
  );
}

function Edition() {
  const { home, person, entry, requested, library, refresh } =
    useEditionPage();
  const [menu, toggle] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);
  const source = useRef<PanelSource | null>(null);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [cmdInstant, setCmdInstant] = useState(false);
  const [quickTarget, setQuickTarget] = useState<QuickServiceTarget | null>(
    null,
  );
  const org = "planner" in person;
  const hubspot = !org;

  // Keep mobile status bar theme-color synced with the top bar.
  useEffect(() => {
    const meta = document.querySelector<HTMLMetaElement>(
      'meta[name="theme-color"]',
    );
    if (meta) meta.content = org ? "#202735" : "#1e1e1c";
  }, [org]);

  // Close menus on viewport resize past mobile breakpoint.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1061px)");
    const onChange = () => {
      if (mq.matches) toggle(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Global keyboard shortcuts: ⌘K / Ctrl+K and / open command palette instantly (0ms).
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
        const searchBtn =
          document.querySelector<HTMLElement>(".wl-nav-search");
        if (searchBtn) source.current = sourceFor(searchBtn);
        setServicesOpen(false);
        setLoginOpen(false);
        toggle(false);
        setCmdInstant(true);
        setCmdOpen(true);
      } else if (!typing && e.key === "/" && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        const searchBtn =
          document.querySelector<HTMLElement>(".wl-nav-search");
        if (searchBtn) source.current = sourceFor(searchBtn);
        setServicesOpen(false);
        setLoginOpen(false);
        toggle(false);
        setCmdInstant(true);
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

    // Move only the changed copy. Keep layout frame and controls grounded.
    const direction = org ? 1 : -1;
    const easing =
      getComputedStyle(root).getPropertyValue("--page-slide-ease").trim() ||
      "cubic-bezier(0.22, 1, 0.36, 1)";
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
            { duration: 240, delay, easing, fill: "backwards" },
          ),
        );
      });
    }
    reveal(".wl-hero-copy h1", 14, 0);
    reveal(".wl-hero-copy p", 10, 24);
    reveal(".wl-hero-actions", 8, 44);

    animations.push(...traceAudienceChange(root, org));
    return () => animations.forEach((animation) => animation.cancel());
  }, [org]);

  function openSearchFromPointer() {
    setServicesOpen(false);
    setLoginOpen(false);
    toggle(false);
    setCmdInstant(false);
    setCmdOpen(true);
  }

  function selectAudience(next: Person) {
    remember(next);
    history.pushState(null, "", siteBase() + homeFor(next));
    refresh();
  }

  function handleModeSwitch() {
    toggle(false);
    setServicesOpen(false);
    setLoginOpen(false);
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
            <span>PARAKH-NCERT certified · 1,000+ schools</span>
            <Link href="/collaborations">
              Collaborations <ArrowRight size={13} aria-hidden="true" />
            </Link>
          </>
        ) : (
          <>
            <span>Explore careers &amp; skills from Class 6+</span>
            <Link href="/courses">
              Browse courses <ArrowRight size={13} aria-hidden="true" />
            </Link>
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
              e.preventDefault();
              toggle(false);
              setServicesOpen(false);
              e.currentTarget
                .querySelector<HTMLButtonElement>(".tg-menu")
                ?.focus();
            }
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
              if ((e.target as Element).closest("a")) {
                toggle(false);
                setServicesOpen(false);
              }
            }}
          >
            <NavServiceMenu
              organization={org}
              activePerson={person}
              open={servicesOpen}
              onOpenChange={(next) => {
                setServicesOpen(next);
                if (next) setLoginOpen(false);
              }}
              onOpenSearch={openSearchFromPointer}
            />
            <Link href="/collaborations">Collaborations</Link>
            <Link href="/blog">Resources</Link>
            <Link href="/about-us">About</Link>
          </div>
          <button
            type="button"
            className="wl-nav-search"
            aria-label="Search all TalentGro services"
            onClick={openSearchFromPointer}
          >
            <Search size={15} aria-hidden="true" />
            <span>Search</span>
            <kbd>⌘K</kbd>
          </button>
          <Login
            open={loginOpen}
            onOpenChange={(next) => {
              setLoginOpen(next);
              if (next) {
                toggle(false);
                setServicesOpen(false);
              }
            }}
          />
          <button
            type="button"
            className="tg-menu"
            aria-label={
              menu ? "Close navigation menu" : "Open navigation menu"
            }
            aria-controls="navigation"
            aria-expanded={menu}
            onClick={() => {
              const next = !menu;
              toggle(next);
              if (next) setLoginOpen(false);
              else setServicesOpen(false);
            }}
          >
            {menu ? (
              <X size={20} aria-hidden="true" />
            ) : (
              <Menu size={20} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <div
        className="wl-mobile-backdrop"
        data-open={menu}
        aria-hidden="true"
        onClick={() => {
          toggle(false);
          setServicesOpen(false);
        }}
      />

      <ServiceCommandModal
        source={source.current}
        open={cmdOpen}
        instant={cmdInstant}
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
            onOpenSearch={openSearchFromPointer}
            onQuickFinish={(p, s) => {
              setServicesOpen(false);
              setLoginOpen(false);
              toggle(false);
              setQuickTarget({ person: p, service: s });
            }}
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
                onClick={openSearchFromPointer}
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
