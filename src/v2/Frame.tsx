import { AudienceSwitch } from "../AudienceSwitch";
import { accessLabel } from "../discovery";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  ChevronDown,
  GraduationCap,
  Mail,
  Menu,
  Search,
  X,
} from "lucide-react";
import { SiteLink as Link } from "../SiteLink";
import {
  aboutService,
  audiences,
  enquiryFor,
  featuredServices,
  homeFor,
  platforms,
  searchServices,
  type Person,
} from "../discovery";
import logo from "../logo.svg";
import { links } from "../content.json";

function Brand({ org = false }: { org?: boolean }) {
  return (
    <Link
      className="m-brand"
      aria-label="TalentGro home"
      href={org ? "/organizations" : "/"}
    >
      <img src={logo} width="20" height="20" alt="" />
      TalentGro
    </Link>
  );
}
const resources = [
  [
    "Guides",
    "Career decisions",
    ["Career counselling", "/docs/career-assessment"],
    ["College internships", "/docs/internship-portfolio"],
    ["Progress cards", "/docs/skill-programs"],
  ],
  [
    "Insights",
    "Study and work",
    ["Choosing a skill", "/blog/choosing-a-course"],
    ["AI for teachers", "/blog/mentor-feedback"],
    ["AI training at work", "/docs/campus-hiring"],
  ],
  [
    "Community",
    "Learn from experience",
    ["Learner stories", "/growth-stories"],
    ["Collaborations", "/collaborations"],
    ["Become a mentor", "/join-as-mentor"],
  ],
  [
    "Company",
    "Get to know TalentGro",
    ["About TalentGro", "/about-us"],
    ["News and media", "/news"],
    ["Gallery", "/gallery"],
  ],
] as const;
function MenuContent({ index }: { index: number }) {
  if (index === 2)
    return resources.map(([name, description, ...items]) => (
      <div key={name}>
        <strong>{name}</strong>
        <p>{description}</p>
        {items.map(([label, href]) => (
          <Link key={href} href={href}>
            {label}
          </Link>
        ))}
      </div>
    ));
  return (
    <>
      {audiences(index === 1).map((person) => (
        <div key={person.id}>
          <Link
            className="m-menuTitle"
            href={homeFor(person) + "#our-solutions"}
          >
            {person.nav} <ArrowUpRight size={13} />
          </Link>
          <p>{person.detail}</p>
          {featuredServices(person)
            .slice(0, 4)
            .map((s) => (
              <Link key={s.href} href={aboutService(person, s.href)}>
                {s.name}
              </Link>
            ))}
          <Link href={homeFor(person) + "#our-solutions"}>
            View all services
          </Link>
        </div>
      ))}
      {index === 0 && (
        <div>
          <strong>Already enrolled?</strong>
          <p>Sign in through your provider</p>
          {platforms.map(([name, , url]) => (
            <a href={url} key={name}>
              {name} <ArrowUpRight size={12} />
            </a>
          ))}
        </div>
      )}
    </>
  );
}
export function Header({
  onSwitch,
  person,
  contact,
}: {
  person: Person;
  contact: string;
  onSwitch?: () => void;
}) {
  const [show, setShow] = useState(() => {
    try {
      return !sessionStorage.getItem("v2:notice");
    } catch {
      return true;
    }
  });
  const [panel, setPanel] = useState(-1);
  const [mobile, setMobile] = useState(false);
  const [query, search] = useState("");
  const [hovering, hover] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const org = "planner" in person;
  const results = searchServices(person, query).filter(
    (result) => "planner" in result.person === org,
  );
  function close() {
    setPanel(-1);
    setMobile(false);
    hover(false);
  }
  useEffect(() => {
    close();
    search("");
  }, [person.id]);
  function openSearch() {
    close();
    dialog.current?.showModal();
  }
  useEffect(() => {
    function outside(e: PointerEvent) {
      if (!ref.current?.contains(e.target as Node)) close();
    }
    function key(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openSearch();
      }
      if (e.key === "Escape" && !dialog.current?.open) {
        const button = ref.current?.querySelector<HTMLButtonElement>(
          ".m-toggle[aria-expanded=true]",
        );
        if (button) {
          setPanel(-1);
          button.focus();
        } else if (mobile) {
          close();
          trigger.current?.focus();
        }
      }
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", key);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", key);
    };
  }, [mobile]);
  function toggle(i: number) {
    setPanel(panel === i && !hovering ? -1 : i);
    hover(false);
  }
  return (
    <>
      {show && onSwitch && (
        <div className="m-notice">
          <div>
            <Link
              href={homeFor(person) + "#walkthrough"}
            >
              <GraduationCap size={16} />
              <span>{person.exampleLink}</span>
            </Link>
            <button
              aria-label="Dismiss announcement"
              onClick={() => {
                setShow(false);
                try {
                  sessionStorage.setItem("v2:notice", "1");
                } catch {}
              }}
            >
              <X size={15} />
            </button>
          </div>
        </div>
      )}
      <div
        className="m-head"
        ref={ref}
        onPointerLeave={() => {
          if (hovering) {
            setPanel(-1);
            hover(false);
          }
        }}
        onBlur={(e) => {
          if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))
            close();
        }}
      >
        <div className="m-nav" role="navigation" aria-label="Main">
          <Brand org={org} />
          <AudienceSwitch organization={org} onSwitch={onSwitch} />
          <div className="m-links" data-open={mobile}>
            {[Number(org), 2].map((i) => (
              <div className="m-slot" key={i}>
                <button
                  className="m-toggle"
                  aria-expanded={panel === i}
                  onPointerEnter={(e) => {
                    if (e.pointerType === "mouse" && !mobile) {
                      hover(true);
                      setPanel(i);
                    }
                  }}
                  onClick={() => toggle(i)}
                >
                  {i === 2 ? "Resources" : "Services"}
                  <ChevronDown size={12} />
                </button>
                {panel === i && (
                  <div
                    className="m-flyout"
                    onPointerEnter={() => hover(!mobile)}
                  >
                    <div className="m-columns">
                      <MenuContent index={i} />
                    </div>
                  </div>
                )}
              </div>
            ))}
            <Link href="/about-us" onPointerEnter={() => setPanel(-1)}>
              About us
            </Link>
            <Link href="/docs" onPointerEnter={() => setPanel(-1)}>
              Guides
            </Link>
            <button className="m-mobileOnly" onClick={openSearch}>
              <Search size={15} /> Search services
            </button>
            <div className="m-mobileOnly">
              {platforms.map(([name, , url]) => (
                <a key={name} href={url}>
                  {name} login <ArrowUpRight size={12} />
                </a>
              ))}
            </div>
          </div>
          <div className="m-right">
            <button
              aria-label="Search services"
              className="m-searchBtn"
              onClick={openSearch}
              onPointerEnter={() => setPanel(-1)}
            >
              <Search size={15} /> Search
            </button>
            <div className="m-login">
              <button
                className="m-btn m-toggle"
                aria-expanded={panel === 3}
                onClick={() => toggle(3)}
              >
                Log in
              </button>
              {panel === 3 && (
                <div className="m-platforms">
                  {platforms.map(([label, desc, url]) => (
                    <a href={url} key={label}>
                      {label}
                      <small>{desc}</small>
                    </a>
                  ))}
                </div>
              )}
            </div>
            <Link className="m-btn m-darkBtn" href={contact}>
              Contact us
            </Link>
            <button
              ref={trigger}
              className="m-btn m-mobileOnly"
              onClick={() => {
                setPanel(-1);
                setMobile(!mobile);
              }}
              aria-expanded={mobile}
              aria-label="Menu"
            >
              {mobile ? <X size={16} /> : <Menu size={16} />}
            </button>
          </div>
        </div>
      </div>
      <dialog
        className="m-search"
        aria-label="Search TalentGro"
        ref={dialog}
        onClick={(e) => {
          if (e.currentTarget === e.target) dialog.current?.close();
        }}
      >
        <div>
          <label>
            <Search size={18} />
            <input
              autoFocus
              type="search"
              aria-label="Search by goal or service"
              value={query}
              onChange={(e) => search(e.target.value)}
              placeholder="Search by goal or service"
            />
            <button
              onClick={() => dialog.current?.close()}
              aria-label="Close search"
            >
              <X size={17} />
            </button>
          </label>
          <div className="m-results">
            {query.trim()
              ? results.map(({ person: p, product: s }) => (
                  <Link key={p.id + s.href} href={aboutService(p, s.href)}>
                    {s.name}
                    <small>
                      {p.nav} · {accessLabel(p, s)}
                    </small>
                  </Link>
                ))
              : audiences(org).map((p) => (
                  <Link key={p.id} href={homeFor(p) + "#our-solutions"}>
                    {p.nav}
                    <small>{p.detail}</small>
                  </Link>
                ))}
            {query.trim() && !results.length && (
              <Link href={contact}>
                No matches. Ask TalentGro for help <ArrowUpRight size={14} />
              </Link>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}

export function Footer() {
  return (
    <div className="m-foot" role="contentinfo">
      <Brand />
      <div>
        <strong>Individuals</strong>
        {audiences(false).map((p) => (
          <Link key={p.id} href={homeFor(p) + "#our-solutions"}>
            {p.nav}
          </Link>
        ))}
        <Link href="/internship?audience=college">Internships</Link>
      </div>
      <div>
        <strong>Organizations</strong>
        {audiences(true).map((p) => (
          <Link key={p.id} href={homeFor(p) + "#our-solutions"}>
            {p.nav}
          </Link>
        ))}
      </div>
      <div>
        <strong>Resources</strong>
        <Link href="/docs">Guides</Link>
        <Link href="/blog">Blog</Link>
        <Link href="/growth-stories">Learner stories</Link>
        <Link href="/join-as-mentor">Become a mentor</Link>
      </div>
      <div>
        <strong>Company</strong>
        <Link href="/about-us">About us</Link>
        <Link href="/collaborations">Collaborations</Link>
        <Link href="/news">News</Link>
        <Link href="/privacy-policy">Privacy policy</Link>
      </div>
      <div className="m-reach">
        <strong>Contact TalentGro</strong>
        <a href={links[1]![1]}>
          <Mail size={15} />
          {links[1]![0]}
        </a>
        <a href={links[0]![1]}>{links[0]![0]}</a>
        <Link href="/contact-us#enquiry">
          Write to us <ArrowUpRight size={13} />
        </Link>
        <a href="/">
          Original site <ArrowUpRight size={13} />
        </a>
      </div>
      <small>© 2026 TalentGro Global Private Limited</small>
    </div>
  );
}
