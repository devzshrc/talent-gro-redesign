import { SiteLink, siteBase } from "./SiteLink";
import { MorphLabel } from "./MorphLabel";
import { NextStep, Ink } from "./Details";
import { useEffect, useState, useRef } from "react";
import {
  ChevronRight,
  ArrowRight,
  Check,
  Copy,
  Search,
  Menu,
  X,
  Link2,
} from "lucide-react";
import { Friend } from "./Friend";
import { pages, type Page } from "./articles";

import "./library.css";

import { individualArt, organizationArt, reading, writing } from "./ink";
const sketches = [
  individualArt[0],
  individualArt[4],
  organizationArt[5],
  organizationArt[3],
  reading,
  writing,
];
const anchor = (label: string) =>
  label.toLowerCase().replace(/[^a-z0-9]+/g, "-");
export function ReadingShelf({ organization = false }) {
  const picks = organization ? [2, 3, 5] : [0, 1, 4];
  return (
    <section className="readingShelf">
      <div>
        <h2>
          Guides &amp; <Ink>blog</Ink>
        </h2>
        <SiteLink href={organization ? "/docs/skill-programs" : "/docs"}>
          Browse all <ArrowRight size={16} />
        </SiteLink>
      </div>
      <div>
        {picks.map((i) => {
          const page = pages[i]!;
          return (
            <SiteLink key={page.path} href={page.path}>
              <span className="peek" aria-hidden="true">
                <b>{page.title}</b>
                {page.intro}
              </span>
              <img
                className="readingSketch"
                loading="lazy"
                src={sketches[i]}
                alt=""
              />
              <span>
                <small>{page.group === "Blog" ? "Blog" : "Guide"}</small>
                {page.title}
              </span>
              <ArrowRight size={18} />
            </SiteLink>
          );
        })}
      </div>
    </section>
  );
}
function Index({ current }: { current: Page }) {
  const [query, set] = useState("");
  const term = query.trim().toLowerCase();
  const matches = pages.filter((page) =>
    [page.title, page.intro, page.group, ...page.steps.flat()]
      .join(" ")
      .toLowerCase()
      .includes(term),
  );
  return (
    <div className="docIndex">
      <label>
        <Search size={16} />
        <input
          type="search"
          aria-label="Search guides and blog"
          placeholder="Search the library"
          value={query}
          onChange={(e) => set(e.target.value)}
        />
      </label>
      {!matches.length && (
        <div className="emptySearch">
          <img src={individualArt[0]} alt="" />
          <strong role="status">No matches</strong>
          <p>Try “skills” or “mentor”.</p>
          <button
            onClick={(e) => {
              set("");
              e.currentTarget
                .closest(".docIndex")
                ?.querySelector("input")
                ?.focus();
            }}
          >
            Clear search
          </button>
        </div>
      )}
      {["Individuals", "Organizations", "Blog"].map((group) => {
        const items = matches.filter((page) => page.group === group);
        return (
          items.length > 0 && (
            <div key={group}>
              <b>{group}</b>
              {items.map((page) => (
                <SiteLink
                  key={page.path}
                  href={page.path}
                  aria-current={current === page ? "page" : undefined}
                >
                  <Friend id={page.color} />
                  {page.title}
                </SiteLink>
              ))}
            </div>
          )
        );
      })}
    </div>
  );
}
export function Library() {
  const path = location.pathname.slice(siteBase().length).replace(/\/$/, "");
  const page = pages.find(item => item.path === path);
  return page ? <Article page={page} /> : <Resources guides={path === "/docs"} />;
}

function ResourceHero({ page, guides }: { page?: Page; guides?: boolean }) {
  return (
    <div className="localHero">
      <div className="sky-clouds" aria-hidden="true" />
      <div>
        <SiteLink href="/">TalentGro</SiteLink> <ChevronRight size={14} />
        {page || guides ? <SiteLink href="/blog">Resources</SiteLink> : "Resources"}
        <h1>{page?.title ?? (guides ? "Guides" : "Resources")}</h1>
        <p>{page?.intro ?? "Explore career choices, prepare for internships and plan skills training with TalentGro guides and articles."}</p>
      </div>
      <img className="resource-art" src={page ? sketches[pages.indexOf(page)] : reading} alt="" />
    </div>
  );
}

