import { siteBase } from "./SiteLink";

export const platforms = [
  [
    "Individual learner",
    "You joined on your own",
    "https://app.talentg.io",
  ],
  [
    "School learner",
    "Your school provided access",
    "https://school.talentg.io",
  ],
  [
    "College or university learner",
    "Your campus provided access",
    "https://campus.talentg.io",
  ],
] as const;
export const people = [
  {
    id: "school",
    exampleLink: "Compare study options",
    name: "School student",
    nav: "School students",
    icon: "school",
    detail: "Class 6 onwards",
    heading: "Choose subjects that fit your strengths",
    copy: "Choosing subjects? From Class 6, use TG Career SPACE to explore your strengths, interests and career options.",
    explore: "Compare study paths",
    ask: "Ask about guidance",
    topic: "Study guidance",
    closingStart: "What could your",
    highlight: "strengths",
    closingEnd: "tell you?",
    closingCopy: "Use TG Career SPACE to compare your strengths, interests and study options.",
    goal: "Explore the assessments",
    destination: "/assessments",
    path: "Study in India or study abroad",
    story: 5,
  },
  {
    id: "college",
    exampleLink: "How internships work",
    name: "College student",
    nav: "College students",
    icon: "campus",
    detail: "Internships and skills",
    heading: "Work on a project with a mentor",
    copy: "Apply directly for an online, hybrid or in-person internship. Your college can also arrange a group internship.",
    explore: "View internships",
    ask: "Ask about internships",
    topic: "Internship applications",
    closingStart: "Ready for your first",
    highlight: "project",
    closingEnd: "?",
    closingCopy: "Explore internship fields and formats. Ask your placement office which projects count towards your degree.",
    goal: "See how to join",
    destination: "/internship",
    path: "Placement, your own business, study abroad or higher studies in India",
    story: 1,
  },
  {
    id: "professional",
    exampleLink: "Compare course topics",
    name: "Working professional",
    nav: "Professionals",
    icon: "jobs",
    detail: "Skills and career changes",
    heading: "Build skills for your next role",
    copy: "Compare course topics in automation, digital marketing and workplace communication.",
    explore: "See career options",
    ask: "Ask about courses",
    topic: "Professional course availability",
    closingStart: "Which",
    highlight: "skill",
    closingEnd: "comes next?",
    closingCopy: "Compare course topics and ask about class times, fees and project work.",
    goal: "Compare courses",
    destination: "/professional-courses",
    path: "A career in India or a career abroad",
    story: 6,
  },
  {
    id: "schools",
    exampleLink: "Explore workshop topics",
    name: "School",
    nav: "Schools",
    icon: "teacher",
    detail: "Students and teachers",
    heading: "Make student progress easier to see",
    copy: "TalentGro mentors lead teacher workshops. See how teachers can use student work to track progress after a lesson.",
    explore: "See school programs",
    ask: "Plan a workshop",
    topic: "Faculty development for school teachers",
    closingStart: "Plan a",
    highlight: "workshop",
    closingEnd: "for your teachers",
    closingCopy: "Tell us what your teachers want to practise, how many will attend and which dates work for you.",
    goal: "Discuss a workshop",
    destination: "",
    planner: 0,
  },
  {
    id: "campus",
    exampleLink: "Plan a campus program",
    name: "College or university",
    nav: "Colleges & universities",
    icon: "university",
    detail: "Students and faculty",
    heading: "Prepare students for the workplace",
    copy: "Combine vocational training with group internships. Give students a project they can explain in a placement interview.",
    explore: "See campus programs",
    ask: "Plan group training",
    topic: "Campus training and group internships",
    closingStart: "What should your",
    highlight: "students",
    closingEnd: "be able to do?",
    closingCopy: "Tell us which skills students need, how many will take part and when the semester starts.",
    goal: "Plan a campus program",
    destination: "",
    planner: 1,
  },
  {
    id: "employer",
    exampleLink: "Explore training topics",
    name: "Employer",
    nav: "Employers",
    icon: "employers",
    detail: "Workforce training",
    heading: "Develop your team’s skills",
    copy: "Work with TalentGro to plan training around your organization’s needs.",
    explore: "See training options",
    ask: "Ask about training",
    topic: "Corporate training",
    closingStart: "What does your",
    highlight: "team",
    closingEnd: "need to learn?",
    closingCopy: "Explore AI readiness, digital skills and training tailored to your team.",
    goal: "Explore corporate training",
    destination: "/corporates",
    planner: 3,
  },
  {
    id: "government",
    exampleLink: "Review training needs",
    name: "Government",
    nav: "Government",
    icon: "government",
    detail: "Public institutions",
    heading: "Explore training for public institutions",
    copy: "Ask about training for your public institution.",
    explore: "Discuss training",
    ask: "Discuss training",
    topic: "Government education programs",
    closingStart: "Who needs",
    highlight: "training",
    closingEnd: "in your district?",
    closingCopy: "Identify the teachers who need training, the topic and the group size. Ask about dates.",
    goal: "Review teacher training",
    destination: "/government-teachers",
    planner: 5,
  },
] as const;
export type Person = (typeof people)[number];
export const audiences = (org: boolean) =>
  org ? people.slice(3) : people.slice(0, 3);
