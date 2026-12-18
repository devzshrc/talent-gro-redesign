import { test, expect } from "bun:test";
import { people, services, accessLabel } from "./discovery";
import { decisionFor, draftFor, draftQuestion } from "./nextStep";
test("a choice creates a draft for that audience and service only", () => {
  for (const person of people)
    for (const service of services(person)) {
      const guide = decisionFor(person, service.href);
      if (!guide) continue;
      for (const [i, option] of guide.options.entries()) {
        const url = new URL(
          draftFor(person, service.name, i),
          "https://example.com",
        );
        expect(url.hash).toBe("#enquiry");
        expect(url.searchParams.get("audience")).toBe(person.id);
        const topic = url.searchParams.get("topic")!;
        expect(
          draftQuestion(person, topic, url.searchParams.get("choice")),
        ).toBe(option.question);
        expect(draftQuestion(person, topic, "-1")).toBeUndefined();
        expect(draftQuestion(person, topic, "99")).toBeUndefined();
        expect(draftQuestion(person, "Unknown", "1")).toBeUndefined();
      }
    }
});
test("a learner sees the college access requirement before opening an internship", () => {
  for (const person of [people[1], people[4]]) {
    const option = services(person).find((s) => s.href === "/internship")!;
    expect(accessLabel(person, option)).toBe(
      person.id === "college" ? "Apply directly" : "Available for groups",
    );
  }
});
