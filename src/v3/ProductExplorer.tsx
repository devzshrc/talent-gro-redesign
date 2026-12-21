import { accessLabel } from "./availability";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  Compass,
  HelpCircle,
  LayoutGrid,
  List,
  MessageSquareHeart,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import {
  aboutService,
  audiences,
  homeFor,
  remember,
  services,
  type Person,
} from "../discovery";
import { SiteLink as Link } from "../SiteLink";
import {
  categoriesFor,
  categoryForService,
  type CategoryId,
} from "./categories";
import {
  CollegeFinderIcon,
  CorporateOfficeIcon,
  GovHallIcon,
  InternshipBriefcaseIcon,
  SchoolCampusIcon,
  ServiceSvgIcon,
} from "./CustomIcons";
import { HeroServiceTable } from "./ServiceFinder";
import { conciseCopyFor } from "./scannableCopy";
import { ServiceCardArtwork } from "./VisualScenes";

/**
 * Clean, lightweight section jump bar with active scroll-spy indicator.
 * Gives visitors 1-click orientation to every section without hunting.
 */
export function SectionJumpBar({ organization }: { organization: boolean }) {
  const sections = useMemo(
    () => [
      { id: "service-finder", label: "Explore", Icon: Sparkles },
      {
        id: "our-solutions",
        label: organization ? "All programs" : "All services",
        Icon: LayoutGrid,
      },
      { id: "stories", label: "Stories & guides", Icon: MessageSquareHeart },
      { id: "faq", label: "FAQ", Icon: HelpCircle },
    ],
    [organization],
  );

  const [activeId, setActiveId] = useState("service-finder");

  useEffect(() => {
    const update = () => {
      const threshold = 190;
      let current = sections[0]!.id;
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= threshold) {
          current = s.id;
        }
      }
      setActiveId(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [sections]);

  return (
    <nav
      className="wl-jump-bar"
      aria-label="Page sections"
    >
      <div className="wl-container wl-jump-inner">
        {sections.map(({ id, label, Icon }) => {
          const active = activeId === id;
          return (
            <a
              key={id}
              href={`#${id}`}
              className={`wl-jump-pill ${active ? "is-active" : ""}`}
              aria-current={active ? "location" : undefined}
              onClick={(e) => {
                e.preventDefault();
                setActiveId(id);
                const target = document.getElementById(id);
                target?.scrollIntoView({
                  behavior: matchMedia("(prefers-reduced-motion: reduce)")
                    .matches
                    ? "instant"
                    : "smooth",
                });
              }}
            >
              <Icon size={14} aria-hidden="true" />
              <span>{label}</span>
            </a>
          );
        })}
      </div>
    </nav>
  );
}

function StageIcon({ id }: { id: string }) {
  if (id === "school" || id === "schools") return <SchoolCampusIcon size={17} />;
  if (id === "college" || id === "campus")
    return <CollegeFinderIcon size={17} />;
  if (id === "employer") return <CorporateOfficeIcon size={17} />;
  if (id === "government") return <GovHallIcon size={17} />;
  return <InternshipBriefcaseIcon size={17} />;
}

/**
 * Unified, ultra-intuitive Product & Service Explorer shared by BOTH
 * Individuals and Organizations for 100% spatial & interaction consistency.
 */
export function ProductExplorer({
  person,
  onSelectAudience,
  onOpenSearch,
  onQuickFinish,
}: {
  person: Person;
  onSelectAudience: (next: Person) => void;
  onOpenSearch: () => void;
  onQuickFinish: (
    p: Person,
    s: ReturnType<typeof services>[number],
  ) => void;
}) {
  const org = "planner" in person;
  const groups = audiences(org);
  const personServices = services(person);

  const [category, setCategory] = useState<CategoryId | "all">("all");
  const [query, setQuery] = useState("");
  const [view, setView] = useState<"cards" | "table">("cards");

  // Reset local filters cleanly when switching stage or org mode
  useEffect(() => {
    setCategory("all");
    setQuery("");
  }, [person.id]);

  // Sliding thumb indicator for Stage Tabs
  const tabsRef = useRef<HTMLDivElement>(null);
  const [thumb, setThumb] = useState<{
    x: number;
    y: number;
    w: number;
    h: number;
    ready: boolean;
  }>({ x: 0, y: 0, w: 0, h: 0, ready: false });

  useLayoutEffect(() => {
    const wrap = tabsRef.current;
    if (!wrap) return;
    const measure = () => {
      const activeEl = wrap.querySelector<HTMLElement>(".is-active");
      if (!activeEl) return;
      setThumb({
        x: activeEl.offsetLeft,
        y: activeEl.offsetTop,
        w: activeEl.offsetWidth,
        h: activeEl.offsetHeight,
        ready: true,
      });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(wrap);
    return () => ro.disconnect();
  }, [person.id, org]);

  // Compute populated categories for the selected stage
  const availableCategories = useMemo(() => {
    const counts = new Map<CategoryId, number>();
    for (const s of personServices) {
      const cat = categoryForService(s.href, person);
      counts.set(cat.id, (counts.get(cat.id) ?? 0) + 1);
    }
    return categoriesFor(org)
      .filter((c) => (counts.get(c.id) ?? 0) > 0)
      .map((c) => ({ ...c, count: counts.get(c.id) ?? 0 }));
  }, [org, person, personServices]);

  const filteredServices = useMemo(() => {
    const q = query.trim().toLowerCase();
    return personServices.filter((s) => {
      const cat = categoryForService(s.href, person);
      if (category !== "all" && cat.id !== category) return false;
      if (!q) return true;
      return `${s.name} ${s.goal} ${s.details} ${cat.label}`
        .toLowerCase()
        .includes(q);
    });
  }, [personServices, person, category, query]);

  const activeCategoryDef =
    category === "all"
      ? null
      : availableCategories.find((c) => c.id === category) ?? null;

  return (
    <section className="wl-section wl-container" id="our-solutions" tabIndex={-1}>
      {/* Unified Header + Sliding Stage Selector */}
      <div className="wl-dir-head">
        <div>
          <h2>
            {org ? "Explore programs" : "Explore services"}
          </h2>
          <p>
            {activeCategoryDef
              ? activeCategoryDef.tagline
              : org
                ? "Filter by institution or category."
                : "Filter by stage or category."}
          </p>
        </div>

        <div
          ref={tabsRef}
          className="wl-role-tabs"
          role="tablist"
          aria-label={org ? "Organization role" : "Learner stage"}
        >
          {thumb.ready && (
            <span
              className="wl-role-thumb"
              aria-hidden="true"
              style={{
                width: `${thumb.w}px`,
                height: `${thumb.h}px`,
                transform: `translate3d(${thumb.x}px, ${thumb.y}px, 0)`,
              }}
            />
          )}
          {groups.map((p) => {
            const active = p.id === person.id;
            return (
              <Link
                key={p.id}
                role="tab"
                aria-selected={active}
                aria-current={active ? "true" : undefined}
                className={active ? "is-active" : ""}
                href={homeFor(p) + "#our-solutions"}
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
                  onSelectAudience(p);
                }}
              >
                <StageIcon id={p.id} />
                <span>{p.nav}</span>
                <span className="wl-tab-count">{services(p).length}</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Category Filter Pills + Inline Search + Cards/Table Switcher */}
      <div className="wl-explorer-bar">
        {view === "cards" && availableCategories.length > 1 ? (
          <div
            className="wl-cat-pills"
            role="group"
            aria-label="Filter by product category"
          >
            <button
              type="button"
              aria-pressed={category === "all"}
              className={category === "all" ? "is-active" : ""}
              onClick={() => setCategory("all")}
            >
              <Compass size={15} aria-hidden="true" />
              <span>All</span>
              <span className="wl-cat-count">{personServices.length}</span>
            </button>
            {availableCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                aria-pressed={category === cat.id}
                className={category === cat.id ? "is-active" : ""}
                onClick={() =>
                  setCategory(category === cat.id ? "all" : cat.id)
                }
              >
                <ServiceSvgIcon href={cat.iconHref} size={15} />
                <span>{cat.label}</span>
                <span className="wl-cat-count">{cat.count}</span>
              </button>
            ))}
          </div>
        ) : (
          <div className="wl-cat-summary">
            {view === "table"
              ? `Comparing all ${org ? "organization programs" : "individual services"} side by side`
              : `${personServices.length} ${personServices.length === 1 ? "program" : "programs"} for ${person.nav.toLowerCase()}`}
          </div>
        )}

        <div className="wl-explorer-tools">
          {view === "cards" && (
            <div className="wl-inline-search">
              <Search size={14} aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`Filter ${person.nav.toLowerCase()}…`}
                aria-label={`Filter services for ${person.nav}`}
              />
              {query && (
                <button
                  type="button"
                  className="wl-clear-btn"
                  aria-label="Clear filter"
                  onClick={() => setQuery("")}
                >
                  <X size={12} aria-hidden="true" />
                </button>
              )}
            </div>
          )}

          <div
            className="wl-view-toggle"
            role="group"
            aria-label="View format"
          >
            <button
              type="button"
              aria-pressed={view === "cards"}
              className={view === "cards" ? "is-active" : ""}
              onClick={() => setView("cards")}
            >
              <LayoutGrid size={14} aria-hidden="true" />
              <span>Cards</span>
            </button>
            <button
              type="button"
              aria-pressed={view === "table"}
              className={view === "table" ? "is-active" : ""}
              onClick={() => setView("table")}
            >
              <List size={14} aria-hidden="true" />
              <span>Compare all</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main View: Visual Illustrated Cards OR Compact Side-by-Side Table */}
      {view === "table" ? (
        <div className="wl-explorer-table-wrap">
          <HeroServiceTable
            organization={org}
            activePerson={person}
            onSelectAudience={onSelectAudience}
            onQuickFinish={onQuickFinish}
          />
        </div>
      ) : filteredServices.length === 0 ? (
        <div className="wl-explorer-empty" role="status">
          <p>
            No {person.nav.toLowerCase()} services match “{query.trim()}”.
          </p>
          <div className="wl-explorer-empty-actions">
            <button
              type="button"
              className="wl-btn-outline"
              onClick={() => {
                setQuery("");
                setCategory("all");
              }}
            >
              Reset filter
            </button>
            <button
              type="button"
              className={org ? "wl-btn-blue" : "wl-btn-primary"}
              onClick={onOpenSearch}
            >
              <Search size={15} aria-hidden="true" />
              Search all {org ? "programs" : "services"}
            </button>
          </div>
        </div>
      ) : (
        <div className="wl-service-cards">
          {filteredServices.map((s) => {
            const status = accessLabel(person, s);
            const cat = categoryForService(s.href, person);
            const copy = conciseCopyFor(s.href, person, s.details);
            return (
              <article className="wl-service-card" key={`${person.id}:${s.href}`}>
                <Link
                  className="wl-card-visual-link"
                  href={aboutService(person, s.href)}
                  onClick={() => remember(person)}
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  <ServiceCardArtwork href={s.href} organization={org} />
                  <span className="wl-card-visual-badges">
                    <span className="wl-custom-icon-box">
                      <ServiceSvgIcon href={s.href} size={18} />
                    </span>
                    <span
                      className={`wl-status-tag ${
                        status === "Available now"
                          ? "is-live"
                          : status === "Available for groups"
                            ? "is-group"
                            : "is-enquiry"
                      }`}
                    >
                      {status}
                    </span>
                  </span>
                </Link>

                <div className="wl-service-card-body">
                  <div className="wl-card-kicker-row">
                    <span className="wl-card-cat">{cat.label}</span>
                    <span className="wl-card-meta">{copy.meta}</span>
                  </div>
                  <h3>
                    <Link
                      href={aboutService(person, s.href)}
                      onClick={() => remember(person)}
                    >
                      {s.name}
                    </Link>
                  </h3>
                  <p className="wl-service-desc">{copy.oneLiner}</p>
                  <div className="wl-service-card-actions">
                    <Link
                      className="wl-card-primary"
                      href={aboutService(person, s.href)}
                      onClick={() => remember(person)}
                    >
                      Details <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                    <button
                      type="button"
                      className="wl-card-ghost"
                      onClick={() => onQuickFinish(person, s)}
                    >
                      Enquire
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
