import { createRoot } from "react-dom/client";
import { ArrowUpRight } from "lucide-react";
import { Edition, icon } from "../v4/Edition";
import { aboutService, audiences, enquiryFor, homeFor, services, type Person } from "../discovery";
import { SiteLink } from "../SiteLink";
import "./pathways.css";

function Pathways({ person, refresh }: {person: Person; refresh: () => void}) {
  const org = "planner" in person;
  const programs = services(person).slice(0,5);
  return <>
    <div className="pathScene">
      <div className="pathStage">
        <svg className="pathRibbon" viewBox="0 0 1280 650" preserveAspectRatio="none" aria-hidden="true">
          <path d="M-30 365C80 550 391 546 566 373S1010 135 1310 283" fill="none" stroke="currentColor" strokeWidth="24"/>
        </svg>
        <h1>{person.heading}</h1>
        <div className="pathPortrait" aria-hidden="true"><div/></div>
        <div className="pathPoints">
          {programs.map(s=><SiteLink key={s.href} href={aboutService(person,s.href)}>{s.name}</SiteLink>)}
        </div>
        <SiteLink className="pathStart" href={person.destination ? aboutService(person, person.destination) : enquiryFor(person)}>{person.goal}</SiteLink>
      </div>
    </div>
    <div className="pathSummary">
      <p>{person.copy}</p>
      <div className="pathGroups" role="navigation" aria-label="Choose your group">
        {audiences(org).map(p => <SiteLink key={p.id} href={homeFor(p)+"#our-solutions"}
          aria-current={person.id === p.id ? "page" : undefined}
          onClick={event => {
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button) return;
            event.preventDefault();
            history.pushState(null, "", event.currentTarget.href);
            refresh();
            requestAnimationFrame(() => document.getElementById("our-solutions")?.scrollIntoView());
          }}>
          <strong>{p.nav}</strong><span>{p.detail}</span>
          {(() => {const Art=icon(p.destination || (p.id==="schools"?"/school":"/college"));return <Art strokeWidth={1.2}/>})()}
          <ArrowUpRight size={24}/>
        </SiteLink>)}
      </div>
      <span>Explore TalentGro</span>
      <h2>Programs for {person.nav.toLowerCase()}</h2>
    </div>
  </>;
}

createRoot(document.getElementById("edition")!).render(<Edition Intro={Pathways}/>);
