import { accessLabel } from "./discovery";
import { useState } from "react";
import { Search, ChevronDown } from "lucide-react";
import { menu } from "./content.json";
import {
  platforms,
  searchServices,
  enquiryFor,
  audiences,
  current,
  homeFor,
  aboutService,
  remember,
  services,
  featuredServices,
  type Person,
} from "./discovery";
import { ServicePortrait } from "./ServicePortrait";
import "./discovery.css";

export function DiscoveryMenu({
  selected,
  organization,
  contact,
  mobile,
  active,
  set,
  close,
}: {
  selected?: Person;
  organization: boolean;
  contact: string;
  mobile: boolean;
  active: number;
  set: (i: number) => void;
  close: () => void;
}) {
  const [query, search] = useState("");
  const profile = selected ?? current(organization);
  const labels = ["Services", "Resources", "About us"];
  const [expanded, expand] = useState(false);
  const resources = [
    ["Guides", "Practical guides", "/docs"],
    ...menu.slice(9, 11),
    ["Join as a Mentor", "Support learners", "/join-as-mentor"],
  ];
  const matches = searchServices(profile, query).filter(
    ({ person }) => "planner" in person === organization,
  );
  const results = expanded ? matches : matches.slice(0, 5);
  function link(person: Person, s: ReturnType<typeof services>[number]) {
    return (
      <a
        key={person.id + s.href}
        href={aboutService(person, s.href)}
        onClick={() => remember(person)}
      >
        {s.name}
        <small>
          {active === 8 && query.trim() ? person.name + " · " : ""}
          {accessLabel(person, s)}
        </small>
      </a>
    );
  }
  return (
    <nav
      className={mobile ? "show" : ""}
      onClick={(e) => {
        if ((e.target as Element).closest("a")) close();
      }}
    >
      {labels.map((name, i) => {
        return (
          <div key={name} className="navSlot">
            <button
              aria-expanded={active === i}
              onClick={() => set(active === i ? -1 : i)}
            >
              {name}
              <ChevronDown size={14} />
            </button>
            {active === i && (
              <div
                className={
                  i === 0
                    ? "dropdown menuPanel"
                    : "dropdown menuPanel menuCompact"
                }
              >
                {i === 0 ? (
                  <div className="exploreGroups">
                    <div>
                      <strong>
                        {organization ? "Organizations" : "Individuals"}
                      </strong>
                      {audiences(organization).map((group) => (
                        <a
                          key={group.id}
                          href={homeFor(group) + "#our-solutions"}
                          onClick={() => remember(group)}
                        >
                          <ServicePortrait art={group.icon} />
                          {group.nav}
                        </a>
                      ))}
                    </div>
                  </div>
                ) : (
                  (name === "Resources" ? resources : menu.slice(11)).map(
                    ([label, , href]) => (
                      <a key={href} href={href}>
                        {label}
                      </a>
                    ),
                  )
                )}
              </div>
            )}
          </div>
        );
      })}
      {mobile && (
        <a className="mobileContact" href={contact}>
          Contact us
        </a>
      )}
      <div className="navSlot">
        <button
          aria-label="Search services"
          aria-expanded={active === 8}
          onClick={() => set(active === 8 ? -1 : 8)}
        >
          <Search size={17} />
          <span className="searchCaption">Search services</span>
        </button>
        {active === 8 && (
          <div className="dropdown searchServices">
            <input
              type="search"
              autoFocus
              aria-label="Find a service"
              placeholder="Search services or goals"
              value={query}
              onChange={(e) => {
                search(e.target.value);
                expand(false);
              }}
            />
            {query.trim() ? (
              results.map(({ person, product }) => link(person, product))
            ) : (
              <>
                <p className="searchHint">For {profile.nav.toLowerCase()}</p>
                {featuredServices(profile)
                  .slice(0, 3)
                  .map((s) => link(profile, s))}
              </>
            )}
            {query.trim() && matches.length > 5 && (
              <button
                className="moreResults"
                aria-expanded={expanded}
                onClick={() => expand(!expanded)}
              >
                {expanded
                  ? "Show fewer results"
                  : "Show all " + matches.length + " results"}
              </button>
            )}
            {query.trim() && !matches.length && (
              <>
                <p className="searchHint" role="status">
                  No matching services. Try a shorter phrase.
                </p>
                <a href={homeFor(profile) + "#our-solutions"}>
                  All options for {profile.nav.toLowerCase()}
                </a>
                <a href={enquiryFor(profile)}>Ask TalentGro for help</a>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
export function Login({
  active,
  set,
}: {
  active: number;
  set: (i: number) => void;
}) {
  return (
    <div className="loginMenu">
      <button
        className="btn"
        aria-expanded={active === 9}
        onClick={() => set(active === 9 ? -1 : 9)}
      >
        Log in <ChevronDown size={14} />
      </button>
      {active === 9 && (
        <div className="dropdown">
          {platforms.map(([name, desc, url]) => (
            <a key={url} href={url}>
              {name}
              <small>{desc}</small>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
