import { expect, test } from "bun:test";
import { enquiryFor, people, searchable } from "./discovery";
import {
  audienceForService,
  exampleFor,
  serviceBrief,
  suggestedQuestion,
} from "./serviceBrief";

test("each service keeps its audience, question and example destination", () => {
  for (const person of people) {
    for (const service of searchable(person)) {
      const [summary, question, example] = serviceBrief(person, service);
      expect(summary).not.toBe(service.goal);
      expect(question.endsWith("?")).toBe(true);
      expect(audienceForService(service.href, person)).toBe(person);
      const contact = new URL(
        enquiryFor(person, service.name),
        "https://local.invalid",
      );
      expect(
        suggestedQuestion(person, contact.searchParams.get("topic")!),
      ).toBe(question);
      if (example) {
        const link = new URL(exampleFor(person), "https://local.invalid");
        expect(link.hash).toBe("#walkthrough");
        expect(link.searchParams.get("audience")).toBe(person.id);
      }
    }
    expect(suggestedQuestion(person, "Unrecognised topic")).toBe("");
  }
});

test("a direct product URL overrides an unrelated saved audience", () => {
  for (const person of people) {
    for (const service of searchable(person)) {
      const resolved = audienceForService(service.href, people[5])!;
      expect(searchable(resolved).some((s) => s.href === service.href)).toBe(
        true,
      );
    }
  }
  expect(audienceForService("/contact-us", people[0])).toBeUndefined();
});