export const homeFor = (p: Person) =>
  ("planner" in p ? "/organizations" : "/") + "?audience=" + p.id;
export const coreAudiences = (org: boolean) =>
  audiences(org).filter((p) => p.id !== "employer" && p.id !== "government");
function preferenceKey(org: boolean) {
  const base = siteBase();
  const edition = base ? `tg:${base.slice(1)}:` : "tg:";
  return edition + (org ? "org" : "learner");
}
export function remember(p: Person) {
  try {
    localStorage.setItem(preferenceKey("planner" in p), p.id);
  } catch {}
}
export function current(org: boolean) {
  const list = audiences(org);
  let saved: string | null = null;
  try {
    saved = localStorage.getItem(preferenceKey(org));
  } catch {}
  const requested = new URLSearchParams(location.search).get("audience");
  return (
    list.find((p) => p.id === requested) ??
    list.find((p) => p.id === saved) ??
    list[org ? 0 : 1]!
  );
}
import published from "./published.json";
import inventory from "./catalog.json";
const live = "Available now";
export function listing(person: Person, href: string, art: number) {
  const fact = published[href as keyof typeof published];
  const campus = person.id === "campus" && ["/faculty-development","/group-assessments","/group-counselling","/internship"].includes(href);
  const status = person.id === "government" ? "Enquiry only" : href === "/aptitude-assessment" && person.id !== "school" ? "Coming soon" : live;
  return { ...fact, href, art, status,
    ...(campus ? {source:"https://talentg.io/colleges-and-universities", action:"Discuss campus programs"} : {}),
    ...(campus && href === "/internship" ? {name:"Group internships",goal:"How can we arrange internships?",details:"Arrange live projects and placement support for students through your institution."} : {})
  };
}
export const services = (p: Person) => inventory[p.id].map(({href,art})=>listing(p,href,art));
export function searchable(p: Person) {
 const list=services(p);
 if ("path" in p) for(const path of ["/strength-finder","/personality-assessment","/career-audit","/aptitude-assessment"]) list.push(listing(p,path,0));
 if(p.id==="school")list.push(listing(p,"/courses/future-founder",2));
 return list;
}
// Keep the catalogue order within each group, with live services first.
export function featuredServices(person: Person) {
  return [...services(person)].sort(
    (a, b) => Number(b.status === live) - Number(a.status === live),
  );
}
export const enquiryFor = (person: Person, topic: string = person.topic) =>
  "/contact-us?" + new URLSearchParams({
    audience: person.id,
    topic: person.name + " · " + topic,
  }) + "#enquiry";
export const aboutService = (p: Person, href: string) =>
  href + (href.includes("?") ? "&" : "?") + "audience=" + p.id;
export const orgPaths = people.slice(3).flatMap((p) =>
  services(p)
    .filter((s) => s.details)
    .map((s) => s.href),
);

function searchText(value: string) {
  return value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ").trim();
}

