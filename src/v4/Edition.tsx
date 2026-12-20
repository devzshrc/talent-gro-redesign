import { useGuideSelection } from "../useGuideSelection";
import { FieldNote } from "./FieldNote";
import type { ComponentType } from "react";
import { useEffect, useRef } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  BookOpen,
  BriefcaseBusiness,
  Building2,
  Check,
  ChevronDown,
  Compass,
  FileText,
  Globe2,
  GraduationCap,
  Lightbulb,
  MessagesSquare,
  School,
  Users,
  Landmark,
  Presentation,
  Layers,
  Star,
} from "lucide-react";
import "../index.css";
import { Library } from "../Library";
import { DirectoryPage } from "../Directory";
import { useEditionPage } from "../useEditionPage";
import { SiteLink as Link } from "../SiteLink";
import {
  aboutService,
  accessLabel,
  audiences,
  homeFor,
  services,
  platforms,
  type Person,
} from "../discovery";
import { AudienceSwitch } from "../AudienceSwitch";
import { Guide } from "../v3/Guide";
import { Stories } from "../v3/Stories";
import logo from "../logo.svg";
import "../v3/campus.css";
import "../v3/journal.css";
import "./meadow.css";

export function icon(href: string) {
  if (/counselling/.test(href)) return MessagesSquare;
  if (/university-finder/.test(href)) return Landmark;
  if (/abroad|finder/.test(href)) return Globe2;
  if (/internship|corporate/.test(href)) return BriefcaseBusiness;
  if (/assessment/.test(href)) return Compass;
  if (/startup|founder/.test(href)) return Lightbulb;
  if (/resume|progress/.test(href)) return FileText;
  if (/faculty|leadership/.test(href)) return Presentation;
  if (/college|universit/.test(href)) return GraduationCap;
  if (/school/.test(href)) return School;
  if (/government/.test(href)) return Landmark;
  if (/staff|alumni/.test(href)) return Users;
  return BookOpen;
}

