import { expect, test } from "bun:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { people, services } from "./discovery";
import { walks } from "./walks";
import { WalkVisual } from "./WalkVisual";
import { comparisons } from "./StoryExamples";
import { pages } from "./articles";
import directory from "./directory.json";

for (const person of people) {
  const { id } = person;
  test(id + " guide has a source and a distinct visual for each topic", () => {
    const { steps, source } = walks[id];
    expect(new URL(source).origin).toBe("https://talentg.io");
    const visuals = steps.map(({ visual }) => {
      const html = renderToStaticMarkup(createElement(WalkVisual, { visual }));
      expect(html).toContain("<figcaption>");
      expect(html).not.toMatch(/NaN|undefined|Infinity/);
      for (const line of visual.slice(2).flat())
        expect(html).toContain(line.replaceAll("&", "&amp;"));
      return html;
    });
    expect(new Set(visuals).size).toBe(steps.length);
    const [, ...options] = comparisons[id];
    for (const [, href] of options)
      expect(services(person).some((service) => service.href === href)).toBe(
        true,
      );
  });
}

test("every course and article links to the corresponding TalentGro publication", () => {
  const courses = directory.filter((p) => p.path.startsWith("/courses/"));
  for (const course of courses) {
    expect(course.links["Published course details"]).toMatch(
      /^https:\/\/talentg\.io\/(courses|programs)\//,
    );
    expect(course.modules.length).toBeGreaterThan(0);
  }
  for (const page of pages)
    expect(page.source).toStartWith("https://talentg.io/blog/");
  expect(new Set(pages.map((p) => p.source)).size).toBe(pages.length);
});
