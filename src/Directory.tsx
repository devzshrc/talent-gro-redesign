import { ProgramDetails } from "./ProgramDetails";
import { ServiceIllustration, sceneFor } from "./SolutionScenes";
import { decisionFor, draftFor, draftQuestion } from "./nextStep";
import "./nextStep.css";
import { ProgramArt } from "./EditionArt";
import { SiteLink, siteBase } from "./SiteLink";
import {
  type Person,
  accessLabel,
  orgPaths,
  searchable,
  services,
  current,
  remember,
  aboutService,
  enquiryFor,
  homeFor,
  people,
} from "./discovery";
import { serviceBrief, exampleFor, suggestedQuestion } from "./serviceBrief";
import { serviceName } from "./v3/serviceName";
import { MorphLabel } from "./MorphLabel";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronRight,
  Plus,
  Search,
  X,
  Play,
} from "lucide-react";
import { Friend } from "./Friend";
import {
  accents,
  individualArt,
  organizationArt,
  partnership,
  reading,
  writing,
} from "./ink";
import directory from "./directory.json";
import { press } from "./press";
import "./directory.css";

type Part = { name: string; id?: string; items: string[][] };
type Entry = {
  title: string;
  path: string;
  intro: string;
  legal: boolean;
  parts: Part[];
  modules: string[][];
  faq: string[][];
  images: string[][];
  links: Record<string, string | undefined>;
};
export const entries: Entry[] = directory;
const byPath = new Map(entries.map((p) => [p.path, p]));
export const institutions = [
  ...orgPaths,
  "/schools",
  "/colleges",
  "/universities",
  "/corporates",
  "/government",
  "/collaborations",
];
const courses = entries.filter((p) => p.path.startsWith("/courses/"));
// TalentGro redirects older city pages to these four areas or to online guidance.
export const cities = ["chandigarh", "mohali", "panchkula", "zirakpur"].map(
  city => byPath.get("/career-counselling-in-" + city)!,
);
const art: Record<string, string | undefined> = Object.fromEntries(
  [
    [
      "/schools",
      "/colleges",
      "/universities",
      "/internship/campus-partner",
      "/tools",
      "/corporates",
      "/alumni-network",
    ].map((p, i) => [p, organizationArt[i]]),
    [
      "/assessments",
      "/career-counselling",
      "/courses",
      "/verified-credentials",
      "/resume-builder",
      "/internship",
    ].map((p, i) => [p, individualArt[i]]),
  ].flat(),
);
const names: Record<string, string> = {
  "/career-counselling": "Career counselling",
  "/courses": "All courses",
  "/internship": "Internships",
  "/assessments": "TG Career SPACE",
  "/portfolio": "Talent Portfolio Builder",
  "/students": "Student guidance",
  "/strength-finder": "Strength Finder",
  "/career-audit": "Career Finder",
  "/internship/campus-partner": "Campus coordination",
  "/organizations": "Organization programs",
  "/contact-us": "Contact us",
  "/tools": "Career tools",
  "/reviews": "Reviews",
  "/join-as-mentor": "Join as a mentor",
  "/schools": "Schools",
  "/colleges": "Colleges",
  "/universities": "Universities",
  "/gallery": "Gallery",
  "/government": "Government",
  "/corporates": "Corporate training",
  "/collaborations": "Collaborations",
  "/trust-centre#report-a-problem": "Report a problem",
};
export function Drawing({ path }: { path: string }) {
  if (siteBase()) return <div className="localSketch"><ProgramArt href={path} /></div>;
  if (sceneFor(path)) return <div className="localSketch"><ServiceIllustration href={path} /></div>;
  const choices: [RegExp, string | undefined][] = [
    [/counselling/, individualArt[1]],
    [/study-abroad/, individualArt[3]],
    [/courses$/, individualArt[2]],
    [/jobs|resume/, organizationArt[6]],
    [/faculty-development/, organizationArt[5]],
    [/automation/, organizationArt[4]],
    [/marketing|mentor/, organizationArt[5]],
    [/founder|startup/, organizationArt[3]],
    [/communication|contact|news/, writing],
    [/assessment|finder|audit/, individualArt[0]],
    [/about|collaborations/, partnership],
    [/gallery|government/, organizationArt[2]],
    [/growth-stories|reviews/, individualArt[5]],
  ];
  const src =
    art[path] ??
    choices.find(([pattern]) => pattern.test(path))?.[1] ??
    reading;
  const accent = accents.get(src);
  return (
    <div className="localSketch">
      <span className="inkScene">
        <img src={src} alt="" />
        {accent && <img src={src} alt="" style={{ clipPath: accent }} />}
      </span>
    </div>
  );
}
function Media({ path }: { path: string }) {
  const categories =
    path === "/gallery"
      ? ["School", "College", "Corporate", "Internship", "MoUs & Alliances"]
      : [
          path === "/news"
            ? "Press"
            : path === "/growth-stories"
              ? "Feedback"
              : "MoUs & Alliances",
        ];
  const [category, choose] = useState(() => {
    const requested = new URLSearchParams(location.search).get("category");
    return categories.find((name) => name === requested) ?? categories[0];
  });
  const photos = press.filter(([type]) => type === category);
  const [index, show] = useState(0),
    modal = useRef<HTMLDialogElement>(null);
  const step = (d: number) =>
    show((i) => (i + d + photos.length) % photos.length);
  return (
    <div className="localMedia">
      {categories.length > 1 && (
        <div className="localFilters">
          {categories.map((x) => (
            <button
              key={x}
              aria-pressed={x === category}
              onClick={() => {
                const url = new URL(location.href);
                url.searchParams.set("category", x);
                history.replaceState(history.state, "", url);
                choose(x);
                show(0);
              }}
            >
              {x}
            </button>
          ))}
        </div>
      )}
      <div className="photoWall">
        {photos.map(([, src, alt], i) => (
          <button
            key={src}
            onClick={() => {
              show(i);
              modal.current?.showModal();
            }}
          >
            <img
              loading="lazy"
              src={src}
              alt={alt || category + " " + (i + 1)}
            />
          </button>
        ))}
      </div>
      <dialog
        className="pressView"
        ref={modal}
        aria-label="Photo viewer"
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        onClick={(e) => {
          if (e.target === modal.current) modal.current.close();
        }}
      >
        <img src={photos[index]?.[1]} alt={photos[index]?.[2]} loading="lazy" />
        <div>
          <button aria-label="Previous photo" onClick={() => step(-1)}>
            ←
          </button>
          <span className="pressCount" aria-live="polite">
            <MorphLabel>{index + 1 + " / " + photos.length}</MorphLabel>
          </span>
          <button aria-label="Next photo" onClick={() => step(1)}>
            →
          </button>
          <button aria-label="Close" onClick={() => modal.current?.close()}>
            <X size={18} />
          </button>
        </div>
      </dialog>
    </div>
  );
}
function Podcast({ episodes }: { episodes: string[][] }) {
  const [id, play] = useState("");
  return (
    <div className="episodeList">
      {episodes.map(([video, name]) => (
        <div key={video}>
          <button
            onClick={() => play(id === video ? "" : video!)}
            aria-expanded={id === video}
          >
            <Play size={18} />
            {name}
          </button>
          {id === video && (
            <iframe
              title={name}
              src={"https://www.youtube-nocookie.com/embed/" + video}
              allowFullScreen
            />
          )}
        </div>
      ))}
    </div>
  );
}
const enquiryHints = {
  school: "Include your class and the study options you want to compare.",
  college: "Mention your degree, year of study and whether your college arranged access.",
  professional: "Describe your current role and a skill you want to practise.",
  schools: "Include the class range, teacher group size and preferred workshop dates.",
  campus: "Include the subject, number of students and semester dates.",
  employer: "Tell us which training program interests you and what your team needs.",
  government: "Describe the proposed program, district and approximate group size.",
};
function Enquiry({ topic, audience }: { topic: string; audience?: keyof typeof enquiryHints }) {
  const [notice, inform] = useState("");
  const email = "contact@talentgroglobal.com";
  const person = people.find(p => p.id === audience);
  const [message, set] = useState(() => {
    if (!person) return "";
    const params = new URLSearchParams(location.search);
    if ("planner" in person) {
      const selected = new Set(params.getAll("program"));
      const programs = services(person).filter(service => selected.has(service.href));
      if (programs.length) {
        const list = programs.map(service => "- " + serviceName(service)).join("\n");
        return "Hello TalentGro,\n\nI’d like to discuss these programs for my organization:\n" + list;
      }
    }
    return draftQuestion(person, topic, params.get("choice")) ?? suggestedQuestion(person, topic);
  });
  return (
    <form
      className="enquire"
      id="enquiry"
      onSubmit={(e) => {
        e.preventDefault();
        if (!message.trim()) {
          inform("Enter a question before opening your draft.");
          return;
        }
        inform("Send the draft in your email app. If it did not open, copy the enquiry below.");
        location.href =
          "mailto:" + email + "?subject=" +
          encodeURIComponent(topic) +
          "&body=" +
          encodeURIComponent(message);
      }}
    >
      <Friend id={3} />
      <h2>Ask TalentGro</h2>
      {topic !== "TalentGro enquiry" && <p>{topic}</p>}
      <label htmlFor="message">Your question</label>
      <p id="enquiryHint">
        {audience ? enquiryHints[audience] : "Tell us which service you want to discuss."}{" "}
        Leave out student records, passwords and identity documents.{" "}
        <SiteLink href="/privacy-policy">Privacy policy</SiteLink>
      </p>
      <textarea
        aria-describedby="enquiryHint"
        id="message"
        required
        maxLength={1200}
        value={message}
        onChange={(e) => { set(e.target.value); inform(""); }}
        placeholder="What would you like to know?"
      />
      <div className="draftActions">
        <button className="btn">
          Open email draft <ArrowUpRight size={16} />
        </button>
        <button type="button" className="btn light" disabled={!message.trim()}
          onClick={async () => {
            try {
              await navigator.clipboard.writeText([email, topic, "", message.trim()].join("\n"));
              inform("Enquiry copied. Paste it into your email app to send it.");
            } catch {
              const field = document.querySelector<HTMLTextAreaElement>("#enquiry textarea");
              field?.focus();
              field?.select();
              inform("Copy the selected message and email it to " + email + ".");
            }
          }}>
          Copy enquiry
        </button>
      </div>
      <p role="status">{notice}</p>
      <p>
        Edit your question here, then send the draft from your email app.{" "}
        Email <SiteLink href={"mailto:" + email}>{email}</SiteLink> or call{" "}
        <SiteLink href="tel:+919888877722">+91 98888 77722</SiteLink>.
      </p>
    </form>
  );
}
function Links({ paths, person }: { paths: string[]; person?: Person }) {
  return (
    <div className="localLinks">
      {paths.map((path) => (
        <SiteLink key={path} href={person && searchable(person).some(s => s.href === path) ? aboutService(person, path) : path}>
          {(path.startsWith("/assessments?audience=")
            ? people.find((a) => path.endsWith("=" + a.id))?.nav
            : undefined) ||
            names[path] ||
            byPath.get(path)?.title ||
            path}
          <ArrowUpRight size={15} />
        </SiteLink>
      ))}
    </div>
  );
}
function Fold({ title, rows }: { title: string; rows: string[][] }) {
  const [open, setOpen] = useState<Set<number>>(() => new Set());
  const all = open.size === rows.length;
  return (
    <div className="localPart answers">
      <div className="foldTitle">
        <h2>{title}</h2>
        <button onClick={() => setOpen(all ? new Set() : new Set(rows.keys()))}>
          <MorphLabel>{all ? "Collapse all" : "Expand all"}</MorphLabel>
        </button>
      </div>
      {rows.map(([q, a], i) => (
        <details
          key={q}
          open={open.has(i)}
          onToggle={(event) => {
            const expanded = event.currentTarget.open;
            setOpen((current) => {
              if (current.has(i) === expanded) return current;
              const next = new Set(current);
              if (expanded) next.add(i);
              else next.delete(i);
              return next;
            });
          }}
        >
          <summary>
            {q}
            <Plus size={18} />
          </summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  );
}
function Policy({ entry }: { entry: Entry }) {
  return (
    <div className="policyLayout">
      <select
        className="policyJump"
        aria-label="Jump to a section"
        value=""
        onChange={event => { location.hash = event.currentTarget.value; }}
      >
        <option value="" disabled>Jump to a section</option>
        {entry.parts.map(part => <option key={part.id} value={part.id}>{part.name}</option>)}
      </select>
      <nav className="pageIndex" aria-label="On this page">
        <b>On this page</b>
        {entry.parts.map((p) => (
          <SiteLink href={"#" + p.id} key={p.id}>
            {p.name}
          </SiteLink>
        ))}
      </nav>
      <div>
        {entry.parts.map((p) => (
          <article id={p.id} className="localPart" key={p.id}>
            <h2>{p.name}</h2>
            <Copy items={p.items} />
          </article>
        ))}
      </div>
    </div>
  );
}
function contactText(text = "") {
  const value = text.match(/^(?:[a-z]+@talentgroglobal\.com|\+91 \d{5} \d{5})/)?.[0];
  if (!value) return text;
  const href = value.includes("@") ? "mailto:" + value : "tel:" + value.replaceAll(" ", "");
  return <><a href={href}>{value}</a>{text.slice(value.length)}</>;
}

function Copy({ items }: { items: string[][] }) {
  return (
    <>
      {items.map(([kind, text], i) =>
        kind === "h3" || kind === "h4" ? (
          <h3 key={i}>{text}</h3>
        ) : (
          <p className={kind === "li" ? "bullet" : ""} key={i}>
            {contactText(text)}
          </p>
        ),
      )}
    </>
  );
}
function Block({ part }: { part: Part }) {
  const start = part.items.findIndex(([k]) => k === "h3");
  const groups = part.items
    .slice(start < 0 ? part.items.length : start)
    .reduce<string[][][]>((a, item) => {
      if (item[0] === "h3") a.push([]);
      a.at(-1)!.push(item);
      return a;
    }, []);
  return (
    <article className="localPart">
      <h2>{part.name}</h2>
      <Copy items={start < 0 ? part.items : part.items.slice(0, start)} />
      {groups.length > 0 && (
        <div className="featureList">
          {groups.map((items, i) => (
            <div key={i}>
              <Friend id={i % 6} />
              <Copy items={items} />
            </div>
          ))}
        </div>
      )}
    </article>
  );
}
function Catalog({ list }: { list: Entry[] }) {
  const [q, set] = useState("");
  const matches = list.filter((e) =>
    e.title.toLowerCase().includes(q.trim().toLowerCase()),
  );
  return (
    <>
      <label className="directorySearch">
        <Search size={18} />
        <input
          type="search"
          placeholder="Search courses"
          aria-label="Search courses"
          value={q}
          onChange={(e) => set(e.target.value)}
        />
      </label>
      <div className="courseList">
        {matches.map((p) => (
          <SiteLink href={p.path} key={p.path}>
            <Drawing path={p.path} />
            <h3>{p.title}</h3>
            <p>{p.intro}</p>
            <b>
              View {p.modules.length} modules <ArrowRight size={16} />
            </b>
          </SiteLink>
        ))}
      </div>
      {!matches.length && (
        <button onClick={() => set("")}>No courses found. Clear search</button>
      )}
    </>
  );
}
const destinations: Record<string, string[]> = {
  "/schools": ["/assessments", "/career-counselling", "/collaborations"],
  "/colleges": ["/courses", "/internship", "/collaborations"],
  "/universities": ["/courses", "/internship", "/collaborations"],
  "/corporates": ["/courses", "/alumni-network", "/collaborations"],
  "/government": ["/collaborations", "/verified-credentials"],
  "/strength-finder": [
    "/assessments",
    "/personality-assessment",
    "/career-counselling",
  ],
  "/personality-assessment": ["/strength-finder", "/career-counselling"],
  "/students": ["/assessments", "/courses", "/internship", "/tools"],
  "/career-audit": [
    "/strength-finder",
    "/personality-assessment",
    "/career-counselling",
  ],
  "/tools": ["/strength-finder", "/resume-builder", "/collaborations"],
  "/internship": ["/internship/campus-partner", "/growth-stories"],
  "/pricing": ["/career-counselling", "/courses", "/internship"],
  "/about-us": ["/verified-credentials", "/collaborations", "/gallery"],
  "/career-counselling": ["/career-counselling?for=professionals", "/pricing"],
  "/join-as-mentor": ["/courses", "/internship"],
  "/contact-us": ["/complaints-and-grievances", "/privacy-policy"],
};
export function DirectoryPage({ entry: p, audience: requested, illustration, serviceTitle }: { entry: Entry; serviceTitle?: string; illustration?: React.ReactNode; audience?: Person }) {
  const path = p.path,
    org = requested ? "planner" in requested : institutions.includes(path),
    course = path.startsWith("/courses/");
  const person = requested ?? current(org);
  const product = searchable(person).find((s) => s.href === path);
  const brief = product && serviceBrief(person, product);
  const decision = product && decisionFor(person,path);
  const [chosen,setChosen]=useState<number | null>(null);
  const answer=chosen===null?undefined:decision?.options[chosen];
  const enquiry=answer && product && chosen!==null?draftFor(person,product.name,chosen):enquiryFor(person, product?.name ?? p.title);
  const media = [
    "/gallery",
    "/news",
    "/growth-stories",
    "/collaborations",
  ].includes(path);
  const [filter, search] = useState("");
  const cards = [
    "/reviews",
    "/growth-stories",
    "/alumni-network",
    "/pricing",
    "/contact-us",
  ].includes(path);
  const parts = p.parts
    .filter((a) =>
      [a.name, ...a.items.map((item) => item[1])]
        .join(" ")
        .toLowerCase()
        .includes(filter.trim().toLowerCase()),
    );
  const links = destinations[path] || [
    ...new Set(
      Object.values(p.links).filter(
        (s): s is string => !!s && s.startsWith("/") && s !== path,
      ),
    ),
  ];
  const contact = path === "/contact-us";
  const audienceLinks: Record<string, string[]> = {
    "/school-courses": [
      "/courses/future-founder",
    ],
    "/college-courses": [
      "/courses/ai-and-automation",
      "/courses/digital-marketing",
      "/courses/sales-and-marketing",
      "/courses/master-communication",
      "/courses/startup-launchpad",
    ],
    "/professional-courses": ["/courses/ai-and-automation", "/courses/digital-marketing", "/courses/sales-and-marketing", "/courses/master-communication", "/courses/startup-launchpad", "/resume-builder"],
    "/assessments": ["/pricing", person.id === "professional" ? "/career-counselling?for=professionals" : "/career-counselling"],
    "/schools": ["/holistic-progress-card", "/faculty-development", "/group-assessments"],
    "/colleges": ["/universities", "/internship", "/faculty-development", "/alumni-network"],
    "/corporates": ["/leadership-training", "/staff-upskilling"],
    "/study-abroad": ["/university-finder", "/career-counselling"],
    "/university-finder": ["/study-abroad", "/career-counselling"],
    "/resume-builder": ["/courses", "/career-counselling"],
  };
  const related = (audienceLinks[path] ?? links).filter(link => !(product && link === "/contact-us"));
  const official = product?.status === "Available now" ? product : undefined;
  const syllabus = p.links["Published course details"];
  useEffect(() => {
    if (new URLSearchParams(location.search).has("audience")) remember(person);
    document.title = (serviceTitle ?? product?.name ?? p.title) + " | TalentGro Global";
    if (location.hash)
      document
        .getElementById(location.hash.slice(1))
        ?.scrollIntoView({ behavior: "instant" });
  }, [p, person, serviceTitle]);
  return (
    <main className="directory">
      <div className="localHero">
        {serviceTitle && <div className="sky-clouds" aria-hidden="true" />}
        <div>
          <SiteLink href={homeFor(person)}>TalentGro</SiteLink> <ChevronRight size={14} />{" "}
          {product || (contact && requested) ? (
            <SiteLink href={homeFor(person) + "#our-solutions"}>{person.nav}</SiteLink>
          ) : course ? (
            <SiteLink href="/courses">Courses</SiteLink>
          ) : p.legal ? (
            "Legal & privacy"
          ) : org ? (
            "Organizations"
          ) : (
            names[path] || "Resources"
          )}
          <h1>{serviceTitle ?? product?.name ?? p.title}</h1>
          {product && <span className="serviceState" data-live={product.status==="Available now"}>{accessLabel(person,product)}</span>}
          <p>{brief?.[0] ?? p.intro}</p>
          {!p.legal && (
            <div className="actions">
              <SiteLink className="btn" href={official?.source ?? syllabus ?? (contact ? "#enquiry" : path === "/courses" ? "#content" : enquiry)}>
                {official?.action ?? (syllabus ? "View the full syllabus" : contact ? "Write to us" : path === "/courses" ? "Browse courses" : "Contact TalentGro")}
                <ArrowRight size={16} />
              </SiteLink>
              {(official || syllabus) && <SiteLink className="serviceExample" href={enquiry}>Ask TalentGro</SiteLink>}
              {path === "/verified-credentials" && <a className="serviceExample" href="https://talentg.io/verified-credentials">View the certificates <ArrowUpRight size={15} /></a>}
              {path === "/pricing" && <a className="serviceExample" href="https://talentg.io/pricing">Check current prices <ArrowUpRight size={15} /></a>}
              {!official && path === "/alumni-network" && <a className="serviceExample" href="https://talentg.io/alumni-network">Browse all alumni <ArrowUpRight size={15} /></a>}
              {!serviceTitle && brief?.[2] && (
                <SiteLink className="serviceExample" href={exampleFor(person)}>
                  {brief[2]} <ArrowRight size={15} aria-hidden="true" />
                </SiteLink>
              )}
              {p.links["Counselling location"] ? (
                <a className="serviceExample" href={p.links["Counselling location"]}>View session details <ArrowUpRight size={15} /></a>
              ) : path.includes("career-counselling") && (
                <SiteLink className="btn light" href="#cities">
                  Check locations
                </SiteLink>
              )}
            </div>
          )}
        </div>
        {illustration ?? <Drawing path={path} />}
      </div>
      <div id="content">
        {p.legal ? (
          <Policy entry={p} />
        ) : (
          <>
            <ProgramDetails path={path} person={person} />
            {decision && (
              <section className="decision" aria-labelledby="decision-title">
                <div>
                  <h2 id="decision-title">{decision.prompt}</h2>
                  <div role="group" aria-labelledby="decision-title">
                    {decision.options.map(({label},i)=><button key={label} type="button" aria-pressed={chosen===i} onClick={()=>setChosen(i===chosen?null:i)}>{label}</button>)}
                  </div>
                </div>
                <div className="decisionAdvice" aria-live="polite">
                  {answer ? <>
                    <h3>{answer.title}</h3>
                    <p>{answer.advice}</p>
                    <SiteLink href={enquiry}>Draft my question <ArrowRight size={15}/></SiteLink>
                  </> : <>
                    <h3>{decision.heading}</h3>
                    <p>{decision.hint}</p>
                  </>}
                </div>
              </section>
            )}
            {path === "/assessments" && (
              <Links
                paths={people
                  .slice(0, 3)
                  .map((a) => aboutService(a, "/assessments"))}
              />
            )}
            {contact && (
              <Enquiry
                audience={requested?.id}
                topic={
                  new URLSearchParams(location.search)
                    .get("topic")
                    ?.replace(/[\r\n]+/g, " ").trim().slice(0, 120) || "TalentGro enquiry"
                }
              />
            )}
            {path === "/courses" && <Catalog list={courses} />}
            {path === "/podcast" && <Podcast episodes={p.images} />}
            {media && <Media path={path} />}
            {path === "/alumni-network" && (
              <label className="directorySearch">
                <Search size={18} />
                <input
                  type="search"
                  placeholder="Search by name or location"
                  aria-label="Search alumni"
                  value={filter}
                  onChange={(e) => search(e.target.value)}
                />
              </label>
            )}
            {path === "/internship" ? (
              <>
                <div className="localPart subjectList">
                  <h2>Internship subjects</h2>
                  {parts.filter(part => !part.items.some(([kind]) => kind === "h3")).map(part => (
                    <details key={part.name}>
                      <summary>{part.name} <Plus size={18} aria-hidden="true" /></summary>
                      <Copy items={part.items} />
                    </details>
                  ))}
                </div>
                <aside className="campusSource">
                  <strong>Where can I work?</strong>
                  <p>TalentGro lists online, hybrid and in-person internships. The office is in Zirakpur, Punjab. Confirm your college’s requirements before you choose.</p>
                  <a href="https://talentg.io/online-internship">Compare internship formats <ArrowUpRight size={15} aria-hidden="true"/></a>
                  <a href="https://talentg.io/internship">Check internship details <ArrowUpRight size={15} aria-hidden="true"/></a>
                </aside>
                {parts.filter(part => part.items.some(([kind]) => kind === "h3")).map(part => (
                  <Block key={part.name} part={part} />
                ))}
              </>
            ) : cards ? (
              <div className="recordGrid">
                {parts.map((a, i) => (
                  <article key={a.name}>
                    <Friend id={i % 6} />
                    <h3>{a.name}</h3>
                    <Copy items={a.items} />
                    {path === "/verified-credentials" && <a className="serviceExample" href="https://talentg.io/verified-credentials">View the certificates <ArrowUpRight size={15} /></a>}
              {path === "/pricing" && <SiteLink href={links[i]}>View {a.name.toLowerCase()} →</SiteLink>}
                  </article>
                ))}
                {!parts.length && (
                  <button onClick={() => search("")}>
                    No matches. Clear search
                  </button>
                )}
              </div>
            ) : (
              parts.map((a, i) => <Block key={i} part={a} />)
            )}
            {!!p.modules.length && (
              <Fold title="Course modules" rows={p.modules} />
            )}
            {!!p.faq.length && (
              <Fold title="Frequently asked questions" rows={p.faq} />
            )}
            {path.includes("career-counselling") && (
              <div className="localPart" id="cities">
                <h2>Counselling locations and online guidance</h2>
                <div className="localFilters">
                  <a href="https://talentg.io/career-counselling-online-india">Online across India <ArrowUpRight size={14} /></a>
                  {cities.map((c) => (
                    <SiteLink
                      key={c.path}
                      href={c.path}
                      aria-current={path === c.path ? "page" : undefined}
                    >
                      {c.title.replace("Career Counselling in ", "")}
                    </SiteLink>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
        {related.length > 0 && <Links paths={related} person={person} />}
        {product && (
          <SiteLink className="serviceReturn" href={homeFor(person) + "#our-solutions"}>
            All options for {person.nav.toLowerCase()} <ArrowRight size={16} />
          </SiteLink>
        )}
      </div>
    </main>
  );
}
