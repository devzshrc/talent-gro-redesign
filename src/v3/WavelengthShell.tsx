import { serviceName } from "./serviceName";
import { accessLabel } from "./availability";
import { usePanelMotion, type PanelSource } from "./usePanelMotion";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  ArrowRight,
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
  people,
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

/**
 * Unified Wavelength Dark Closing CTA + Sweeping Tracks + Clean Footer.
 * Shared across EVERY V3 page (Individuals, Organizations, Detail pages, Docs/Blog)
 * for 100% visual continuity.
 */
export function WavelengthFooter({
  person,
  home,
}: {
  person: Person;
  home: boolean;
}) {
  const org = "planner" in person;

  return (
    <footer className={`wl-closing ${org ? "wl-org-theme" : "wl-hubspot"}`}>
      <div className="wl-closing-cta wl-container">
        <div className={`wl-closing-copy ${home ? "landing-close" : ""}`}>
          {home ? (
            org ? (
              <>
                <h2>
                  Ready to plan your{" "}
                  <span className="wl-blue-on-dark">institutional program</span>
                  ?
                </h2>
                <p className="wl-closing-sub">
                  Share who it is for and when you want to start.
                </p>
                <div className="wl-closing-actions">
                  <Link className="wl-btn-blue" href={enquiryFor(person)}>
                    Discuss a program <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                  <Link className="wl-btn-charcoal" href="/contact-us#enquiry">
                    Contact Us
                  </Link>
                </div>
              </>
            ) : (
              <>
                <h2>
                  {person.closingStart}{" "}
                  <span className="wl-hs-on-dark">{person.highlight}</span>
                  {person.closingEnd === "?" ? "?" : " " + person.closingEnd}
                </h2>
                <p className="wl-closing-sub">{person.closingCopy}</p>
                <div className="wl-closing-actions">
                  <Link
                    className="wl-btn-primary"
                    href={
                      person.destination
                        ? aboutService(person, person.destination)
                        : enquiryFor(person)
                    }
                  >
                    {person.goal} <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                  <Link className="wl-btn-charcoal" href="/contact-us#enquiry">
                    Contact Us
                  </Link>
                </div>
              </>
            )
          ) : (
            <>
              <h2>
                Need help picking the right{" "}
                <span className={org ? "wl-blue-on-dark" : "wl-hs-on-dark"}>
                  TalentGro program
                </span>
                ?
              </h2>
              <p className="wl-closing-sub">
                Share your stage or group size and our team will suggest the
                right program.
              </p>
              <div className="wl-closing-actions">
                <Link
                  className={org ? "wl-btn-blue" : "wl-btn-primary"}
                  href={enquiryFor(person)}
                >
                  Talk to TalentGro <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link
                  className="wl-btn-charcoal"
                  href={org ? "/organizations" : "/"}
                >
                  Back to finder
                </Link>
              </div>
            </>
          )}
        </div>
      </div>

      <div className="wl-footer-divider wl-container" aria-hidden="true" />

      <div className="wl-footer-body wl-container">
        <div className="wl-footer-brand">
          <Link className="wl-footer-logo" href={org ? "/organizations" : "/"}>
            <BrandMark />
            <span>TalentGro</span>
          </Link>
          <p className="wl-footer-copy">
            Career guidance, assessments and practical skills training across India.
          </p>
          <div className="wl-footer-creds">
            <span className="wl-cred-chip">PARAKH-NCERT Certified</span>
            <span className="wl-cred-chip">PHDCCI Campus to Corporate</span>
          </div>
        </div>

        <div role="navigation" className="wl-footer-cols" aria-label="Footer">
          {org ? (
            <div>
              <h2>Programs</h2>
              <Link href={homeFor(people[3])}>Schools</Link>
              <Link href={homeFor(people[4])}>Colleges &amp; Universities</Link>
              <Link href={homeFor(people[5])}>Employers</Link>
              <Link href={homeFor(people[6])}>Government</Link>
              <Link href="/">For Individuals</Link>
              <Link href="/collaborations">Collaborations</Link>
            </div>
          ) : (
            <div>
              <h2>Explore</h2>
              <Link href={homeFor(people[0])}>School Students</Link>
              <Link href={homeFor(people[1])}>College Students</Link>
              <Link href={homeFor(people[2])}>Working Professionals</Link>
              <Link href="/organizations">For Organizations</Link>
              <Link href="/courses">Courses</Link>
              <Link href="/blog">Guides &amp; Resources</Link>
            </div>
          )}
          <div>
            <h2>TalentGro</h2>
            <Link href="/pricing">Pricing</Link>
            <Link href="/reviews">Reviews</Link>
            <Link href="/about-us">About us</Link>
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms-and-conditions">Terms &amp; Conditions</Link>
            <Link href="/refund-policy">Refund Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
