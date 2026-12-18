import { useEffect, useRef, useState } from "react";
import { ChevronRight, Pause, Play } from "lucide-react";
import { SiteLink as Link } from "../SiteLink";
import type { Person } from "../discovery";
import { ProgramArt } from "../EditionArt";

const previews = [
  {
    name: "Internships",
    line: "Work with a mentor on a live project.",
    href: "/internship?audience=college",
    title: "Choose an internship field",
    topics: [
      "Web development",
      "Data analytics",
      "Digital marketing",
      "Graphic design",
    ],
    action: "See internship fields",
  },
  {
    name: "Courses",
    line: "Compare the skills each course covers.",
    href: "/courses",
    title: "Explore course topics",
    topics: [
      "AI and automation",
      "Marketing and sales",
      "Communication",
      "Entrepreneurship",
    ],
    action: "Compare courses",
  },
  {
    name: "Study abroad",
    line: "Check what your application needs.",
    href: "/study-abroad",
    title: "Plan your application",
    topics: [
      "Country and course",
      "University shortlist",
      "Documents",
      "Deadlines",
    ],
    action: "Check guidance options",
  },
  {
    name: "Career counselling",
    line: "Prepare for a career conversation.",
    href: "/career-counselling",
    title: "What to discuss",
    topics: ["Your strengths", "Interests", "Career choices", "Next steps"],
    action: "Check counselling options",
  },
];

export function Preview({ person }: { person: Person }) {
  const [index, select] = useState(0);
  const [auto, setAuto] = useState(
    () => !matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [visible, setVisible] = useState(false);
  const [inside, setInside] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const tabs = useRef<HTMLDivElement>(null);
  const playing = auto && visible && !inside;
  useEffect(() => {
    const observer = new IntersectionObserver(([item]) =>
      setVisible(!!item?.isIntersecting),
    );
    observer.observe(box.current!);
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    const stop = () => {
      if (mq.matches) setAuto(false);
    };
    mq.addEventListener("change", stop);
    return () => {
      observer.disconnect();
      mq.removeEventListener("change", stop);
    };
  }, []);
  useEffect(() => {
    const el = tabs.current!.children[index] as HTMLElement;
    const list = tabs.current!;
    if (
      el.offsetLeft < list.scrollLeft ||
      el.offsetLeft + el.offsetWidth > list.scrollLeft + list.clientWidth
    )
      list.scrollTo({
        left: el.offsetLeft,
        behavior: auto ? "smooth" : "instant",
      });
  }, [index, auto]);
  function choose(i: number) {
    setAuto(false);
    select(i);
  }
  const demo = previews[index]!;
  const destination = demo.href === "/internship?audience=college"
    ? demo.href
    : demo.href === "/courses"
      ? "/" + person.id + "-courses?audience=" + person.id
      : demo.href + "?audience=" + (demo.href === "/study-abroad" && person.id === "professional" ? "college" : person.id);
  return (
    <div
      ref={box}
      className="m-preview"
      onMouseEnter={() => setInside(true)}
      onMouseLeave={() => setInside(false)}
    >
      <div
        ref={tabs}
        className="m-tabs"
        role="tablist"
        aria-label="Program topics"
        onKeyDown={(e) => {
          let n =
            e.key === "ArrowLeft"
              ? index - 1
              : e.key === "ArrowRight"
                ? index + 1
                : e.key === "Home"
                  ? 0
                  : e.key === "End"
                    ? previews.length - 1
                    : null;
          if (n === null) return;
          e.preventDefault();
          n = (n + previews.length) % previews.length;
          choose(n);
          (tabs.current!.children[n] as HTMLElement).focus({
            preventScroll: true,
          });
        }}
      >
        {previews.map((item, i) => (
          <button
            key={item.name}
            role="tab"
            id={"m-tab-" + i}
            aria-controls="m-demo"
            aria-selected={i === index}
            tabIndex={i === index ? 0 : -1}
            onFocus={() => setAuto(false)}
            onClick={() => choose(i)}
          >
            <span>{item.name}</span>
            {item.line}
            {i === index && (
              <i
                key={String(auto)}
                style={{ animationPlayState: playing ? "running" : "paused" }}
                data-auto={auto}
                onAnimationEnd={() => {
                  if (auto) select((i + 1) % previews.length);
                }}
              />
            )}
          </button>
        ))}
      </div>
      <div
        className="m-show"
        role="tabpanel"
        id="m-demo"
        aria-labelledby={"m-tab-" + index}
      >
        <div className="topicPreview" key={demo.name}>
          <ProgramArt href={demo.href} />
          <div>
            <h3>{demo.title}</h3>
            <ol>
              {demo.topics.map((topic) => (
                <li key={topic}>{topic}</li>
              ))}
            </ol>
          </div>
        </div>
        <div className="m-overlay">
          <Link href={destination}>
            {demo.action} <ChevronRight size={13} />
          </Link>
          <button
            aria-label={auto ? "Pause topics" : "Play topics"}
            onClick={() => {
              setAuto(!auto);
              setInside(false);
            }}
          >
            {auto ? <Pause size={13} /> : <Play size={13} />}
          </button>
        </div>
      </div>
    </div>
  );
}
