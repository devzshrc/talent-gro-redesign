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
  { title: "Futurescape career fair", place: "Unison International School", src: fair, preview: fairSmall,
    alt: "Students speaking with an adviser at a career fair booth" },
  { title: "Midas Touch workshop", place: "JIET", src: workshop, preview: workshopSmall,
    alt: "Workshop participants gathered around tables with folded paper models" },
  { title: "Internship program", place: "OSGU", src: internship, preview: internshipSmall,
    alt: "Interns seated at computers in a campus lab" },
];

const organizations = [
  { title: "Teacher training", place: "Shemrock World School", src: teachers, preview: teachersSmall,
    alt: "A facilitator leading a small group activity with teachers" },
  { title: "Vocational courses", place: "Geeta University", src: university, preview: universitySmall,
    alt: "A speaker addressing students in a university auditorium" },
  { title: "Corporate training", place: "Team workshop", src: corporate, preview: corporateSmall,
    alt: "Participants standing around tables during a group exercise" },
];

export function SessionGallery({ organization = false }: { organization?: boolean }) {
  const photos = organization ? organizations : learners;
  const strip = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(0);
  const swipe = useRef<{ x: number; y: number; time: number; animate: boolean } | null>(null);
  const viewer = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const current = index === null ? null : photos[index];
  const move = (step: number) => setIndex(i => i === null ? null : (i + step + photos.length) % photos.length);

  function showPreview(i: number, behavior: ScrollBehavior = "auto") {
    const row = strip.current;
    if (!row || row.scrollWidth <= row.clientWidth) return;
    row.scrollTo({ left: (row.scrollWidth - row.clientWidth) * i / (photos.length - 1), behavior });
  }

  return (
    <section className="wl-campus-strip session-gallery" aria-labelledby="session-title">
      <div className="wl-strip-head">
        <h3 id="session-title">{organization ? "Training in schools, colleges and workplaces" : "Student workshops and internships"}</h3>
        <div className="wl-strip-links">
          <SiteLink href="/gallery">View gallery <ArrowUpRight size={15} aria-hidden="true" /></SiteLink>
        </div>
      </div>
      <div className="session-photos" ref={strip}
        onScroll={({ currentTarget }) => {
          const range = currentTarget.scrollWidth - currentTarget.clientWidth;
          const progress = range > 0 ? currentTarget.scrollLeft / range : 0;
          setVisible(Math.round(Math.max(0, Math.min(1, progress)) * (photos.length - 1)));
        }}>
        {photos.map((photo, i) => (
          <button key={photo.src} type="button" aria-haspopup="dialog"
            onClick={() => { setIndex(i); viewer.current?.showModal(); }}>
            <span className="session-image">
              <img loading="lazy" decoding="async" src={photo.preview} alt={photo.alt} />
            </span>
            <span className="session-caption">
              <strong>{photo.title}</strong>
              <span>{photo.place}</span>
              <Maximize2 size={16} aria-hidden="true" />
            </span>
          </button>
        ))}
      </div>
      <div className="session-pages" role="group" aria-label="Choose a photo">
        {photos.map((photo, i) => (
          <button type="button" key={photo.src} aria-label={photo.title}
            aria-current={visible === i ? "true" : undefined}
            onClick={() => showPreview(i)} />
        ))}
      </div>
      <dialog className="session-viewer" ref={viewer} aria-label="Session photos"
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
          if (event.key === "ArrowLeft") move(-1);
          if (event.key === "ArrowRight") move(1);
        }}>
        <div className="session-content">
          <button type="button" className="session-close" aria-label="Close photo" onClick={() => viewer.current?.close()}>
            <X size={20} />
          </button>
          {current && (
            <img key={current.src} src={current.src} alt={current.alt}
              onTouchStart={({ touches, timeStamp, currentTarget }) => {
                if (touches.length > 1) currentTarget.style.removeProperty("translate");
                const point = touches[0];
                swipe.current = touches.length === 1 && point && (window.visualViewport?.scale ?? 1) <= 1
                  ? { x: point.clientX, y: point.clientY, time: timeStamp,
                      animate: !matchMedia("(prefers-reduced-motion: reduce)").matches }
                  : null;
              }}
              onTouchMove={({ touches, currentTarget }) => {
                const start = swipe.current;
                const point = touches[0];
                if (!start?.animate || !point) return;
                const dx = point.clientX - start.x;
                const dy = point.clientY - start.y;
                if (Math.abs(dx) < 8 || Math.abs(dy) > Math.abs(dx)) return;
                currentTarget.style.transition = "none";
                currentTarget.style.translate = (48 * Math.tanh(dx / 120)) + "px 0";
              }}
              onTouchCancel={({ currentTarget }) => {
                swipe.current = null;
                currentTarget.style.removeProperty("transition");
                currentTarget.style.removeProperty("translate");
              }}
              onTouchEnd={({ changedTouches, currentTarget, timeStamp }) => {
                const start = swipe.current;
                swipe.current = null;
                currentTarget.style.removeProperty("transition");
                currentTarget.style.removeProperty("translate");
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
            <div aria-live="polite" aria-atomic="true">
              <strong>{current?.title}</strong>
              <span>{current?.place} · {(index ?? 0) + 1} / {photos.length}</span>
            </div>
            <button type="button" aria-label="Previous photo" onClick={() => move(-1)}><ChevronLeft /></button>
            <button type="button" aria-label="Next photo" onClick={() => move(1)}><ChevronRight /></button>
          </div>
        </div>
      </dialog>
    </section>
  );
}
