import { describe, expect, test } from "bun:test";
import directory from "./directory.json";
import {
  people,
  audiences,
  coreAudiences,
  services,
  featuredServices,
  searchable,
  searchServices,
  platforms,
  enquiryFor,
  homeFor,
  aboutService,
} from "./discovery";
const routes = directory.map((page) => page.path);
describe("TalentGro discovery", () => {
  test("every audience has one home and unique product destinations", () => {
    expect(audiences(false)).toHaveLength(3);
    expect(audiences(true)).toHaveLength(4);
    expect(new Set(routes).size).toBe(routes.length);
    for (const person of people) {
      const home = new URL(homeFor(person), "https://local.invalid");
      expect(home.searchParams.get("audience")).toBe(person.id);
      const options = searchable(person);
      expect(new Set(options.map((item) => item.href)).size).toBe(
        options.length,
      );
      for (const product of options) {
        expect(routes).toContain(product.href);
        const url = new URL(aboutService(person, product.href), home);
        expect(url.searchParams.get("audience")).toBe(person.id);
        if (product.href.includes("?for="))
          expect(url.searchParams.get("for")).toBe("professionals");
      }
    }
  });
  test("core navigation and service order follow the positioning brief", () => {
    const core = [...coreAudiences(false), ...coreAudiences(true)];
    expect(core.map((p) => p.id)).toEqual([
      "school", "college", "professional", "schools", "campus",
    ]);
    const first = (person: typeof people[number], count: number) =>
      services(person).slice(0, count).map((s) => s.href);
    expect(first(people[0], 4)).toEqual([
      "/assessments", "/career-counselling", "/study-abroad", "/school-courses",
    ]);
    expect(first(people[1], 4)).toEqual([
      "/internship", "/college-courses", "/university-finder", "/assessments",
    ]);
    expect(first(people[2], 2)).toEqual(["/professional-courses", "/resume-builder"]);
    expect(first(people[3], 2)).toEqual(["/holistic-progress-card", "/schools"]);
    expect(first(people[4], 3)).toEqual(["/colleges", "/universities", "/internship"]);
  });
  test("featured services put live options first and retain every audience link", () => {
    for (const person of people) {
      const list = services(person);
      const featured = featuredServices(person);
      expect(featured).toEqual([
        ...list.filter(s => s.status === "Available now"),
        ...list.filter(s => s.status !== "Available now"),
      ]);
      expect(featured.slice(0, 3)).toHaveLength(Math.min(3, list.length));
    }
  });
  test("audience messages lead to a relevant service or a named enquiry", () => {
    expect(new Set(people.map((p) => p.heading)).size).toBe(people.length);
    for (const person of people) {
      const contact = new URL(enquiryFor(person), "https://local.invalid");
      expect(contact.searchParams.get("audience")).toBe(person.id);
      expect(contact.searchParams.get("topic")).toContain(person.topic);
      expect(contact.hash).toBe("#enquiry");
      if (person.destination)
        expect(services(person).map((s) => s.href)).toContain(person.destination);
    }
  });
  test("each service enquiry preserves the audience and subject", () => {
    for (const person of people) {
      for (const service of searchable(person)) {
        const contact = new URL(enquiryFor(person, service.name), "https://local.invalid");
        expect(contact.pathname).toBe("/contact-us");
        expect(contact.searchParams.get("audience")).toBe(person.id);
        expect(contact.searchParams.get("topic")).toBe(person.name + " · " + service.name);
        expect(contact.hash).toBe("#enquiry");
      }
    }
  });
  test("only confirmed programs advertise availability", () => {
    for (const person of people) for (const item of services(person)) {
      expect(item.status).toBe(person.id === "government" ? "Enquiry only" : "Available now");
      expect(item.source).toStartWith("https://talentg.io/");
      expect(["/jobs", "/portfolio", "/staffing"]).not.toContain(item.href);
    }
  });
  test("assessment status and entrepreneurship reflect eligibility", () => {
    for (const person of audiences(false)) {
      const list = searchable(person);
      expect(list.find((s) => s.href === "/aptitude-assessment")?.status).toBe(
        person.id === "school" ? "Available now" : "Coming soon",
      );
      expect(list.find((s) => s.href === "/assessments")?.status).toBe(
        "Available now",
      );
      expect(list.some((s) => s.href === "/courses/startup-launchpad")).toBe(
        person.id !== "school",
      );
      expect(list.some((s) => s.href === "/courses/future-founder")).toBe(
        person.id === "school",
      );
    }
  });
  test("login separates individual and licensed learners", () => {
    expect(platforms.map((p) => p[2])).toEqual([
      "https://app.talentg.io",
      "https://school.talentg.io",
      "https://campus.talentg.io",
    ]);
  });
});

test("search prioritizes relevant services and keeps the audience", () => {
  for (const [profile, query, href] of [
    [people[0], "career counseling", "/career-counselling"],
    [people[1], "online internship", "/internship"],
    [people[2], "résumé", "/resume-builder"],
    [people[3], "teacher training", "/faculty-development"],
    [people[3], "HPC", "/holistic-progress-card"],
    [people[4], "internships", "/internship"],
  ] as const) {
    const first = searchServices(profile, query)[0];
    expect(first?.person.id).toBe(profile.id);
    expect(first?.product.href).toBe(href);
  }
  expect(searchServices(people[1], "  ")).toEqual([]);
  expect(searchServices(people[1], "zzzzz")).toEqual([]);
  expect(searchServices(people[2], "HPC")[0]?.person.id).toBe("schools");
});

test("natural language searches reach the relevant service", () => {
  for (const [query,id,href] of [
    ["intern", "college", "/internship"],
    ["How do I get an internship?", "college", "/internship"],
    ["internships for college students","college","/internship"],
    ["I want to change careers","professional","/professional-courses"],
    ["Future Founders for class 10","school","/school-courses"],
    ["class 8","school","/assessments"],
    ["subject choice","school","/assessments"],
    ["training for teachers","schools","/faculty-development"],
    ["student report card","schools","/holistic-progress-card"],
    ["campus access","college","/internship"],
  ]) {
    const match = searchServices(people[0],query!)[0];
    expect([match?.person.id,match?.product.href]).toEqual([id,href]);
  }
});
