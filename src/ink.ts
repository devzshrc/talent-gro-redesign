import assessment from "./media/ink/assessment.webp";
import counselling from "./media/ink/counselling.webp";
import skills from "./media/ink/skills.webp";
import research from "./media/ink/research.webp";
import portfolio from "./media/ink/portfolio.webp";
import internship from "./media/ink/internship.webp";
import school from "./media/ink/school.webp";
import college from "./media/ink/college.webp";
import university from "./media/ink/university.webp";
import leadership from "./media/ink/leadership.webp";
import ai from "./media/ink/ai.webp";
import training from "./media/ink/training.webp";
import hiring from "./media/ink/hiring.webp";
import reading from "./media/ink/reading.webp";
import writing from "./media/ink/writing.webp";
import partnership from "./media/ink/partnership.webp";
export const individualArt = [
  assessment,
  counselling,
  skills,
  research,
  portfolio,
  internship,
];
export const organizationArt = [
  school,
  college,
  university,
  leadership,
  ai,
  training,
  hiring,
];
export { reading, writing, partnership };

// The color layer follows the same image bounds as the monochrome drawing.
export const accents = new Map([
  [assessment, "polygon(29% 22%, 72% 22%, 89% 35%, 89% 61%, 29% 61%)"], // binoculars
  [counselling, "inset(54% 0 0 50%)"], // mentor's jacket
  [skills, "inset(25% 65% 41% 0)"], // backpack
  [research, "inset(69% 0 22% 56%)"], // specimen
  [portfolio, "inset(53% 28% 28% 53%)"], // sun
  [internship, "inset(0 0 62% 56%)"], // paper plane
  [school, "inset(0 20% 76% 40%)"], // flag
  [college, "inset(34% 38% 50% 33%)"], // gate roof
  [
    university,
    "polygon(46% 0,56% 0,56% 16%,63% 25%,63% 40%,38% 40%,38% 25%,46% 16%)",
  ], // dome
  [leadership, "inset(0 0 64% 47%)"], // summit flag
  [ai, "inset(70% 42% 0 0)"], // laptop
  [training, "inset(0 0 37% 46%)"], // growth chart
  [hiring, "inset(0)"], // magnifying glass
]);
