import { stories } from "./content.json";

export const learners = [
  { id: 3, icon: 0, start: "From live" },
  { id: 1, icon: 2, start: "During this internship", end: " Here's what" },
  { id: 2, icon: 1, start: "I am very" },
  { id: 4, icon: 3, start: "Mrs Indu" },
  { id: 5, icon: 4, start: "I'm proud", end: " 🚀" },
  { id: 0, icon: 5 },
  { id: 6, icon: 6 },
].map(({ id, icon, start, end }) => {
  const full = stories[id * 3 + 1]!;
  const first = start ? full.indexOf(start) : 0;
  const last = end ? full.indexOf(end) : full.length;
  return {
    name: stories[id * 3 + 2]!,
    program: stories[id * 3]!,
    full,
    quote: first >= 0 && last > first ? full.slice(first, last) : full,
    icon,
  };
});
