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
  "/schools",
  "/colleges",
  "/universities",
  "/corporates",
  "/government",
  "/collaborations",
];
const courses = entries.filter((p) => p.path.startsWith("/courses/"));
const cities = entries.filter((p) =>
  p.path.startsWith("/career-counselling-in-"),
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
      "/portfolio",
      "/internship",
    ].map((p, i) => [p, individualArt[i]]),
  ].flat(),
);
const names: Record<string, string> = {
  "/career-counselling": "Career counselling",
  "/courses": "All courses",
  "/internship": "Internships",
  "/assessments": "Career assessments",
  "/portfolio": "Build your portfolio",
  "/students": "Student guidance",
  "/strength-finder": "Strength Finder",
  "/career-audit": "Career Finder",
  "/internship/campus-partner": "Campus partner program",
  "/organizations": "Organization programs",
  "/contact-us": "Contact us",
  "/tools": "Free career tools",
  "/reviews": "Reviews",
  "/join-as-mentor": "Join as a mentor",
  "/schools": "Schools",
  "/colleges": "Colleges",
  "/universities": "Universities",
  "/gallery": "Gallery",
  "/government": "Government",
  "/corporates": "Corporate training",
  "/collaborations": "Collaborations",
};
function Drawing({ path }: { path: string }) {
  const choices: [RegExp, string | undefined][] = [
    [/counselling/, individualArt[1]],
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
  const [category, choose] = useState(categories[0]);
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
function Enquiry({ topic }: { topic: string }) {
  const [message, set] = useState("");
  return (
    <form
      className="enquire"
      id="enquiry"
      onSubmit={(e) => {
        e.preventDefault();
        location.href =
          "mailto:contact@talentgroglobal.com?subject=" +
          encodeURIComponent(topic) +
          "&body=" +
          encodeURIComponent(message);
      }}
    >
      <Friend id={3} />
      <h2>Talk to TalentGro</h2>
      {topic !== "TalentGro enquiry" && <p>Regarding {topic}</p>}
      <label htmlFor="message">How can we help?</label>
      <textarea
        id="message"
        required
        maxLength={1200}
        value={message}
        onChange={(e) => set(e.target.value)}
        placeholder="Tell us what you want to learn or arrange."
      />
      <button className="btn">
        Open email draft <ArrowUpRight size={16} />
      </button>
      <p>
        Review and send the draft in your email app, or call{" "}
        <a href="tel:+919888877722">+91 98888 77722</a>.
      </p>
    </form>
  );
}
function Links({ paths }: { paths: string[] }) {
  return (
    <div className="localLinks">
      {paths.map((path) => (
        <a key={path} href={path}>
          {names[path] || byPath.get(path)?.title || path}
          <ArrowUpRight size={15} />
        </a>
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
      <div className="pageIndex">
        <b>On this page</b>
        {entry.parts.map((p) => (
          <a href={"#" + p.id} key={p.id}>
            {p.name}
          </a>
        ))}
      </div>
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
function Copy({ items }: { items: string[][] }) {
  return (
    <>
      {items.map(([kind, text], i) =>
        kind === "h3" || kind === "h4" ? (
          <h3 key={i}>{text}</h3>
        ) : (
          <p className={kind === "li" ? "bullet" : ""} key={i}>
            {text}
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
          <a href={p.path} key={p.path}>
            <Drawing path={p.path} />
            <h3>{p.title}</h3>
            <p>{p.intro}</p>
            <b>
              View {p.modules.length} modules <ArrowRight size={16} />
            </b>
          </a>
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
  "/assessments": [
    "/strength-finder",
    "/personality-assessment",
    "/career-audit",
  ],
  "/career-audit": [
    "/strength-finder",
    "/personality-assessment",
    "/career-counselling",
  ],
  "/tools": ["/strength-finder", "/portfolio", "/collaborations"],
  "/internship": ["/internship/campus-partner", "/growth-stories"],
  "/pricing": ["/career-counselling", "/courses", "/internship"],
  "/about-us": ["/verified-credentials", "/collaborations", "/gallery"],
  "/career-counselling": ["/career-counselling?for=professionals", "/pricing"],
  "/join-as-mentor": ["/courses", "/internship"],
  "/contact-us": ["/complaints-and-grievances", "/privacy-policy"],
};
export function DirectoryPage({ entry: p }: { entry: Entry }) {
  const path = p.path,
    org = institutions.includes(path),
    course = path.startsWith("/courses/");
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
  const parts = p.parts.filter((a) =>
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
  useEffect(() => {
    document.title = p.title + " | TalentGro";
    if (location.hash)
      document
        .getElementById(location.hash.slice(1))
        ?.scrollIntoView({ behavior: "instant" });
  }, [p]);
  return (
    <main className="directory">
      <div className="localHero">
        <div>
          <a href={org ? "/organizations" : "/"}>TalentGro</a>{" "}
          <ChevronRight size={14} />{" "}
          {course ? (
            <a href="/courses">Courses</a>
          ) : p.legal ? (
            "Legal & privacy"
          ) : org ? (
            "Organizations"
          ) : (
            names[path] || "Resources"
          )}
          <h1>{p.title}</h1>
          <p>{p.intro}</p>
          {!p.legal && (
            <div className="actions">
              <a
                className="btn"
                href={
                  contact
                    ? "#enquiry"
                    : path === "/courses"
                      ? "#content"
                      : "/contact-us?topic=" +
                        encodeURIComponent(p.title) +
                        "#enquiry"
                }
              >
                {contact
                  ? "Write to us"
                  : path === "/courses"
                    ? "Browse courses"
                    : course
                      ? "Ask about enrolment"
                      : org
                        ? "Discuss a program"
                        : path.includes("counselling")
                          ? "Request a session"
                          : "Contact us"}{" "}
                <ArrowRight size={16} />
              </a>
              {path.includes("counselling") && (
                <a className="btn light" href="#cities">
                  Choose city
                </a>
              )}
            </div>
          )}
        </div>
        <Drawing path={path} />
      </div>
      <div id="content">
        {p.legal ? (
          <Policy entry={p} />
        ) : (
          <>
            {contact && (
              <Enquiry
                topic={
                  new URLSearchParams(location.search)
                    .get("topic")
                    ?.slice(0, 120) || "TalentGro enquiry"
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
            {cards ? (
              <div className="recordGrid">
                {parts.map((a, i) => (
                  <article key={a.name}>
                    <Friend id={i % 6} />
                    <h3>{a.name}</h3>
                    <Copy items={a.items} />
                    {path === "/pricing" && <a href={links[i]}>Explore →</a>}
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
            {path.includes("counselling") && (
              <div className="localPart" id="cities">
                <h2>Career counselling near you</h2>
                <div className="localFilters">
                  {cities.map((c) => (
                    <a
                      key={c.path}
                      href={c.path}
                      aria-current={path === c.path ? "page" : undefined}
                    >
                      {c.title.replace("Career Counselling in ", "")}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
        {links.length > 0 && <Links paths={links} />}
      </div>
    </main>
  );
}
