import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { SiteLink } from "../SiteLink";
import { photos } from "../photos";

// Veil's grouped logo cloud, with manual paging instead of timed replacements.
const groups = [photos.slice(0, 6), photos.slice(6, 12), photos.slice(12, 18)];

export function PartnerLogos() {
  const track = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState(0);
  const destination = useRef<number | null>(null);

  useEffect(() => {
    const row = track.current;
    if (!row) return;
    let width = row.clientWidth;
    const observer = new ResizeObserver(() => {
      if (!row.clientWidth || row.clientWidth === width) return;
      width = row.clientWidth;
      // Native snapping preserves settled groups. Retarget an in-flight scroll.
      if (destination.current !== null) {
        row.scrollTo({ left: destination.current * width, behavior: "instant" });
        setPage(destination.current);
        destination.current = null;
      }
    });
    observer.observe(row);
    return () => observer.disconnect();
  }, []);

  function move(step: number, instant: boolean) {
    const row = track.current;
    if (!row?.clientWidth) return;
    const from = destination.current ?? page;
    const next = (from + step + groups.length) % groups.length;
    const left = next * row.clientWidth;
    // Skip intermediate groups on wraparound and repeated presses.
    const jump = instant || Math.abs(next - from) > 1 || destination.current !== null;
    row.scrollTo({ left, behavior: jump ? "instant" : "auto" });
    destination.current = Math.abs(left - row.scrollLeft) <= 1 ? null : next;
    if (destination.current === null) setPage(next);
  }

  return (
    <section className="wl-trusted" aria-labelledby="partner-heading">
      <div className="partner-cloud">
        <div className="partner-heading">
          <h2 id="partner-heading">Our partners</h2>
          <SiteLink className="wl-text-link" href="/collaborations">
            All partnerships <ArrowUpRight size={15} aria-hidden="true" />
          </SiteLink>
        </div>
        <span id="partner-keys" className="sr-only">
          Use the left and right arrow keys to browse partners, or Home and End to jump to the first or last group.
        </span>
        <div className="partner-track" id="partner-track" ref={track}
          role="group" aria-label="Partner logos" aria-describedby="partner-keys" tabIndex={0}
          onKeyDown={event => {
            if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
            const from = destination.current ?? page;
            let step: number;
            switch (event.key) {
              case "ArrowLeft": step = -1; break;
              case "ArrowRight": step = 1; break;
              case "Home": step = -from; break;
              case "End": step = groups.length - 1 - from; break;
              default: return;
            }
            event.preventDefault();
            move(step, true);
          }}
          onPointerDown={() => { destination.current = null; }}
          onWheel={() => { destination.current = null; }}
          onScroll={({ currentTarget: row }) => {
            if (!row.clientWidth) return;
            const position = row.scrollLeft / row.clientWidth;
            const current = Math.max(0, Math.min(groups.length - 1, Math.round(position)));
            if (current === destination.current && Math.abs(current - position) < .01) destination.current = null;
            setPage(current);
          }}>
          {groups.map((group, i) => (
            <ul className="partner-grid" key={i} role="list" aria-hidden={i !== page}
              aria-label={`Partner group ${i + 1} of ${groups.length}`}>
              {group.map(({ src, alt }) => (
                <li key={src}><img src={src} alt={alt} draggable={false} loading="lazy" decoding="async" /></li>
              ))}
            </ul>
          ))}
        </div>
        <div className="partner-controls">
          <button type="button" onClick={event => move(-1, event.detail === 0)} aria-controls="partner-track" aria-label="Previous partners">
            <ChevronLeft size={18} aria-hidden="true" />
          </button>
          <span role="status" aria-atomic="true">
            <span aria-hidden="true">{page + 1} / {groups.length}</span>
            <span className="sr-only">
              Partner group {page + 1} of {groups.length}. {groups[page]?.map(p => p.alt.replace(/ logo$/, "")).join(", ")}
            </span>
          </span>
          <button type="button" onClick={event => move(1, event.detail === 0)} aria-controls="partner-track" aria-label="Next partners">
            <ChevronRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
