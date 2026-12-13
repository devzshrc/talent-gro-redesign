import { ThemeSwitch } from "./Theme";
import { MorphLabel } from "./MorphLabel";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Check } from "lucide-react";
import { Friend } from "./Friend";
import type { Page } from "./articles";
import skyline from "./media/ink/skyline.webp";
import logo from "./logo.svg";
import "./details.css";

export function Ink({ children }: { children: ReactNode }) {
  return (
    <span className="penWord">
      {children}
      <svg aria-hidden="true" viewBox="0 0 120 10" preserveAspectRatio="none">
        <path pathLength="1" d="M2 7Q57 -1 117 4Q69 3 34 8" />
      </svg>
    </span>
  );
}
export function Skyline() {
  return (
    <div className="campus">
      <img src={skyline} width="2172" height="310" alt="" loading="lazy" />
      <a href="#root" aria-label="Back to top">
        <Friend id={0} />
      </a>
    </div>
  );
}
export function Missing() {
  useEffect(() => {
    document.title = "Page not found | TalentGro";
  }, []);
  return (
    <div className="lost">
      <a className="brand" href="/">
        <img src={logo} alt="" />
        TalentGro
      </a>
      <ThemeSwitch />
      <div className="lostSign" aria-label="404">
        <svg viewBox="0 0 320 120" aria-hidden="true">
          <path d="M52 12L9 80 99 77M74 33L72 109M265 11L220 79 311 77M288 32L286 109" />
          <ellipse cx="160" cy="60" rx="42" ry="49" />
        </svg>
        <Friend id={2} />
      </div>
      <h1>
        Page <Ink>not found</Ink>
      </h1>
      <p>Check the address or explore our guides.</p>
      <div className="actions">
        <a className="btn" href="/">
          Go home
        </a>
        <a className="btn light" href="/docs">
          Browse guides
        </a>
      </div>
      <Skyline />
    </div>
  );
}
export function NextStep({ page }: { page: Page }) {
  const key = "talentgro:step:" + page.path;
  const [saved, save] = useState(() => {
    try {
      return localStorage.getItem(key) || "";
    } catch {
      return "";
    }
  });
  const [value, set] = useState(saved);
  const [error, fail] = useState(false);
  const done = !!value && saved === value;
  return (
    <form
      className="stepForm"
      onSubmit={(e) => {
        e.preventDefault();
        try {
          localStorage.setItem(key, value);
          save(value);
          fail(false);
        } catch {
          fail(true);
        }
      }}
    >
      <label htmlFor="nextStep">My next step</label>
      <div>
        <select
          id="nextStep"
          required
          value={value}
          onChange={(e) => {
            set(e.target.value);
            fail(false);
          }}
        >
          <option disabled value="">
            Choose a step
          </option>
          {page.steps.map(([title]) => (
            <option key={title}>{title}</option>
          ))}
        </select>
        <button className="btn" disabled={!value || done}>
          {done && <Check size={16} />}
          <MorphLabel>{done ? "Saved" : "Save step"}</MorphLabel>
        </button>
      </div>
      <small role="status">
        {error
          ? "Could not save. Check your browser storage settings."
          : done
            ? "Step saved on this device."
            : "Only this browser will remember your choice."}
      </small>
    </form>
  );
}
export function Progress() {
  const bar = useRef<HTMLProgressElement>(null);
  useEffect(() => {
    const article = document.querySelector(".docBody")!;
    function update() {
      const rect = article.getBoundingClientRect();
      const length = rect.height + rect.top + scrollY - innerHeight;
      bar.current!.value = length <= 0 ? 1 : scrollY / length;
    }
    const resize = new ResizeObserver(update);
    resize.observe(article);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      resize.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return (
    <progress
      className="readProgress"
      ref={bar}
      aria-label="Reading progress"
      value={0}
      max={1}
    />
  );
}
