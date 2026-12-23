import { serviceName } from "./serviceName";
import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from "@ui-sdk/react/tabs";
import { ArrowRight } from "lucide-react";
import { aboutService, audiences, remember, services, type Person } from "../discovery";
import { SiteLink as Link } from "../SiteLink";
import { conciseCopyFor } from "./scannableCopy";
import { ServiceArt } from "./ServiceArt";

export function ProductExplorer({
  person, onSelectAudience, onQuickFinish,
}: {
  person: Person;
  onSelectAudience: (next: Person) => void;
  onQuickFinish: (p: Person, s: ReturnType<typeof services>[number]) => void;
}) {
  const org = "planner" in person;
  const groups = audiences(org);
  return (
    <section className="wl-section wl-container" id="our-solutions" tabIndex={-1}>
      <h2>{org ? "Explore programs" : "Explore services"}</h2>
      <Tabs value={person.id} activation="manual" onValueChange={(id) => {
        const group = groups.find(p => p.id === id);
        if (group && group !== person) onSelectAudience(group);
      }}>
        <TabsList className="explore-tabs" aria-label={org ? "Organization type" : "Career stage"}>
          <TabsIndicator className="explore-marker" />
          {groups.map(group => (
            <TabsTab key={group.id} value={group.id}>{group.nav}</TabsTab>
          ))}
        </TabsList>
        {groups.map(group => (
          <TabsPanel key={group.id} value={group.id}>
            {person.id === group.id && <div className="wl-service-cards">
              {services(person).map(s => (
                <article className="wl-service-card" key={s.href}>
                  <ServiceArt href={s.href} />
                  <div className="wl-service-card-body">
                    <h3>
                      <Link href={aboutService(person, s.href)} onClick={() => remember(person)}>
                        {serviceName(s)} <ArrowRight size={17} aria-hidden="true" />
                      </Link>
                    </h3>
                    <p className="wl-service-desc">{conciseCopyFor(s.href, person, s.details).oneLiner}</p>
                    <button className="wl-card-primary" type="button"
                      aria-label={`Enquire about ${serviceName(s)}`} onClick={() => onQuickFinish(person, s)}>
                      Enquire
                    </button>
                  </div>
                </article>
              ))}
            </div>}
          </TabsPanel>
        ))}
      </Tabs>
    </section>
  );
}
