import type {Person} from "../discovery";

// Only confirmed programs have direct start actions in the V3 landing experience.
export function accessLabel(person:Person, service:{href:string}) {
  if(person.id==="employer") return "Planned";
  if(["/assessments","/group-assessments"].includes(service.href))
    return person.id==="professional" ? "Planned" : "In development";
  if(service.href==="/faculty-development" || (person.id==="campus" && service.href==="/universities")) return "Available now";
  if(person.id==="campus" && service.href==="/internship") return "Available for groups";
  return "Check availability";
}
