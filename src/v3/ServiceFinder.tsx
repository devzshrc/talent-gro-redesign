import {accessLabel} from "./availability";
import { Tabs, TabsList, TabsPanel, TabsTab } from "@ui-sdk/react/tabs";
import { usePanelMotion, type PanelSource } from "./usePanelMotion";
import { useLayoutEffect, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Search,
  X,
} from "lucide-react";
import {
  aboutService,
  audiences,
  enquiryFor,
  homeFor,
  remember,
  searchServices,
  services,
  type Person,
} from "../discovery";
import { SiteLink as Link, siteBase } from "../SiteLink";
import {
  CollegeFinderIcon,
  CorporateOfficeIcon,
  GovHallIcon,
  InternshipBriefcaseIcon,
  SchoolCampusIcon,
  ServiceSvgIcon,
} from "./CustomIcons";

type ServiceRow = {
  key: string;
  person: Person;
  service: ReturnType<typeof services>[number];
  priceOrFormat: string;
  isFree: boolean;
};

export const audienceMeta: Record<
  string,
  { short: string; badge: string; color: string; bg: string }
> = {
  schools: {
    short: "Schools",
    badge: "Schools",
    color: "#1a45c2",
    bg: "#eef4ff",
  },
  campus: {
    short: "Colleges",
    badge: "Colleges",
    color: "#1a45c2",
    bg: "#eef4ff",
  },
  employer: {
    short: "Employers",
    badge: "Employers",
    color: "#1e3a8a",
    bg: "#e8f0fe",
  },
  government: {
    short: "Government",
    badge: "Government",
    color: "#0b6644",
    bg: "#e7fbf3",
  },
  school: {
    short: "School (6–12)",
    badge: "Class 6–12",
    color: "#504c46",
    bg: "#f3f2ef",
  },
  college: {
    short: "College",
    badge: "College",
    color: "#504c46",
    bg: "#f3f2ef",
  },
  professional: {
    short: "Professionals",
    badge: "Professionals",
    color: "#504c46",
    bg: "#f3f2ef",
  },
};

function GroupSvgIcon({ id }: { id: string }) {
  if (id === "schools" || id === "school")
    return <SchoolCampusIcon size={18} />;
  if (id === "campus" || id === "college")
    return <CollegeFinderIcon size={18} />;
  if (id === "employer") return <CorporateOfficeIcon size={18} />;
  if (id === "government") return <GovHallIcon size={18} />;
  return <InternshipBriefcaseIcon size={18} />;
}

function formatTag(href: string, org: boolean) {
  if (!org) {
    if (href.includes("assessments")) return "₹2,400 + GST";
    if (href.includes("counselling")) return "45-min call";
    if (href.includes("university-finder") || href.includes("resume"))
      return "Free";
    if (href.includes("internship")) return "Online · Hybrid · In-person";
    if (href.includes("study-abroad")) return "1-on-1 guidance";
    return "Mentor-led";
  }
  if (href.includes("progress-card")) return "PARAKH-NCERT";
  if (href.includes("faculty") || href.includes("teachers"))
    return "Teacher training";
  if (href.includes("internship")) return "For groups";
  if (href.includes("assessment") || href.includes("counselling"))
    return "For groups";
  return "Institutional";
}

/**
 * Clean, purposeful Hero Service Dashboard.
 * - Organizations: Slate chrome & accents
 * - Individuals: HubSpot Orange chrome & accents
 * Custom multi-tone SVG icons on every row + 1-click Quick Jump + 5-sec Quick Enquire.
 */