const filler = new Set("a an the do does i is are am how what where which my me to for in on a can could get want find with of about need help you we our as at from would like".split(" "));
const searchAliases:Record<string,string> = {
  intern:"internship", internships:"internship", interns:"internship", careers:"career",
  classes:"class", teachers:"teacher", students:"student", colleges:"college",
  schools:"school", courses:"course", jobs:"job", skills:"skill", subjects:"subject",
  counsellor:"counselling", counseling:"counselling", counselor:"counselling",
  universities:"university", reports:"report", cards:"card", choices:"choice",
  workshops:"workshop", changing:"change", switch:"change", apply:"application",
};
function tokens(value:string){
  return searchText(value).split(" ").filter(w=>w && !filler.has(w)).map(w=>searchAliases[w]??w);
}
function phrases(person:Person,href:string){
  switch(href.split("?")[0]){
    case "/assessments": return person.id==="school"?"subject choice choose subjects streams class 6 7 8 9 10 11 12 parent school guidance":"strengths career options";
    case "/career-counselling":return person.id==="professional"?"career change switch roles advice":"subject choice parent advice";
    case "/professional-courses":return "career change upskilling reskill learn";
    case "/school-courses":return "class 6 7 8 9 10 11 12 future founders entrepreneurship";
    case "/internship":return person.id==="college"?"campus access application placement office college student":"cohort batch institution placement office";
    case "/faculty-development":return "teacher workshops faculty training";
    case "/jobs":return "placement vacancies openings";
    case "/courses/startup-launchpad":return "start business entrepreneur startup";
    case "/study-abroad":return "study overseas international";
    default:return "";
  }
}
export function searchServices(profile: Person, query: string) {
  const words = tokens(query);
  if (!words.length) return [];
  const phrase = words.join(" ");
  const organization = "planner" in profile;
  const groups = [profile, ...audiences(organization).filter(p => p !== profile), ...audiences(!organization)];
  return groups.flatMap(person => searchable(person).flatMap(s => {
    const name = searchText(s.name);
    const terms = searchText([
      name,
      s.name.includes("Counselling") ? "career counseling counsellor counselor" : "",
      s.name.includes("Courses") ? "classes course skills" : "",
      s.name.includes("TG Career SPACE") ? "career assessments aptitude strengths" : "",
        s.href === "/assessments" ? "TG Career SPACE" : "",
        s.href === "/internship" ? "online internship internships" : "",
        s.href === "/faculty-development"
          ? "FDP teacher training educators"
          : "",
        s.name === "Study Abroad"
          ? "international higher education overseas"
          : "",
        s.name === "Resume Builder" ? "cv resume builder" : "",
        s.name === "Holistic Progress Card"
          ? "hpc report cards holistic progress card"
          : "",
        s.href === "/universities"
          ? "AI office automation communication"
          : "",

    ].join(" "));
    const direct=tokens(terms+" "+phrases(person,s.href));
    const audience=tokens(person.name+" "+person.nav);
    const detail=tokens([person.detail,s.details,s.goal,s.action,s.href].join(" "));
    const uses=(pool:string[],word:string)=>pool.some(t=>t===word || (word.length>=3 && !/^\d+$/.test(word) && t.startsWith(word)));
    const core=words.filter(w=>!audience.includes(w));
    if(!core.every(w=>uses(direct,w)||uses(detail,w)))return [];
    const rank = (core.length && core.every(w=>uses(direct,w)) ? 12 : 0)
      + words.filter(w=>audience.includes(w)).length*5
      + words.filter(w=>direct.includes(w)).length*3
      + (person===profile?7:0)
      + (s.status===live?2:0)
      + (tokens(name).join(" ")===phrase?6:0);
    return [{person, product: s, rank}];
  })).sort((a,b) => b.rank - a.rank);
}

// Eligibility is specific to the audience, even for a shared service URL.
export function accessLabel(person: Person, service: {href:string;status:string}) {
  if (service.status !== live) return service.status;
  if (service.href === "/internship") {
    return person.id === "college" ? "Apply directly" : "Available for groups";
  }
  return service.status;
}
