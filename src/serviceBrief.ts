import { type Person, homeFor, searchable, people } from "./discovery";

type Service = ReturnType<typeof searchable>[number];
type Brief = [summary: string, question: string, example?: string];

// Keep the decision and the question together. Availability comes from the catalogue.
export function serviceBrief(person: Person, service: Service): Brief {
  const relevant = {
    school: ["/assessments", "/study-abroad", "/university-finder", "/career-counselling"],
    college: ["/internship"],
    professional: ["/professional-courses"],
    schools: ["/faculty-development", "/vocational-basket"],
    campus: ["/universities", "/colleges", "/internship"],
    employer: ["/corporates", "/leadership-training", "/staff-upskilling"],
    government: ["/government-teachers", "/government-skilling"],
  };
  return [service.details, service.goal, relevant[person.id].includes(service.href) ? person.exampleLink : undefined];
}

export function exampleFor(person: Person) {
  return homeFor(person) + "#walkthrough";
}

export function audienceForService(path: string, preferred: Person) {
  const matches = (person: Person) =>
    searchable(person).some((service) => service.href === path);
  return matches(preferred) ? preferred : people.find(matches);
}
export function suggestedQuestion(person: Person, topic: string) {
  const service = searchable(person).find(
    (s) => topic === person.name + " · " + s.name,
  );
  return service ? serviceBrief(person, service)[1] : "";
}
