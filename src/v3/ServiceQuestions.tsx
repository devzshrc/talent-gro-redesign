import { useRef, useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { aboutService, enquiryFor, remember, services, type Person } from "../discovery";
import { SiteLink as Link } from "../SiteLink";
import { serviceName } from "./serviceName";
import { FaqSpotIllustration } from "./VisualScenes";

export function ServiceQuestions({ person }: { person: Person }) {
  const [open, setOpen] = useState<number[]>([]);
  const questions = services(person);
  const list = useRef<HTMLDivElement>(null);
  const org = "planner" in person;
  const contact = (
    <Link className="wl-text-link" href={enquiryFor(person)}>
      Contact TalentGro <ArrowRight size={15} aria-hidden="true" />
    </Link>
  );

  return (
    <section className="wl-section wl-container" id="faq" tabIndex={-1} aria-labelledby="faq-title">
      <div className="wl-faq-layout">
        <div className="wl-faq-intro">
          <h2 id="faq-title">Frequently asked questions</h2>
          {contact}
          <FaqSpotIllustration organization={org} />
        </div>
        <div>
          <div className="wl-faq-list" id="service-questions" ref={list}>
            {questions.map((service, i) => {
              const expanded = open.includes(i);
              const id = `wl-${org ? "org" : "ind"}-faq-${i}`;
              return (
                <div className={`wl-faq-item${expanded ? " is-open" : ""}`} key={service.href}
                  onKeyDown={event => {
                    if (event.key !== "Escape" || !expanded) return;
                    event.stopPropagation();
                    event.currentTarget.querySelector("button")?.focus();
                    setOpen(items => items.filter(n => n !== i));
                  }}>
                  <h3>
                    <button type="button" className="wl-faq-trigger" aria-expanded={expanded} aria-controls={id}
                      onKeyDown={event => {
                        const triggers = list.current?.querySelectorAll<HTMLButtonElement>(".wl-faq-trigger");
                        if (!triggers || event.metaKey || event.ctrlKey || event.altKey) return;
                        const count = triggers.length;
                        const target = { ArrowDown: (i + 1) % count, ArrowUp: (i + count - 1) % count,
                          Home: 0, End: count - 1 }[event.key];
                        if (target === undefined) return;
                        event.preventDefault();
                        triggers[target]?.focus();
                      }}
                      onClick={() => setOpen(items => items.includes(i) ? items.filter(n => n !== i) : [...items, i])}>
                      <span>{service.goal}</span>
                      <ChevronDown size={18} aria-hidden="true" />
                    </button>
                  </h3>
                  <div id={id} className="wl-faq-body" inert={!expanded}>
                    <div>
                      <div className="wl-faq-inner">
                        <p>{service.details}</p>
                        <Link href={aboutService(person, service.href)} onClick={() => remember(person)}>
                          {serviceName(service)} <ArrowRight size={14} aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="faq-contact">Still have questions? {contact}</div>
        </div>
      </div>
    </section>
  );
}
