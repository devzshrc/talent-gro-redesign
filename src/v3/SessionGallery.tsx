import { useStoryStrip } from "./StoryStrip";
import { useRef, useState } from "react";
import { ArrowUpRight, ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { SiteLink } from "../SiteLink";
import fair from "./sessions/career-fair.webp";
import fairSmall from "./sessions/career-fair-small.webp";
import workshop from "./sessions/workshop.webp";
import workshopSmall from "./sessions/workshop-small.webp";
import internship from "./sessions/internship.webp";
import internshipSmall from "./sessions/internship-small.webp";
import teachers from "./sessions/teacher-training.webp";
import teachersSmall from "./sessions/teacher-training-small.webp";
import university from "./sessions/vocational-session.webp";
import universitySmall from "./sessions/vocational-session-small.webp";
import corporate from "./sessions/corporate-training.webp";
import corporateSmall from "./sessions/corporate-training-small.webp";
import "./sessionGallery.css";

const learners = [
  { title: "Exploring career paths", place: "Futurescape · Unison International School", note: "Students asked advisers how their subject choices could shape their careers.",
    src: fair, preview: fairSmall,
    alt: "Students speaking with an adviser at a career fair booth" },
  { title: "Building paper models", place: "Midas Touch workshop · JIET", note: "Teams folded paper into models, testing their designs as they went.",
    src: workshop, preview: workshopSmall,
    alt: "Workshop participants gathered around tables with folded paper models" },
  { title: "Inside the computer lab", place: "Internship program · OSGU", note: "Interns worked at individual computers and compared approaches with classmates.",
    src: internship, preview: internshipSmall,
    alt: "Interns seated at computers in a campus lab" },
];

const organizations = [
  { title: "Teacher workshop", place: "Shemrock World School", note: "Teachers gathered around one table for a guided group activity.",
    src: teachers, preview: teachersSmall,
    alt: "A facilitator leading a small group activity with teachers" },
  { title: "Vocational pathways", place: "Geeta University", note: "Students joined a speaker in the auditorium to explore vocational courses.",
    src: university, preview: universitySmall,
    alt: "A speaker addressing students in a university auditorium" },
  { title: "Team problem-solving", place: "Corporate training workshop", note: "Colleagues split into small groups to work through a shared task.",
    src: corporate, preview: corporateSmall,
    alt: "Participants standing around tables during a group exercise" },
];

export function SessionGallery({ organization = false }: { organization?: boolean }) {
  const photos = organization ? organizations : learners;
  const { strip, onScroll, controls, showPreview } = useStoryStrip(photos.map(p => p.title), "photo");
  const swipe = useRef<{ x: number; y: number; time: number; animate: boolean } | null>(null);
  function resetSwipe(image: HTMLImageElement) {
    swipe.current = null;
    image.style.removeProperty("transition");
    image.style.removeProperty("translate");
  }
  const viewer = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const current = index === null ? null : photos[index];
  const move = (step: number) => setIndex(i => i === null ? null : (i + step + photos.length) % photos.length);

  return (
    <section id="sessions" tabIndex={-1} className="wl-campus-strip session-gallery" aria-labelledby="session-title">
      <div className="wl-strip-head">
        <h3 id="session-title">{organization ? "Training in schools, colleges and workplaces" : "From career fairs to internships"}</h3>
        <div className="wl-strip-links">
          <SiteLink href="/gallery">View gallery <ArrowUpRight size={15} aria-hidden="true" /></SiteLink>
        </div>
      </div>
      <div className="session-photos" ref={strip} onScroll={onScroll}>
        {photos.map((photo, i) => (
          <button key={photo.src} type="button" aria-haspopup="dialog" aria-describedby={`session-note-${i}`}
            aria-label={`Enlarge photo ${i + 1} of ${photos.length}, ${photo.title}, ${photo.place}`}
            onClick={() => { setIndex(i); viewer.current?.showModal(); }}>
            <span className="session-image">
              <img loading="lazy" decoding="async" src={photo.preview} alt={photo.alt} />
              <Maximize2 size={16} aria-hidden="true" />
            </span>
            <span className="session-caption">
              <strong>{photo.title}</strong>
              <span className="session-place">{photo.place}</span>
              <span className="session-note" id={`session-note-${i}`}>{photo.note}</span>
            </span>
          </button>
        ))}
      </div>
      {controls}
      <dialog className="session-viewer" ref={viewer} aria-label="Session photos" aria-describedby="session-caption"
        onClose={event => {
          if (event.currentTarget.open) return;
          if (index !== null) {
            showPreview(index, "instant");
            strip.current?.querySelectorAll("button")[index]?.focus({ preventScroll: true });
          }
          setIndex(null);
        }}
        onClick={event => { if (event.target === event.currentTarget) viewer.current?.close(); }}
        onKeyDown={event => {
          event.stopPropagation();
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            move(event.key === "ArrowLeft" ? -1 : 1);
          }
        }}>
        <div className="session-content">
          <button type="button" className="session-close" aria-label="Close photo" onClick={() => viewer.current?.close()}>
            <X size={20} />
          </button>
          {current && (
            <img key={current.src} src={current.src} alt={current.alt}
              style={{ backgroundImage: `url("${current.preview}")` }}
              onError={event => {
                const image = event.currentTarget;
                if (image.getAttribute("src") !== current.preview) image.src = current.preview;
              }}
              onTouchStart={({ touches, timeStamp, currentTarget }) => {
                resetSwipe(currentTarget);
                const point = touches[0];
                swipe.current = touches.length === 1 && point && (window.visualViewport?.scale ?? 1) <= 1
                  ? { x: point.clientX, y: point.clientY, time: timeStamp,
                      animate: !matchMedia("(prefers-reduced-motion: reduce)").matches }
                  : null;
              }}
              onTouchMove={({ touches, currentTarget }) => {
                const start = swipe.current;
                const point = touches[0];
                if (!start || !point) return;
                const dx = point.clientX - start.x;
                const dy = point.clientY - start.y;
                if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) {
                  resetSwipe(currentTarget);
                  return;
                }
                if (!start.animate || (Math.abs(dx) < 8 && !currentTarget.style.translate)) return;
                currentTarget.style.transition = "none";
                currentTarget.style.translate = (48 * Math.tanh(dx / 120)) + "px 0";
              }}
              onTouchCancel={({ currentTarget }) => resetSwipe(currentTarget)}
              onTouchEnd={({ changedTouches, currentTarget, timeStamp }) => {
                const start = swipe.current;
                resetSwipe(currentTarget);
                const end = changedTouches[0];
                if (!start || !end || (window.visualViewport?.scale ?? 1) > 1) return;
                const dx = end.clientX - start.x;
                const dy = end.clientY - start.y;
                const distance = Math.abs(dx);
                const speed = distance / Math.max(1, timeStamp - start.time);
                if (distance > Math.abs(dy) * 1.5 && (distance >= 48 || (distance >= 20 && speed > .35))) {
                  move(dx < 0 ? 1 : -1);
                }
              }}
            />
          )}
          <div className="session-controls">
            <div id="session-caption" aria-live="polite" aria-atomic="true">
              <strong>{current?.title}</strong>
              <span>{current?.place}</span>
            </div>
            <span className="session-count">{(index ?? 0) + 1} / {photos.length}</span>
            <button type="button" aria-label="Previous photo" onClick={() => move(-1)}><ChevronLeft /></button>
            <button type="button" aria-label="Next photo" onClick={() => move(1)}><ChevronRight /></button>
          </div>
        </div>
      </dialog>
    </section>
  );
}