export function HeroServiceTable({
  organization,
  activePerson,
  onSelectAudience,
  onQuickFinish,
}: {
  organization: boolean;
  activePerson: Person;
  onSelectAudience: (p: Person) => void;
  onQuickFinish?: (
    person: Person,
    service: ReturnType<typeof services>[number],
  ) => void;
}) {
  const groups = audiences(organization);
  const requestedRole = new URLSearchParams(location.search).get("audience");
  const [filterId, setFilterId] = useState(
    requestedRole === activePerson.id ? activePerson.id : "all",
  );
  const [intentKey, setIntentKey] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [onlyFree, setOnlyFree] = useState(false);

  const allRows: ServiceRow[] = useMemo(() => {
    const out: ServiceRow[] = [];
    for (const p of groups) {
      for (const s of services(p)) {
        const tag = formatTag(s.href, organization);
        out.push({
          key: `${p.id}:${s.href}`,
          person: p,
          service: s,
          priceOrFormat: tag,
          isFree: tag === "Free",
        });
      }
    }
    // Round-robin the first results so every audience has a visible starting point.
    const order = new Map<string, number>();
    return out
      .map((row) => {
        const index = order.get(row.person.id) ?? 0;
        order.set(row.person.id, index + 1);
        return { row, index };
      })
      .sort((a, b) => a.index - b.index)
      .map(({ row }) => row);
  }, [organization]);

  // Keep Back and Forward in sync with the role in the URL.
  useEffect(() => {
    function restoreRole() {
      const role = new URLSearchParams(location.search).get("audience");
      setFilterId(
        audiences(organization).find((group) => group.id === role)?.id ?? "all",
      );
      setIntentKey("");
      setSelectedKey("");
      setShowAll(false);
    }
    window.addEventListener("popstate", restoreRole);
    return () => window.removeEventListener("popstate", restoreRole);
  }, [organization]);

  function resetFilters() {
    setFilterId("all");
    setQuery("");
    setIntentKey("");
    setOnlyFree(false);
    setShowAll(false);
    setSelectedKey("");
    searchRef.current?.focus({ preventScroll: true });
  }

  const filtered = useMemo(() => {
    const q = query.trim();
    if (q) {
      const hits = searchServices(activePerson, q).filter(
        ({ person }) => "planner" in person === organization,
      );
      const seen = new Set<string>();
      const matched: ServiceRow[] = [];
      for (const { person, product } of hits) {
        const key = `${person.id}:${product.href}`;
        if (seen.has(key)) continue;
        seen.add(key);
        if (filterId !== "all" && person.id !== filterId) continue;
        const tag = formatTag(product.href, organization);
        if (onlyFree && tag !== "Free") continue;
        matched.push({
          key,
          person,
          service: product,
          priceOrFormat: tag,
          isFree: tag === "Free",
        });
      }
      return matched;
    }

    return allRows.filter((row) => {
      if (intentKey && row.key !== intentKey) return false;
      if (filterId !== "all" && row.person.id !== filterId) return false;
      if (onlyFree && !row.isFree) return false;
      return true;
    });
  }, [
    allRows,
    activePerson,
    organization,
    filterId,
    query,
    onlyFree,
    intentKey,
  ]);

  const [selectedKey, setSelectedKey] = useState<string>(allRows[0]?.key ?? "");
  const [showAll, setShowAll] = useState(false);

  const visibleRows = showAll ? filtered : filtered.slice(0, 5);
  const activeRow =
    visibleRows.find((r) => r.key === selectedKey) ?? filtered[0] ?? null;

  const quickIntents = organization
    ? [
        {
          label: "Progress cards (HPC)",
          key: "schools:/holistic-progress-card",
        },
        { label: "Teacher workshops", key: "schools:/faculty-development" },
        { label: "Group internships", key: "campus:/internship" },
        { label: "Campus courses", key: "campus:/universities" },
        { label: "Staff training", key: "employer:/staff-upskilling" },
      ]
    : [
        { label: "Choose subjects", key: "school:/assessments" },
        { label: "Career counselling", key: "school:/career-counselling" },
        { label: "Internships", key: "college:/internship" },
        { label: "Free résumé", key: "college:/resume-builder" },
        { label: "Free college finder", key: "college:/university-finder" },
      ];

  function intentActive(key: string) {
    return (
      !!intentKey &&
      intentKey.split(":")[1]?.split("?")[0] === key.split(":")[1]
    );
  }

  function jumpToIntent(intent: (typeof quickIntents)[number]) {
    if (intentActive(intent.key)) {
      setIntentKey("");
      return;
    }
    const path = intent.key.split(":")[1]!;
    const preferred = allRows.find(
      (row) =>
        path !== "/assessments" &&
        row.person.id === filterId &&
        row.service.href.split("?")[0] === path,
    );
    const target = preferred ?? allRows.find((row) => row.key === intent.key);
    if (!target) return;
    setQuery("");
    setShowAll(false);
    setOnlyFree(false);
    setIntentKey(target.key);
    setFilterId(target.person.id);
    setSelectedKey(target.key);
    if (activePerson.id !== target.person.id) onSelectAudience(target.person);
  }

  return (
    <div
      id="full-service-finder"
      className={`wl-app-window ${organization ? "wl-window-org" : "wl-window-ind"}`}
      role="region"
      aria-label={
        organization
          ? "Organization program finder"
          : "Individual service finder"
      }
    >
      {/* Purposeful Dashboard Header */}
      <div className="wl-app-chrome">
        <div className="wl-app-chrome-left">
          <span className="wl-app-title">
            {organization ? "Program Finder" : "Service Finder"}
          </span>
          <div
            className="wl-app-workspace-pill"
            role="group"
            aria-label={organization ? "Organization type" : "Learner stage"}
          >
            <button
              type="button"
              aria-pressed={filterId === "all"}
              className={filterId === "all" ? "is-active" : ""}
              onClick={() => {
                setIntentKey("");
                setFilterId("all");
                setShowAll(false);
              }}
            >
              All
            </button>
            {groups.map((g) => (
              <button
                key={g.id}
                type="button"
                aria-pressed={filterId === g.id}
                className={filterId === g.id ? "is-active" : ""}
                onClick={() => {
                  setIntentKey("");
                  setFilterId(g.id);
                  setShowAll(false);
                  onSelectAudience(g);
                }}
              >
                {audienceMeta[g.id]?.short ?? g.nav}
              </button>
            ))}
          </div>
        </div>
        <div className="wl-app-chrome-right">
          <Link className="wl-chrome-btn" href={enquiryFor(activePerson)}>
            {organization ? "Plan a program" : "Talk to a mentor"}
          </Link>
        </div>
      </div>

      {/* Search + 1-Click Goal Strip */}
      <div className="wl-app-toolbar">
        <div className="wl-search-box">
          <Search size={15} aria-hidden="true" />
          <input
            ref={searchRef}
            type="search"
            value={query}
            onChange={(e) => {
              setIntentKey("");
              setSelectedKey("");
              setQuery(e.target.value);
              setShowAll(!!e.target.value.trim());
            }}
            onKeyDown={(e) => {
              if (
                e.key === "Enter" &&
                query.trim() &&
                activeRow &&
                !e.nativeEvent.isComposing
              ) {
                remember(activeRow.person);
                location.assign(
                  siteBase() +
                    aboutService(activeRow.person, activeRow.service.href),
                );
              }
            }}
            placeholder={organization ? "Search programs" : "Search services"}
            aria-label="Search TalentGro services"
          />
          {query && (
            <button
              type="button"
              className="wl-clear-btn"
              aria-label="Clear search"
              onClick={() => {
                setQuery("");
                setShowAll(false);
                searchRef.current?.focus();
              }}
            >
              <X size={13} aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="wl-intent-chips" aria-label="Quick filters">
          {quickIntents.map((intent) => (
            <button
              key={intent.key}
              type="button"
              aria-pressed={intentActive(intent.key)}
              className={intentActive(intent.key) ? "is-active" : ""}
              onClick={() => jumpToIntent(intent)}
            >
              {intent.label}
            </button>
          ))}
          {!organization && (
            <button
              type="button"
              className={`wl-free-chip ${onlyFree ? "is-active" : ""}`}
              aria-pressed={onlyFree}
              onClick={() => {
                setIntentKey("");
                setOnlyFree((v) => !v);
              }}
            >
              <CheckCircle2 size={12} aria-hidden="true" />
              Free only
            </button>
          )}
        </div>
      </div>

      <div className="wl-result-info">
        <span role="status">
          {visibleRows.length < filtered.length
            ? `Showing ${visibleRows.length} of `
            : ""}
          {filtered.length} {filtered.length === 1 ? "service" : "services"}
        </span>
        {(query || onlyFree || intentKey || filterId !== "all") && (
          <button type="button" onClick={resetFilters}>
            Clear filters
          </button>
        )}
      </div>
      <div className="wl-table-wrap">
        <table className="wl-table">
          <thead>
            <tr>
              <th scope="col">Service</th>
              <th scope="col">{organization ? "For" : "Stage"}</th>
              <th scope="col">Purpose</th>
              <th scope="col">Details</th>
            </tr>
          </thead>
          <tbody>
            {visibleRows.length === 0 ? (
              <tr>
                <td colSpan={4} className="wl-empty-cell">
                  {query.trim()
                    ? `No results for “${query.trim()}”.`
                    : "No services match these filters."}{" "}
                  {filterId !== "all" || onlyFree ? (
                    <button
                      type="button"
                      className="wl-inline-reset"
                      onClick={() => {
                        setFilterId("all");
                        setOnlyFree(false);
                        setIntentKey("");
                      }}
                    >
                      Search all{" "}
                      {organization ? "organizations" : "learner groups"}
                    </button>
                  ) : (
                    <Link
                      className="wl-inline-reset"
                      href={enquiryFor(activePerson)}
                    >
                      Ask TalentGro
                    </Link>
                  )}
                </td>
              </tr>
            ) : (
              visibleRows.map((row) => {
                const selected = activeRow?.key === row.key;
                const statusText = accessLabel(row.person, row.service);
                const meta = audienceMeta[row.person.id]!;
                return (
                  <tr
                    key={row.key}
                    className={selected ? "is-selected" : ""}
                    onClick={() => setSelectedKey(row.key)}
                  >
                    <td className="wl-cell-service">
                      <span className="wl-custom-icon-box">
                        <ServiceSvgIcon href={row.service.href} size={20} />
                      </span>
                      <Link
                        href={aboutService(row.person, row.service.href)}
                        onClick={() => remember(row.person)}
                      >
                        {row.service.name}
                      </Link>
                    </td>
                    <td>
                      <span
                        className="wl-pill-tag"
                        style={{
                          color: meta.color,
                          backgroundColor: meta.bg,
                        }}
                      >
                        {meta.badge}
                      </span>
                    </td>
                    <td className="wl-cell-goal">{row.service.goal}</td>
                    <td className="wl-cell-action">
                      <span
                        className={`wl-status-tag ${
                          statusText === "Available now"
                            ? "is-live"
                            : statusText === "Available for groups"
                              ? "is-group"
                              : "is-enquiry"
                        }`}
                      >
                        {statusText}
                      </span>
                      <Link
                        href={aboutService(row.person, row.service.href)}
                        onClick={() => remember(row.person)}
                        aria-label={`Open ${row.service.name}`}
                      >
                        Open <ArrowUpRight size={14} aria-hidden="true" />
                      </Link>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Selected Service Instant Action Bar */}
      <div className="wl-app-footer">
        {activeRow ? (
          <div className="wl-selected-summary" aria-live="polite">
            <div className="wl-selected-copy">
              <strong>{activeRow.service.name}</strong>{" "}
              <span>— {activeRow.service.details}</span>
            </div>
            <div className="wl-selected-actions">
              <Link
                className="wl-mini-cta"
                href={aboutService(activeRow.person, activeRow.service.href)}
                onClick={() => remember(activeRow.person)}
              >
                {activeRow.service.action}{" "}
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
              {onQuickFinish ? (
                <button
                  type="button"
                  className="wl-mini-secondary"
                  onClick={() =>
                    onQuickFinish(activeRow.person, activeRow.service)
                  }
                >
                  Quick enquire
                </button>
              ) : (
                <Link
                  className="wl-mini-secondary"
                  href={enquiryFor(activeRow.person, activeRow.service.name)}
                >
                  Enquire
                </Link>
              )}
            </div>
          </div>
        ) : null}

        {filtered.length > 5 && (
          <button
            type="button"
            className="wl-show-more"
            aria-expanded={showAll}
            onClick={() => setShowAll((s) => !s)}
          >
            {showAll
              ? "Show fewer"
              : `View all ${filtered.length} ${organization ? "organization" : "learner"} services`}
          </button>
        )}
      </div>
    </div>
  );
}

/**
 * Simplified Navbar Service Mega-Menu with custom SVG icons.
 */
export function NavServiceMenu({
  organization,
  activePerson,
  onOpenSearch,
  open: controlledOpen,
  onOpenChange,
}: {
  organization: boolean;
  activePerson: Person;
  onOpenSearch: () => void;
  open?: boolean;
  onOpenChange?: (next: boolean) => void;
}) {
  const [internalOpen, setInternalOpen] = useState(false);
  const open = controlledOpen ?? internalOpen;
  const setOpen = (next: boolean | ((prev: boolean) => boolean)) => {
    const resolved = typeof next === "function" ? next(open) : next;
    if (onOpenChange) onOpenChange(resolved);
    else setInternalOpen(resolved);
  };
  const ref = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setOpen(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [organization]);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const groups = audiences(organization);

  return (
    <div className="wl-mega-wrap" ref={ref}>
      <button
        ref={triggerRef}
        type="button"
        className={`wl-mega-trigger ${open ? "is-open" : ""}`}
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((o) => !o)}
      >
        <span>Services</span>
        <ChevronDown size={14} aria-hidden="true" />
      </button>

      <div
        data-open={open}
        inert={!open}
        className={`wl-mega-panel ${organization ? "wl-mega-org" : "wl-mega-ind"}`}
        role="region"
        aria-label={
          organization ? "Organization services" : "Individual services"
        }
      >
        <div className="wl-mega-inner">
          <Tabs
            key={activePerson.id}
            orientation="vertical"
            defaultValue={activePerson.id}
            className="wl-service-browser"
          >
            <TabsList
              className="wl-service-groups"
              aria-label={organization ? "Organization type" : "Career stage"}
            >
              <span className="wl-mega-col-label" aria-hidden="true">
                {organization ? "Organization" : "Learner stage"}
              </span>
              {groups.map((group) => (
                <TabsTab key={group.id} value={group.id}>
                  <GroupSvgIcon id={group.id} />
                  <span>{group.nav}</span>
                  <span className="wl-mega-count">{services(group).length}</span>
                </TabsTab>
              ))}
            </TabsList>
            {groups.map((group) => (
              <TabsPanel
                key={group.id}
                value={group.id}
                className="wl-group-services"
              >
                {services(group).map((service) => (
                  <Link
                    key={service.href}
                    href={aboutService(group, service.href)}
                    onClick={() => {
                      remember(group);
                      setOpen(false);
                    }}
                  >
                    <span className="wl-mega-item-icon">
                      <ServiceSvgIcon href={service.href} size={16} />
                    </span>
                    <span className="wl-mega-item-name">{service.name}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </Link>
                ))}
                <Link
                  className="wl-group-all"
                  href={homeFor(group) + "#our-solutions"}
                  onClick={() => {
                    remember(group);
                    setOpen(false);
                  }}
                >
                  View all for {group.nav.toLowerCase()}{" "}
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </TabsPanel>
            ))}
          </Tabs>
          <button
            type="button"
            className="wl-mega-search-btn"
            onClick={() => {
              setOpen(false);
              onOpenSearch();
            }}
          >
            <Search size={15} aria-hidden="true" />
            <span>Search all {organization ? "programs" : "services"}</span>
            <kbd>⌘K</kbd>
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * Instant keyboard-triggered service search modal (⌘K / /).
 */
export function ServiceCommandModal({
  open,
  onClose: finish,
  source,
  activePerson,
  instant = false,
}: {
  open: boolean;
  onClose: () => void;
  source: PanelSource | null;
  activePerson: Person;
  instant?: boolean;
}) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const pointerSelection = useRef(false);
  const { overlay, present, state, instant: isInstant, onClose } =
    usePanelMotion(open, source, finish, instant);

  const organization = "planner" in activePerson;
  const items = useMemo(() => {
    const q = query.trim();
    if (q) {
      return searchServices(activePerson, q)
        .filter(({ person }) => "planner" in person === organization)
        .slice(0, 12);
    }
    const defaults: {
      person: Person;
      product: ReturnType<typeof services>[number];
    }[] = [];
    for (const p of [
      activePerson,
      ...audiences(organization).filter((x) => x.id !== activePerson.id),
    ]) {
      for (const s of services(p).slice(0, 2)) {
        defaults.push({ person: p, product: s });
      }
    }
    return defaults.slice(0, 10);
  }, [activePerson, organization, query]);

  useEffect(() => {
    if (open) {
      setActiveIndex(0);
      inputRef.current?.focus({ preventScroll: true });
    } else {
      setQuery("");
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (
        e.key === "Escape" ||
        ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k")
      ) {
        e.preventDefault();
        onClose("keyboard");
      } else if (e.target !== inputRef.current || e.isComposing) return;
      else if (e.key === "ArrowDown") {
        e.preventDefault();
        pointerSelection.current = false;
        setActiveIndex((i) => Math.min(i + 1, Math.max(0, items.length - 1)));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        pointerSelection.current = false;
        setActiveIndex((i) => Math.max(i - 1, 0));
      } else if (e.key === "Enter" && items[activeIndex]) {
        const chosen = items[activeIndex]!;
        remember(chosen.person);
        const link = document.querySelector<HTMLAnchorElement>(
          `[data-cmd-index="${activeIndex}"]`,
        );
        if (link) link.click();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, items, activeIndex, onClose]);

  useLayoutEffect(() => {
    const current = inputRef.current
      ?.closest(".wl-cmd-box")
      ?.querySelector<HTMLElement>("[aria-selected=true]");
    if (!current) return;
    const list = current.parentElement;
    if (!list) return;
    if (!activeIndex) list.scrollTop = 0;
    else if (!pointerSelection.current) {
      const bottom = current.offsetTop + current.offsetHeight;
      if (current.offsetTop < list.scrollTop)
        list.scrollTop = current.offsetTop;
      else if (bottom > list.scrollTop + list.clientHeight)
        list.scrollTop = bottom - list.clientHeight;
    }
  }, [activeIndex, open, query]);

  if (!present) return null;

  return (
    <div
      ref={overlay}
      className="wl-cmd-backdrop"
      data-state={state}
      data-instant={isInstant || undefined}
      inert={state === "closing"}
      role="dialog"
      aria-modal="true"
      aria-label="Search TalentGro services"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose("backdrop");
      }}
    >
      <div className="wl-cmd-box">
        <div className="wl-cmd-input-row">
          <Search size={17} aria-hidden="true" />
          <input
            ref={inputRef}
            role="combobox"
            aria-expanded="true"
            aria-controls="service-options"
            aria-activedescendant={
              items[activeIndex] ? `service-option-${activeIndex}` : undefined
            }
            type="search"
            enterKeyHint="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={
              organization
                ? "Search organization programs…"
                : "Search individual services…"
            }
            aria-label={
              organization
                ? "Search organization programs"
                : "Search individual services"
            }
          />
          {query && (
            <button
              type="button"
              className="wl-clear-btn"
              aria-label="Clear search query"
              onClick={() => {
                setQuery("");
                inputRef.current?.focus();
              }}
            >
              <X size={13} aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            className="wl-cmd-esc"
            onClick={() => onClose("button")}
            aria-label="Close search"
          >
            <span>ESC</span>
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <div
          className="wl-cmd-list"
          id="service-options"
          role="listbox"
          aria-label="Search results"
        >
          <div className="wl-cmd-section-label" aria-live="polite">
            {query.trim()
              ? `${items.length} matching ${items.length === 1 ? "service" : "services"}`
              : "Suggested services"}
          </div>
          {items.length === 0 ? (
            <div className="wl-cmd-empty">
              <p>No exact match for “{query}”.</p>
              <Link
                href={enquiryFor(activePerson)}
                onClick={() => onClose("external")}
              >
                Ask TalentGro <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </div>
          ) : (
            items.map(({ person, product }, idx) => {
              const meta = audienceMeta[person.id]!;
              return (
                <Link
                  key={`${person.id}-${product.href}-${idx}`}
                  role="option"
                  aria-selected={idx === activeIndex}
                  id={`service-option-${idx}`}
                  data-cmd-index={idx}
                  className={`wl-cmd-item ${idx === activeIndex ? "is-active" : ""}`}
                  href={aboutService(person, product.href)}
                  onMouseMove={() => {
                    pointerSelection.current = true;
                    setActiveIndex(idx);
                  }}
                  onClick={() => {
                    remember(person);
                    onClose("external");
                  }}
                >
                  <span className="wl-custom-icon-box">
                    <ServiceSvgIcon href={product.href} size={18} />
                  </span>
                  <span className="wl-cmd-text">
                    <strong>{product.name}</strong>
                    <small>{product.goal}</small>
                  </span>
                  <span
                    className="wl-pill-tag"
                    style={{ color: meta.color, backgroundColor: meta.bg }}
                  >
                    {meta.short}
                  </span>
                  <ArrowUpRight
                    size={15}
                    className="wl-cmd-arrow"
                    aria-hidden="true"
                  />
                </Link>
              );
            })
          )}
        </div>

        <div className="wl-cmd-footer">
          <span>
            <kbd>↑</kbd> <kbd>↓</kbd> move · <kbd>↵</kbd> open · <kbd>esc</kbd>{" "}
            close
          </span>
          <Link
            href={enquiryFor(activePerson)}
            onClick={() => onClose("external")}
          >
            Contact team <ArrowUpRight size={13} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
