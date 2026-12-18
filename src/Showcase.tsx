import { StoryExamples, GuideSource } from "./StoryExamples";
import { WalkVisual } from "./WalkVisual";
import { PlaybackIcon } from "./PlaybackIcon";
import { useEffect, useRef, useState } from "react";
import "./showcase.css";

import { walks } from "./walks";

export function Showcase({ profile }: { profile: keyof typeof walks }) {
  const data = walks[profile];
  const project = useRef<HTMLDivElement>(null);
  const [visible, show] = useState(false);
  const [playing, play] = useState(
    () => !matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [step, select] = useState(0);
  const [reading, setReading] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => show((entry?.intersectionRatio ?? 0) >= 0.4),
      { threshold: 0.4 },
    );
    observer.observe(project.current!);
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const stop = () => {
      if (motion.matches) play(false);
    };
    motion.addEventListener("change", stop);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", stop);
    };
  }, []);
  useEffect(() => {
    if (!visible || !playing || reading) return;
    const id = setInterval(
      () => select((i) => (i + 1) % data.steps.length),
      10000,
    );
    return () => clearInterval(id);
  }, [visible, playing, reading, data]);
  return (
    <section
      id="walkthrough"
      tabIndex={-1}
      aria-labelledby="walkthrough-title"
      className="showcase"
      data-running={visible && playing && !reading}
    >
      <h2 id="walkthrough-title">{data.heading}</h2>
      <div className="storyLead">
        <p>{data.description}</p>
        <button
          onClick={() => play(!playing)}
          aria-label={playing ? "Pause guide" : "Play guide"}
        >
          <PlaybackIcon playing={playing} />
        </button>
      </div>
      <div
        ref={project}
        className="projectWalk"
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") setReading(true);
        }}
        onPointerLeave={() => setReading(false)}
        onFocus={() => play(false)}
      >
        <div className="walkVisual">
          <WalkVisual visual={data.steps[step]!.visual} />
        </div>
        <div className="walkSteps">
          {data.steps.map(({ title, body }, index) => (
            <div key={title}>
              <h3>
                <button
                  type="button"
                  aria-expanded={step === index}
                  aria-disabled={step === index}
                  aria-controls={"step-" + index}
                  onClick={() => {
                    play(false);
                    select(index);
                  }}
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  {title}
                </button>
              </h3>
              <p id={"step-" + index} hidden={step !== index}>
                {body}
              </p>
            </div>
          ))}
        </div>
      </div>
      <GuideSource profile={profile} />
      <StoryExamples key={profile} profile={profile} />
    </section>
  );
}