function Navigation({
  switcher,
  contact,
  home,
  person,
}: {
  switcher?: React.ReactNode;
  contact: string;
  home: boolean;
  person: Person;
}) {
  const menu = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const close = (e: Event) => {
      if (menu.current && !menu.current.contains(e.target as Node))
        menu.current.open = false;
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("focusin", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("focusin", close);
    };
  }, []);
  return (
    <div className="v-nav">
      <Link className="v-brand" href="/">
        <img src={logo} alt="" />
        TalentGro
      </Link>
      {switcher}
      <Link
        className="v-wide"
        href={home ? "#our-solutions" : homeFor(person) + "#our-solutions"}
      >
        Programs
      </Link>
      <Link className="v-wide" href={home ? "#fees" : "/pricing"}>
        Pricing
      </Link>
      <details
        ref={menu}
        onKeyDown={(e) => {
          if (e.key === "Escape" && menu.current) {
            menu.current.open = false;
            menu.current.querySelector("summary")?.focus();
          }
        }}
      >
        <summary>
          Explore <ChevronDown size={14} />
        </summary>
        <div
          onClick={() => {
            if (menu.current) menu.current.open = false;
          }}
        >
          <Link href="/">Individuals</Link>
          <Link href="/organizations">Organizations</Link>
          <Link href="/courses">Courses</Link>
          <Link href="/pricing">Pricing</Link>
          <Link href="/about-us">About TalentGro</Link>
          <Link href="/blog">Resources</Link>
          <Link href="/docs">Guides</Link>
          <Link href="/verified-credentials">Credentials</Link>
          <strong>Log in</strong>
          {platforms.map(([name, , url]) => (
            <a href={url} key={name}>
              {name}
              <ArrowUpRight size={14} />
            </a>
          ))}
        </div>
      </details>
      <Link href={contact} className="v-button">
        Contact us
      </Link>
    </div>
  );
}
type Intro = ComponentType<{person: Person; refresh: () => void}>;
function Finder({ person, refresh, Intro }: { Intro?: Intro; person: Person; refresh: () => void }) {
  const org = "planner" in person;
  const list = services(person);
  const [picked, pick] = useGuideSelection("program-" + person.id, list.length);
  const selected = list[picked]!;
  const Mark = icon(selected.href);
  function choose(i: number, shortcut = false) {
    pick(i);
    if (!shortcut && !matchMedia("(max-width:720px)").matches) return;
    if (matchMedia("(max-width:720px)").matches) {
      requestAnimationFrame(() =>
        document
          .getElementById("selected-program")
          ?.scrollIntoView({ block: "nearest" }),
      );
      return;
    }
    document
      .getElementById("our-solutions")
      ?.scrollIntoView({ block: "start" });
  }
  return (
    <>
      {Intro ? <Intro person={person} refresh={refresh} /> : <div className="v-intro">
        <h1>
          {org ? (
            <>
              Practical training for
              <br />
              schools, campuses & teams
            </>
          ) : (
            <>
              Find your career path
              <br />& build the skills for it
            </>
          )}
        </h1>
        <p>
          {org
            ? "Plan workshops for educators, internships for students or skills training for your team."
            : "Explore careers, learn from mentors and put your skills to work through an internship."}
        </p>
        <div className="v-icons">
          {list.map((item, i) => {
            const Icon = icon(item.href);
            return (
              <button
                key={item.href}
                aria-label={item.name}
                data-label={item.name}
                aria-pressed={picked === i}
                aria-controls="selected-program"
                onClick={() => choose(i, true)}
              >
                <Icon size={20} strokeWidth={1.5} />
              </button>
            );
          })}
        </div>
        <a className="v-button" href="#our-solutions">
          Explore programs <ArrowDown size={16} />
        </a>
        <div className="v-context">
          <Star size={15} fill="currentColor" />
          {org
            ? "For educators, institutions and employers"
            : "For students and working professionals"}
        </div>
      </div>}
      <div className="v-finder" id="our-solutions">
        <div>
          <strong>
            <Layers size={17} /> Choose your group
          </strong>
          {audiences(org).map((p) => {
            const Icon = {
              school: School,
              college: GraduationCap,
              professional: BriefcaseBusiness,
              schools: School,
              campus: Landmark,
              employer: Building2,
              government: Landmark,
            }[p.id];
            return (
              <Link
                key={p.id}
                href={homeFor(p) + "#our-solutions"}
                aria-current={person.id === p.id ? "true" : undefined}
                onClick={(e) => {
                  if (
                    e.ctrlKey ||
                    e.metaKey ||
                    e.shiftKey ||
                    e.altKey ||
                    e.button !== 0
                  )
                    return;
                  e.preventDefault();
                  if (person.id === p.id) return;
                  history.pushState(null, "", e.currentTarget.href);
                  refresh();
                }}
              >
                <Icon size={17} />
                {p.nav}
              </Link>
            );
          })}
        </div>
        <div>
          <strong>{Intro ? "Choose a program" : "Programs for " + person.nav.toLowerCase()}</strong>
          {list.map((s, i) => {
            const Icon = icon(s.href);
            return (
              <button
                key={s.href}
                aria-pressed={picked === i}
                onClick={() => choose(i)}
                aria-controls="selected-program"
              >
                <Icon size={17} />
                {s.name}
                <span>{picked === i ? <Check size={15} /> : null}</span>
              </button>
            );
          })}
        </div>
        <div id="selected-program" aria-live="polite">
          <div key={selected.href} className="v-selection">
            <FieldNote mark={Mark} path={selected.href} />
            <small>{accessLabel(person, selected)}</small>
            <h3>{selected.name}</h3>
            <p>{selected.details}</p>
            <Link
              className="v-button"
              href={aboutService(person, selected.href)}
            >
              View details <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

function Fees({ person }: { person: Person }) {
  const org = "planner" in person;
  const offers = org
    ? [
        [
          "School plans",
          "Schools",
          "Compare progress cards, assessments and teacher workshops.",
          "/schools?audience=schools",
        ],
        [
          "Campus programs",
          "Colleges",
          "Discuss internships and skills training for your students.",
          "/colleges?audience=campus",
        ],
        [
          "Team training",
          "Employers",
          "Explore staff training and leadership coaching.",
          "/corporates?audience=employer",
        ],
      ]
    : [
        [
          "TG Career SPACE",
          "₹2,400",
          "Explore strengths, personality and career interests. Aptitude covers Classes 6–12.",
          aboutService(person, "/assessments"),
        ],
        [
          "Career Counselling",
          "₹5,500",
          "Includes TG Career SPACE and a 45-minute video call with a counsellor.",
          aboutService(
            person,
            person.id === "professional"
              ? "/career-counselling?for=professionals"
              : "/career-counselling",
          ),
        ],
        [
          "Counselling add-on",
          "₹3,100",
          "Already have TG Career SPACE? Discuss your reports in a 45-minute video call.",
          aboutService(
            person,
            person.id === "professional"
              ? "/career-counselling?for=professionals"
              : "/career-counselling",
          ),
        ],
      ];
  return (
    <div id="fees">
      <h2>{org ? "Plan your program" : "Assessment and counselling fees"}</h2>
      <div className="v-plans">
        {offers.map(([name, price, copy, href], i) => {
          const Icon = [Compass, MessagesSquare, Users][i]!;
          return (
            <div key={name}>
              <strong>
                <Icon size={19} />
                {name}
              </strong>
              <h3>{price}</h3>
              <small>
                {org ? "Contact TalentGro for pricing" : "Plus GST"}
              </small>
              <p>{copy}</p>
              <Link href={href}>
                View details <ArrowUpRight size={16} />
              </Link>
            </div>
          );
        })}
      </div>
      <Link href="/pricing">
        See pricing information <ArrowUpRight size={16} />
      </Link>
    </div>
  );
}

export function Edition({ Intro }: { Intro?: Intro }) {
  const { person, home, library, refresh, contact, entry, requested } =
    useEditionPage();
  const org = "planner" in person;
  const nav = <Navigation switcher={Intro && home && <AudienceSwitch organization={org} onSwitch={() => refresh()} />} home={home} contact={contact} person={person} />;
  return (
    <div className="tg3 meadow" data-org={org}>
      {home ? (
        <main className="v-home">
          <div className="v-field">
            {nav}
            {!Intro && <AudienceSwitch organization={org} onSwitch={() => refresh()} />}
            <Finder Intro={Intro} person={person} key={person.id} refresh={refresh} />
          </div>
          <div className="tg-guide tg-bound">
            <Guide person={person} key={person.id} walkOnly />
            <Stories key={"story" + person.id} person={person} pair />
          </div>
          <Fees person={person} />
        </main>
      ) : (
        <div className="v-page">
          {nav}
          {!library && <AudienceSwitch organization={org} />}
          {library ? (
            <Library />
          ) : entry ? (
            <DirectoryPage
              entry={entry}
              audience={requested}
              illustration={
                <FieldNote mark={icon(entry.path)} path={entry.path} />
              }
            />
          ) : (
            <Link href="/">Return home</Link>
          )}
        </div>
      )}
      <div className="v-foot">
        <div className="v-close">
          <h2>
            {home ? (
              <>
                {person.closingStart} {person.highlight}
                {person.closingEnd === "?" ? "?" : " " + person.closingEnd}
              </>
            ) : (
              "Talk to TalentGro"
            )}
          </h2>
          {home && <p>{person.closingCopy}</p>}
          <Link className="v-button" href={contact}>
            Get in touch <ArrowUpRight size={16} />
          </Link>
        </div>
        <div className="v-directory">
          <Link href="/" className="v-brand">
            <img src={logo} alt="" />
            TalentGro
          </Link>
          <div>
            <strong>Company</strong>
            <Link href="/about-us">About</Link>
            <Link href="/collaborations">Collaborations</Link>
            <Link href="/contact-us">Contact</Link>
          </div>
          <div>
            <strong>Resources</strong>
            <Link href="/blog">Blog</Link>
            <Link href="/docs">Guides</Link>
            <Link href="/pricing">Pricing</Link>
          </div>
          <div>
            <strong>Legal</strong>
            <Link href="/privacy-policy">Privacy</Link>
            <Link href="/terms-and-conditions">Terms</Link>
            <Link href="/refund-policy">Refunds</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
