import { serviceName } from "./serviceName";
import { accessLabel } from "./availability";
import { usePanelMotion, type PanelSource } from "./usePanelMotion";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  Phone,
  X,
} from "lucide-react";
import {
  aboutService,
  enquiryFor,
  homeFor,
  audiences,
  remember,
  type Person,
  type services,
} from "../discovery";
import { decisionFor } from "../nextStep";
import { suggestedQuestion } from "../serviceBrief";
import { SiteLink as Link } from "../SiteLink";
import { BrandMark } from "./AudienceTabs";

export type QuickServiceTarget = {
  person: Person;
  service: ReturnType<typeof services>[number];
};

function statusTone(label: string) {
  if (label === "Available now") return "is-live";
  if (label === "Available for groups") return "is-group";
  return "is-enquiry";
}

/**
 * 5-Second Service Completion Modal:
 * Gives any visitor a 1-click direct launch OR a prefilled, ready-to-send/copy
 * TalentGro enquiry for the exact service they picked — zero friction, 100% interruptible.
 */
export function QuickFinishModal({
  target,
  onClose: finish,
  source,
}: {
  target: QuickServiceTarget | null;
  onClose: () => void;
  source: PanelSource | null;
}) {
  const [draft, setDraft] = useState("");
  const [copyState, setCopyState] = useState<"idle" | "copied" | "manual">("idle");
  const closeRef = useRef<HTMLButtonElement>(null);
  const copyTimer = useRef<number | null>(null);
  const lastTarget = useRef<QuickServiceTarget | null>(null);
  if (target) lastTarget.current = target;

  const { overlay, present, state, onClose } = usePanelMotion(
    !!target,
    source,
    finish,
    false,
  );

  useLayoutEffect(() => {
    if (!target) return;
    if (copyTimer.current !== null) window.clearTimeout(copyTimer.current);
    const { person, service } = target;
    const topic = `${person.name} · ${service.name}`;
    const preset =
      suggestedQuestion(person, topic) ||
      decisionFor(person, service.href)?.options[0]?.question ||
      `Hello TalentGro team, I am reaching out regarding ${service.name} for ${person.nav.toLowerCase()}. Could you share next steps, schedule, and eligibility details?`;
    setDraft(preset);
    setCopyState("idle");
    closeRef.current?.focus({ preventScroll: true });
  }, [target]);

  useEffect(() => {
    return () => {
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
    };
  }, []);

  useEffect(() => {
    if (!target) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose("keyboard");
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [target, onClose]);

  const active = target ?? lastTarget.current;
  if (!present || !active) return null;

  const { person, service } = active;
  const isOrg = "planner" in person;
  const status = accessLabel(person, service);
  const subject = `${person.name} · ${service.name}`;
  const mailto = `mailto:contact@talentgroglobal.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(draft)}`;

  const hasMessage = draft.trim().length > 0;

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(`${subject}\n\n${draft}`);
      setCopyState("copied");
      if (copyTimer.current) window.clearTimeout(copyTimer.current);
      copyTimer.current = window.setTimeout(() => setCopyState("idle"), 2200);
    } catch {
      const textarea = document.getElementById(
        "wl-quick-draft",
      ) as HTMLTextAreaElement | null;
      textarea?.focus();
      textarea?.select();
      setCopyState("manual");
    }
  }

  return (
    <div
      ref={overlay}
      className="wl-cmd-backdrop"
      data-state={state}
      inert={state === "closing"}
      role="dialog"
      aria-modal="true"
      aria-labelledby="wl-quick-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose("backdrop");
      }}
    >
      <div className={`wl-quick-modal ${isOrg ? "wl-org-theme" : "wl-hubspot"}`}>
        <div className="wl-quick-head">
          <div className="wl-quick-title-group">
            <div className="wl-quick-meta">
              <span className="wl-mono-badge">{person.nav}</span>
              <span className={`wl-status-tag ${statusTone(status)}`}>
                {status}
              </span>
            </div>
            <h2 id="wl-quick-title">{serviceName(service)}</h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            className="wl-quick-close"
            aria-label="Close quick enquiry"
            onClick={() => onClose("button")}
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <div className="wl-quick-body">
          <p className="wl-quick-summary">{service.details}</p>

          {/* Direct 1-click finish options */}
          <div className="wl-quick-direct">
            {(status === "Available now" ||
              status === "Available for groups") && (
              <a
                className={isOrg ? "wl-btn-blue" : "wl-btn-primary"}
                href={service.source}
                target="_blank"
                rel="noopener noreferrer"
              >
                {service.action} on TalentGro{" "}
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
            <Link
              className="wl-btn-outline"
              href={aboutService(person, service.href)}
              onClick={() => {
                remember(person);
                onClose("external");
              }}
            >
              Read full details <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          {/* Prefilled 5-second enquiry draft */}
          <div className="wl-quick-enquiry">
            <div className="wl-quick-enquiry-head">
              <span className="wl-quick-step">
                Your message
              </span>
              <Link
                href={enquiryFor(person, service.name)}
                onClick={() => onClose("external")}
                className="wl-quick-page-link"
              >
                Contact form <ArrowUpRight size={13} aria-hidden="true" />
              </Link>
            </div>
            <label htmlFor="wl-quick-draft" className="sr-only">
              Editable enquiry message for {service.name}
            </label>
            <textarea
              id="wl-quick-draft"
              rows={3}
              value={draft}
              onChange={(e) => {
                setDraft(e.target.value);
                setCopyState("idle");
              }}
            />
            <div role="status" className={copyState === "manual" || !hasMessage ? "wl-quick-summary" : "sr-only"}>
              {!hasMessage ? "Write a message to continue." : copyState === "manual"
                ? "Automatic copying is unavailable. Copy the selected text from the message box."
                : copyState === "copied" ? "Message copied." : ""}
            </div>
            <div className="wl-quick-enquiry-actions">
              <a
                className="wl-mini-cta"
                href={hasMessage ? mailto : undefined}
                aria-disabled={!hasMessage || undefined}
              >
                <Mail size={14} aria-hidden="true" />
                Open email draft
              </a>
              <button
                type="button"
                className={`wl-mini-secondary ${copyState === "copied" ? "is-copied" : ""}`}
                disabled={!hasMessage}
                onClick={handleCopy}
              >
                {copyState === "copied" ? (
                  <>
                    <Check size={14} aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy size={14} aria-hidden="true" />
                    Copy message
                  </>
                )}
              </button>
              <a className="wl-quick-phone" href="tel:+919888877722">
                <Phone size={13} aria-hidden="true" />
                +91 98888 77722
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function WavelengthFooter({
  person,
  home,
}: {
  person: Person;
  home: boolean;
}) {
  const org = "planner" in person;
  const finder = org ? "/organizations" : "/";
  const primaryHref =
    home && !org && person.destination
      ? aboutService(person, person.destination)
      : enquiryFor(person);
  const primaryLabel = home
    ? org
      ? person.ask
      : person.id === "college"
        ? "View internships"
        : person.goal
    : "Send an enquiry";
  const secondaryLabel = home
    ? org ? "Review your shortlist" : "Contact us"
    : org ? "Explore programs" : "Explore services";

  return (
    <footer className={`wl-closing ${org ? "wl-org-theme" : "wl-hubspot"}`}>
      <div className="wl-closing-band">
        <div className="wl-closing-cta wl-container">
          <div className="wl-closing-copy landing-close">
            <h2>
              {home ? (
                <>
                  {person.closingStart}{" "}
                  <span>{person.highlight}</span>
                  {person.closingEnd === "?" ? "?" : " " + person.closingEnd}
                </>
              ) : (
                <>
                  Need help choosing a <span>TalentGro program</span>?
                </>
              )}
            </h2>
            <p className="wl-closing-sub">
              {home
                ? person.closingCopy
                : org
                  ? "Tell us about your group and what you want them to learn. We’ll suggest a program."
                  : "Tell us where you are in your studies or career. We’ll help you compare your options."}
            </p>
            <div className="wl-closing-actions">
              <Link
                className={org ? "wl-btn-blue" : "wl-btn-primary"}
                href={primaryHref}
              >
                {primaryLabel} <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <Link
                className="wl-btn-outline"
                href={!home ? finder : org ? "#program-shortlist" : "/contact-us#enquiry"}
              >
                {secondaryLabel}
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="wl-footer-body wl-container">
        <div className="wl-footer-brand">
          <Link className="wl-footer-logo" href={finder}>
            <BrandMark />
            <span>TalentGro</span>
          </Link>
          <p className="wl-footer-copy">
            Career guidance, assessments and practical skills training across India.
          </p>
          <address className="footer-contact" aria-label="Contact TalentGro">
            <a href="mailto:contact@talentgroglobal.com">
              <Mail size={17} aria-hidden="true" />contact@talentgroglobal.com
            </a>
            <a href="tel:+919888877722">
              <Phone size={17} aria-hidden="true" />+91 98888 77722
            </a>
          </address>
          <p className="footer-credentials">PARAKH-NCERT Certified · PHDCCI Campus to Corporate</p>
        </div>

        <div role="navigation" className="wl-footer-cols" aria-label="Footer">
          <div>
            <h2>{org ? "For organizations" : "For individuals"}</h2>
            {audiences(org).map((audience) => (
              <Link
                key={audience.id}
                href={homeFor(audience)}
                aria-current={home && person.id === audience.id ? "page" : undefined}
              >
                {audience.nav}
              </Link>
            ))}
            {!org && <Link href="/courses">Courses</Link>}
            <Link href="/blog">Guides &amp; resources</Link>
            <Link className="wl-footer-switch" href={org ? "/" : "/organizations"}>
              {org ? "For individuals" : "For organizations"}
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
          <div>
            <h2>TalentGro</h2>
            <Link href="/about-us">About us</Link>
            <Link href="/collaborations">Collaborations</Link>
            <Link href="/gallery">Gallery</Link>
            <Link href="/reviews">Reviews</Link>
            <Link href="/pricing">Pricing</Link>
            <Link href="/contact-us#enquiry">Send an enquiry</Link>
          </div>
        </div>
      </div>
      <div className="wl-footer-base wl-container">
        <span>© {new Date().getFullYear()} TalentGro</span>
        <div className="wl-footer-policies" role="navigation" aria-label="Policies">
          <Link href="/privacy-policy">Privacy policy</Link>
          <Link href="/terms-and-conditions">Terms &amp; conditions</Link>
          <Link href="/refund-policy">Refund policy</Link>
        </div>
        <button type="button" onClick={event => {
          document.querySelector<HTMLElement>(".tg-brand-home")?.focus({preventScroll: true});
          window.scrollTo({ top: 0, behavior: event.detail === 0 || window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
        }}>
          Back to top <ArrowUp size={15} aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
