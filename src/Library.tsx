import { MorphLabel } from "./MorphLabel";
import { Progress, NextStep, Ink } from "./Details";
import { useEffect, useState, useRef } from "react";
import {
  ArrowLeft,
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
import logo from "./logo.svg";
import "./library.css";

import { individualArt, organizationArt, reading, writing } from "./ink";
const sketches = [
  individualArt[0],
  individualArt[4],
  organizationArt[5],
  organizationArt[6],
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
        <a href={organization ? "/docs/skill-programs" : "/docs"}>
          Browse all <ArrowRight size={16} />
        </a>
      </div>
      <div>
        {picks.map((i) => {
          const page = pages[i]!;
          return (
            <a key={page.path} href={page.path}>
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
            </a>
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
                <a
                  key={page.path}
                  href={page.path}
                  aria-current={current === page ? "page" : undefined}
                >
                  <Friend id={page.color} />
                  {page.title}
                </a>
              ))}
            </div>
          )
        );
      })}
    </div>
  );
}
export function Library() {
  const path = location.pathname.replace(/\/$/, "");
  const page =
    pages.find((p) => p.path === path) ?? pages[path === "/blog" ? 4 : 0]!;
  const next = pages[(pages.indexOf(page) + 1) % pages.length]!;
  const [active, select] = useState(0);
  const [copied, copy] = useState("");
  const drawer = useRef<HTMLDialogElement>(null);
  const home =
    page.group === "Organizations" || page.path === "/blog/mentor-feedback"
      ? "/organizations"
      : "/";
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
      <div className={page.group === "Blog" ? "docBar blogBar" : "docBar"}>
        {page.group !== "Blog" && <Progress />}
        <a href={home} className="brand">
          <img src={logo} alt="" />
          TalentGro
        </a>
        <a
          href="/docs"
          aria-current={page.group !== "Blog" ? "page" : undefined}
        >
          Docs
        </a>
        <a
          href="/blog"
          aria-current={page.group === "Blog" ? "page" : undefined}
        >
          Blog
        </a>
        <a className="docBack" href={home}>
          <ArrowLeft size={15} />
          Back to TalentGro
        </a>
        <button
          aria-label="Open library"
          onClick={() => drawer.current?.showModal()}
        >
          <Menu />
        </button>
      </div>
      <div className="docLayout">
        <Index current={page} />
        <article className="docBody">
          <div className="docMeta">
            <a href={page.group === "Blog" ? "/blog" : "/docs"}>
              {page.group === "Blog" ? "Blog" : "Docs"}
            </a>{" "}
            / {page.group === "Blog" ? "Insights" : page.group}
            <button
              onClick={() =>
                share(
                  [
                    page.title,
                    page.intro,
                    ...page.steps.map(
                      ([heading, , body]) => heading + "\n" + body,
                    ),
                    page.example,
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
          <h1>{page.title}</h1>
          <p>{page.intro}</p>
          <div className="docPath">
            {page.steps.map(([heading, label], i) => (
              <a
                aria-current={active === i ? "step" : undefined}
                key={heading}
                href={"#" + anchor(heading)}
              >
                <span>
                  <Friend id={(page.color + i) % 6} />
                </span>
                {label}
              </a>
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
              <b>Example</b>
              <p>{page.example}</p>
            </div>
          </div>
          <NextStep page={page} />
          <a className="docNext" href={next.path}>
            <span>
              <small>Next article</small>
              {next.title}
            </span>
            <ArrowRight />
          </a>
        </article>
        <div className="docOutline">
          <b>On this page</b>
          {page.steps.map(([heading], i) => (
            <a
              key={heading}
              href={"#" + anchor(heading)}
              aria-current={i === active ? "location" : undefined}
            >
              {heading}
            </a>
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
