import { useRef, useState, type UIEvent } from "react";
import type { learners } from "../learnerStories";

// The first and last slides stop at the edges. Middle slides snap to centre.
export function useStoryStrip(labels: string[], subject: "photo" | "review") {
  const strip = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(0);
  function showPreview(i: number, behavior: ScrollBehavior = "auto") {
    const row = strip.current;
    const item = row?.children[i] as HTMLElement | undefined;
    if (!row || !item || row.scrollWidth <= row.clientWidth) return;
    row.scrollTo({ left: item.offsetLeft - (row.clientWidth - item.offsetWidth) / 2, behavior });
  }
  function onScroll({currentTarget}: UIEvent<HTMLDivElement>) {
    const range = currentTarget.scrollWidth - currentTarget.clientWidth;
    const progress = range > 0 ? currentTarget.scrollLeft / range : 0;
    setVisible(Math.round(Math.max(0, Math.min(1, progress)) * (labels.length - 1)));
  }
  const controls = (
    <div className="session-pages" role="group" aria-label={`Choose a ${subject}`}>
      {subject === "review" && (
        <span className="review-position" aria-live="polite" aria-atomic="true">
          Review {visible + 1} of {labels.length}
        </span>
      )}
      {labels.map((label, i) => (
        <button type="button" key={label} aria-label={`Show ${subject} ${i+1} of ${labels.length}, ${label}`}
          aria-current={visible === i ? "true" : undefined}
          onKeyDown={event => {
            if (subject !== "review" || event.altKey || event.metaKey || event.ctrlKey) return;
            const last = labels.length - 1;
            let next: number;
            switch (event.key) {
              case "ArrowLeft": next = Math.max(0, i - 1); break;
              case "ArrowRight": next = Math.min(last, i + 1); break;
              case "Home": next = 0; break;
              case "End": next = last; break;
              default: return;
            }
            event.preventDefault();
            event.currentTarget.parentElement?.querySelectorAll("button")[next]?.focus();
            showPreview(next, "instant");
          }}
          onClick={event => showPreview(i, event.detail === 0 ? "instant" : "auto")} />
      ))}
    </div>
  );
  return { strip, onScroll, controls, showPreview };
}

export function LearnerReviews({ stories }: { stories: typeof learners }) {
  const {strip, onScroll, controls} = useStoryStrip(stories.map(s => s.name), "review");
  return <>
    <div className="wl-quote-grid" ref={strip} onScroll={onScroll} role="group" aria-label="Learner reviews">
      {stories.map(story => (
        <article className="wl-quote-card" key={story.name}>
          <blockquote>“{story.quote.trim()}”</blockquote>
          <div className="wl-quote-author">
            <span className="wl-quote-avatar" aria-hidden="true">
              {story.name.split(" ").slice(0, 2).map(w => w[0]).join("")}
            </span>
            <div>
              <strong>{story.name}</strong>
              <span>{story.program}</span>
            </div>
          </div>
        </article>
      ))}
    </div>
    {controls}
  </>;
}
