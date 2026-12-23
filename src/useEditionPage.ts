import { useEffect, useReducer } from "react";
import { siteBase } from "./SiteLink";
import { entries, institutions } from "./Directory";
import { pages } from "./articles";
import { current, people, enquiryFor, searchable, remember } from "./discovery";
import { audienceForService } from "./serviceBrief";
export function useEditionPage() {
  const [, refresh] = useReducer((n) => n + 1, 0);
  useEffect(() => {
    window.addEventListener("popstate", refresh);
    return () => window.removeEventListener("popstate", refresh);
  }, []);
  const path = location.pathname.slice(siteBase().length).replace(/\/$/, "");
  const params = new URLSearchParams(location.search);
  const home = !path || path === "/organizations";
  const explicit = people.find((p) => p.id === params.get("audience"));
  const article = pages.find(page => page.path === path);
  const preferred = current(
    path === "/organizations" || institutions.includes(path) ||
      article?.group === "Organizations" || path === "/blog/mentor-feedback",
  );
  const route =
    path === "/career-counselling" &&
    (params.get("for") === "professionals" || preferred.id === "professional")
      ? path + "?for=professionals"
      : path;
  const entry = entries.find((p) => p.path === route);
  const requested =
    audienceForService(route, explicit ?? preferred) ?? explicit;
  const person = home ? preferred : (requested ?? preferred);
  const service = searchable(person).find((p) => p.href === route);
  const contact =
    path === "/contact-us"
      ? "#enquiry"
      : service || explicit
        ? enquiryFor(person, service?.name)
        : "/contact-us#enquiry";
  const dark =
    path === "/organizations" ||
    (!!entry && "planner" in person && (!!service || path === "/contact-us"));
  useEffect(() => {
    if (!home) return;
    if (explicit) remember(person);
    document.title =
      (explicit
        ? person.nav
        : dark
          ? "For organizations"
          : "Career guidance and practical training") + " | TalentGro Global";
    if (location.hash)
      document
        .getElementById(location.hash.slice(1))
        ?.scrollIntoView({ behavior: "instant" });
  }, [home, person, explicit, dark]);
  const library =
    path === "/docs" || path === "/blog" || !!article;
  return { refresh, home, person, entry, requested, contact, dark, library };
}
