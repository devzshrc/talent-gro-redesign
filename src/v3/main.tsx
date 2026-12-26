import { sourceFor, type PanelSource } from "./usePanelMotion";
import { createRoot } from "react-dom/client";
import { useState, useEffect, useLayoutEffect, useRef } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ChevronRight,
  Menu,
  Search,
  X,
} from "lucide-react";
import "../index.css";
import { DirectoryPage } from "../Directory";
import { Library } from "../Library";
import { useEditionPage } from "../useEditionPage";
import { SiteLink as Link, siteBase } from "../SiteLink";
import { homeFor, platforms, remember, searchable, type Person } from "../discovery";

import { WavelengthOrgPage } from "./Organization";
import { WavelengthIndividualsPage } from "./Individuals";
import { NavServiceMenu, ServiceCommandModal } from "./ServiceFinder";
import { flushSync } from "react-dom";
import { reduced, revealBrand } from "./intro";
import { AudienceTabs } from "./AudienceTabs";
import {
  QuickFinishModal,
  WavelengthFooter,
  type QuickServiceTarget,
} from "./WavelengthShell";
import { Studio } from "./Studio";
import "./signal.css";
import "./motion.css";
import "./refine.css";
import "./serviceDetail.css";
import "./mobile.css";
import "./organizationPrograms.css";
import "./landingSurfaces.css";
import "./header.css";
import "./desktop.css";
import { serviceName } from "./serviceName";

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
    <div className="tg-login" ref={ref} onKeyDown={event => {
      if (event.altKey || event.ctrlKey || event.metaKey) return;
      const boundary = open && (event.key === "Home" || event.key === "End");
      if (!boundary && event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
      const links = Array.from(event.currentTarget.querySelectorAll("a"));
      if (!links.length) return;
      event.preventDefault();
      const index = links.indexOf(event.target as HTMLAnchorElement);
      const next = event.key === "Home" ? 0 : event.key === "End" ? links.length - 1 :
        event.key === "ArrowDown" ? (index + 1) % links.length :
        index <= 0 ? links.length - 1 : index - 1;
      if (!open) onOpenChange(true);
      requestAnimationFrame(() => links[next]?.focus());
    }}>
      <button
        ref={triggerRef}
        type="button"
        className={`tg-action ${open ? "is-open" : ""}`}
        aria-expanded={open}
        aria-controls="tg-login-menu"
        onClick={() => onOpenChange(!open)}
      >
        <span>Log in</span>
        <ChevronDown size={14} aria-hidden="true" />
      </button>
      <div
        id="tg-login-menu"
        className="tg-login-panel"
        role="group"
        aria-label="Choose your TalentGro login portal"
        data-open={open}
        inert={!open}
      >
        {platforms.map(([name, desc, url]) => (
          <a
            key={name}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              onOpenChange(false);
              triggerRef.current?.focus({ preventScroll: true });
            }}
          >
            <span>
              <strong>{name}</strong>
              <small>{desc}</small>
              <span className="sr-only">Opens in a new tab</span>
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
  const [showNotice, setShowNotice] = useState(true);
  const menuButton = useRef<HTMLButtonElement>(null);
  const path = location.pathname.slice(siteBase().length).replace(/\/$/, "");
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
      toggle(false);
      setServicesOpen(false);
      setLoginOpen(false);
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  // Keep the background still while the compact navigation is expanded.
  useLayoutEffect(() => {
    if (!menu) return;
    const root = document.documentElement;
    const overflow = root.style.overflow;
    root.style.overflow = "hidden";
    const panel = document.getElementById("navigation");
    const bar = panel?.parentElement;
    const fitMenu = () => {
      if (!bar || !panel) return;
      panel.style.setProperty("--menu-top", bar.getBoundingClientRect().bottom + 8 + "px");
    };
    fitMenu();
    if (panel) panel.scrollTop = 0;
    const observer = new ResizeObserver(fitMenu);
    if (bar) observer.observe(bar);
    window.addEventListener("resize", fitMenu);
    return () => {
      root.style.overflow = overflow;
      observer.disconnect();
      window.removeEventListener("resize", fitMenu);
      panel?.style.removeProperty("--menu-top");
    };
  }, [menu, showNotice]);

  useLayoutEffect(() => {
    if (menu) document.querySelector<HTMLElement>("#navigation .wl-mega-trigger")?.focus({preventScroll:true});
  }, [menu]);

  // Keyboard navigation should never wait for pointer feedback to finish.
  useEffect(() => {
    const root = document.documentElement;
    const pointer = () => {
      delete root.dataset.keyboard;
      window.removeEventListener("pointerdown", pointer, true);
      window.removeEventListener("pointermove", pointer, true);
    };
    const keyboard = () => {
      if (root.dataset.keyboard) return;
      root.dataset.keyboard = "true";
      window.addEventListener("pointerdown", pointer, true);
      window.addEventListener("pointermove", pointer, true);
    };
    window.addEventListener("keydown", keyboard, true);
    return () => {
      window.removeEventListener("keydown", keyboard, true);
      pointer();
    };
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
      if (quickTarget || cmdOpen || e.defaultPrevented || e.isComposing || e.altKey) return;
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

  useLayoutEffect(() => {
    if (home) return revealBrand();
  }, [home]);

  // The audience pages remount. Keep the clouds on the same timeline.
  useLayoutEffect(() => {
    if (!home || reduced()) return;
    const clouds = document.querySelector<HTMLElement>(".sky-clouds");
    clouds?.style.setProperty("--sky-offset", `-${performance.now()}ms`);
  }, [home, org]);

  function openSearchFromPointer() {
    // A search inside the compact directory closes its own trigger.
    if (menu && menuButton.current && source.current?.element.closest("#navigation")) {
      source.current = sourceFor(menuButton.current);
    }
    // Focus the search input during the tap so mobile browsers can open the keyboard.
    flushSync(() => {
      setServicesOpen(false);
      setLoginOpen(false);
      toggle(false);
      setCmdInstant(false);
      setCmdOpen(true);
    });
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
    window.scrollTo({ top: 0, behavior: "instant" });
    const old = document.querySelector(".portrait-strip");
    if (reduced() || document.documentElement.dataset.keyboard || !old) return refresh();
    const previous = old.cloneNode(true) as HTMLElement;
    previous.removeAttribute("id");
    previous.querySelector(".switch-out")?.remove();
    previous.inert = true;
    previous.classList.add("switch-out");
    flushSync(refresh);
    const next = document.querySelector(".portrait-strip");
    if (!next) return;
    next.append(previous);
    const fade = previous.animate([{opacity:1},{opacity:0}], {
      duration:180, easing:"cubic-bezier(.23,1,.32,1)", fill:"forwards",
    });
    fade.onfinish = () => previous.remove();
    document.querySelector(".wl-hero-copy")?.animate([{opacity:.4},{opacity:1}], {duration:180,easing:"cubic-bezier(.23,1,.32,1)"});
  }

  const service = entry && searchable(person).find(item => item.href === entry.path);
  const serviceTitle = service ? serviceName(service) : entry?.title;
  const detail = library || !!entry;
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

      {(home || detail) && showNotice && (
        <div className="landing-notice">
          <Link href="/collaborations">
            <span>Workshops in 1,000+ schools · </span>Meet our partners <ArrowRight size={14} aria-hidden="true" />
          </Link>
          <button type="button" aria-label="Dismiss announcement" onClick={event => {
            setShowNotice(false);
            if (event.detail === 0) document.querySelector<HTMLElement>(".tg-brand-home")?.focus({ preventScroll: true });
          }}>
            <X size={15} aria-hidden="true" />
          </button>
        </div>
      )}
      <div className="wl-nav-shell">
        <div
          className="tg-bar tg-bound"
          role="navigation"
          aria-label="Primary navigation"
          onKeyDown={(e) => {
            if (e.key === "Escape" && menu && !servicesOpen) {
              e.preventDefault();
              toggle(false);
              setServicesOpen(false);
              menuButton.current?.focus({ preventScroll: true });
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
            onBlur={event => {
              if (menu && event.relatedTarget &&
                  !event.currentTarget.contains(event.relatedTarget) &&
                  !event.relatedTarget.closest(".tg-menu")) {
                toggle(false);
                setServicesOpen(false);
              }
            }}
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
            {([
              ["/collaborations", "Collaborations"],
              ["/blog", "Resources"],
              ["/about-us", "About"],
            ] as const).map(([href, label]) => (
              <Link key={href} href={href} aria-current={path === href ? "page" : undefined}>
                {label}
                <ChevronRight size={16} aria-hidden="true" />
              </Link>
            ))}
          </div>
          <button
            type="button"
            className="wl-nav-search"
            aria-label="Search all TalentGro services"
            aria-keyshortcuts="Control+k Meta+k /"
            aria-haspopup="dialog"
            onClick={openSearchFromPointer}
          >
            <Search size={15} aria-hidden="true" />
            <span>Search</span>
            <kbd aria-hidden="true">/</kbd>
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
            ref={menuButton}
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
          menuButton.current?.focus({ preventScroll: true });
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
        <main id="main-content" className="wl-subpage service-detail">
          <div className="wl-container wl-directory-shell">
            <Library />
          </div>
        </main>
      ) : home ? (
        <div className="wl-mode-stage">
          <AudiencePage
            person={person}
            onSelectAudience={selectAudience}
            onQuickFinish={(p, s) => {
              setServicesOpen(false);
              setLoginOpen(false);
              toggle(false);
              setQuickTarget({ person: p, service: s });
            }}
          />
        </div>
      ) : entry ? (
        <div id="main-content" tabIndex={-1} className="wl-subpage service-detail">
          <div className="wl-container wl-directory-shell">
            <DirectoryPage
              entry={entry}
              serviceTitle={serviceTitle}
              audience={requested}
              illustration={<Studio path={entry.path} kind={art(entry.path)} />}
            />
          </div>
        </div>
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