function Resources({ guides }: { guides: boolean }) {
  useEffect(() => {
    document.title = (guides ? "Guides" : "Resources") + " | TalentGro Global";
  }, [guides]);
  const groups = guides ? ["Individuals", "Organizations"] : ["Individuals", "Organizations", "Blog"];
  return (
    <div className="directory">
      <ResourceHero guides={guides} />
      <div id="content">
        {groups.map(group => (
          <section className="localPart" key={group}>
            <h2>{group === "Blog" ? "Articles" : "Guides for " + group.toLowerCase()}</h2>
            <div className="resource-grid">
              {pages.filter(item => item.group === group).map(item => (
                <SiteLink key={item.path} href={item.path}>
                  <h3>{item.title}<ArrowRight size={18} /></h3>
                  <p>{item.intro}</p>
                </SiteLink>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

function Article({ page }: { page: Page }) {
  const next = pages[(pages.indexOf(page) + 1) % pages.length]!;
  const [active, select] = useState(0);
  const [copied, copy] = useState("");
  const drawer = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    document.title =
      page.title + " | TalentGro " + (page.group === "Blog" ? "Blog" : "Docs");
    const headings = Array.from(document.querySelectorAll(".docBody h2"));
    const update = () =>
      select(
        window.scrollY + innerHeight >=
          document.documentElement.scrollHeight - 2
          ? headings.length - 1
          : Math.max(
              0,
              headings.findLastIndex(
                (h) => h.getBoundingClientRect().top < 150,
              ),
            ),
      );
    const hash = document.getElementById(location.hash.slice(1));
    hash?.scrollIntoView({ behavior: "instant" });
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  useEffect(() => {
    if (copied) {
      const id = setTimeout(() => copy(""), 2000);
      return () => clearTimeout(id);
    }
  }, [copied]);
  async function share(text: string, key: string) {
    try {
      await navigator.clipboard.writeText(text);
      copy(key);
    } catch {
      copy("failed");
    }
  }
  return (
    <div className="library">
      <div className="directory"><ResourceHero page={page} /></div>
      <div className="docLayout">
        <Index current={page} />
        <article className="docBody">
          <div className="docMeta">
            <button className="browse-library" onClick={() => drawer.current?.showModal()}>
              <Menu size={16} /> Browse resources
            </button>
            <SiteLink href={page.group === "Blog" ? "/blog" : "/docs"}>
              {page.group === "Blog" ? "Blog" : "Docs"}
            </SiteLink>{" "}
            <span className="resource-group">/ {page.group === "Blog" ? "Insights" : page.group}</span>
            <button
              onClick={() =>
                share(
                  [
                    page.title,
                    page.intro,
                    ...page.steps.map(
                      ([heading, , body]) => heading + "\n" + body,
                    ),
                    page.source,
                  ].join("\n\n"),
                  "page",
                )
              }
            >
              {copied === "page" ? <Check size={15} /> : <Copy size={15} />}{" "}
              <MorphLabel>
                {copied === "page" ? "Copied" : "Copy page"}
              </MorphLabel>
            </button>
          </div>
          <div role="status" className="docStatus">
            {copied === "failed"
              ? "Clipboard unavailable. Select the text to copy it."
              : copied && copied !== "page"
                ? "Section link copied"
                : ""}
          </div>
          <div className="docPath">
            {page.steps.map(([heading, label], i) => (
              <SiteLink
                aria-current={active === i ? "step" : undefined}
                key={heading}
                href={"#" + anchor(heading)}
              >
                <span>
                  <Friend id={(page.color + i) % 6} />
                </span>
                {label}
              </SiteLink>
            ))}
          </div>
          {page.steps.map(([heading, , body]) => (
            <div key={heading}>
              <h2 id={anchor(heading)}>
                {heading}{" "}
                <button
                  aria-label={"Copy link to " + heading}
                  onClick={() =>
                    share(
                      location.origin +
                        location.pathname +
                        "#" +
                        anchor(heading),
                      heading,
                    )
                  }
                >
                  {copied === heading ? (
                    <Check size={16} />
                  ) : (
                    <Link2 size={16} />
                  )}
                </button>
              </h2>
              <p>{body}</p>
            </div>
          ))}
          <div className="docExample">
            <img
              className="readingSketch"
              loading="lazy"
              src={sketches[pages.indexOf(page)]}
              alt=""
            />
            <div>
              <b>TalentGro Blog</b>
              <p><a className="guideSource" href={page.source}>Read the full article <ArrowRight size={15} /></a></p>
            </div>
          </div>
          <NextStep page={page} />
          <SiteLink className="docNext" href={next.path}>
            <span>
              <small>Next resource</small>
              {next.title}
            </span>
            <ArrowRight />
          </SiteLink>
        </article>
        <div className="docOutline">
          <b>On this page</b>
          {page.steps.map(([heading], i) => (
            <SiteLink
              key={heading}
              href={"#" + anchor(heading)}
              aria-current={i === active ? "location" : undefined}
            >
              {heading}
            </SiteLink>
          ))}
        </div>
      </div>
      <dialog ref={drawer} aria-label="Library">
        <button
          onClick={() => drawer.current?.close()}
          aria-label="Close library"
        >
          <X />
        </button>
        <Index current={page} />
      </dialog>
    </div>
  );
}
