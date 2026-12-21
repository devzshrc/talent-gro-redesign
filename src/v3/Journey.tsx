import {accessLabel} from "./availability";
import {useState} from "react";
import {ArrowRight, Check, Plus, Compass, Layers, BriefcaseBusiness} from "lucide-react";
import {audiences, services, aboutService, enquiryFor, type Person} from "../discovery";
import {SiteLink as Link} from "../SiteLink";
import {Portrait} from "./FinderFriends";
import "./journey.css";

const skillNames = ["Data analysis", "Communication", "Teamwork"];

const goals:Record<string,[string,string,string][]> = {
school:[["Choose my subjects","/assessments","Pick two activities you enjoy. Compare the subjects that use those skills."],["Explore colleges","/university-finder","Choose a field of study and compare entry requirements before you choose subjects."],["Try a business idea","/school-courses","Start with a problem at school. Ask three classmates how they solve it today."]],
college:[["Find my first internship","/internship","Choose a field, check the work format and prepare one example of your work."],["Build practical skills","/college-courses","Choose a role you like. Look for a skill you can practise through a project."],["Plan higher studies","/university-finder","Compare courses by eligibility, cost and the projects you can complete."]],
professional:[["Change careers","/career-counselling?for=professionals","Pick a target role. Compare its requirements with the work you already do."],["Improve my résumé","/resume-builder","Choose a recent achievement. Describe your contribution and the result."],["Learn a new skill","/professional-courses","Start with a task you want to do better at work. Choose a course that lets you practise it."]],
schools:[["Support teachers","/faculty-development","Choose a classroom challenge and a group of teachers for a mentor-led workshop."],["Track student progress","/holistic-progress-card","Identify the classes and learning areas you want to cover in a progress card."],["Guide subject choices","/group-counselling","Group students by class and collect their questions before a counselling session."]],
campus:[["Prepare for placements","/internship","Select a department and match student interests with internship fields."],["Build practical skills","/universities","Choose a skill gap and plan a vocational project for one cohort."],["Develop faculty","/faculty-development","Select a teaching goal and discuss a workshop with a TalentGro mentor."]],
employer:[["Develop leaders","/leadership-training","Identify a leadership challenge and the team members who need support."],["Upskill staff","/staff-upskilling","List the tasks your team needs to practise and the outcomes you expect."]],
government:[["Train teachers","/government-teachers","Specify school or college teachers, locations and expected group size."],["Plan skills training","/government-skilling","Define the learner group, region and skills you want the program to cover."]]
};
export function Journey({person,select}:{person:Person;select:(p:Person)=>void}){
const org="planner" in person;
const [choice,set]=useState("");
const options=goals[person.id]!;
const [,href,tip]=options.find(g=>g[1]===choice)??options[0]!;
const service=services(person).find(s=>s.href===href)!;
return <>
<div className="wl-app-window wl-journey" id="service-finder" data-path={options.findIndex(g=>g[1]===href)}>
<div className="journey-stage">{audiences(org).map(p=><button key={p.id} aria-pressed={person.id===p.id} onClick={()=>{if(person.id!==p.id){set(""); select(p)}}}>{p.id==="school"?"School · Class 6+":p.nav}</button>)}</div>
<div className="journey-body">
<div><h2>{org?"What does your team need?":"What do you want to do?"}</h2>
<div className="journey-goals">{options.map(([name,url])=><button key={url} aria-pressed={href===url} onClick={()=>set(url)}>{name}{href===url&&<Check size={15}/>}</button>)}</div></div>
<div aria-live="polite"><div key={href} className="journey-next"><small>{accessLabel(person,service)}</small><h3>{service.name}</h3><p>{tip}</p>
<Link href={aboutService(person,href)}>Explore {service.name} <ArrowRight size={15}/></Link></div></div>
</div></div>
<div className="journey-proof">{["15+ years mentoring educators","Workshops in 1,000+ schools","PARAKH-NCERT certified","PHDCCI Campus to Corporate Award"].map(t=><span key={t}>{t}</span>)}</div>
</>
}

const examples=[
["Mira","I love sketching. Could I design apps?","Product design","Sketch a clearer timetable and ask two classmates to try it.","Timetable prototype","Creative thinking"],
["Dev","I like finding patterns. Where could that take me?","Data analysis","Track how you spend a week and turn the numbers into a chart.","Weekly activity chart","Analytical thinking"],
["Noor","How do I get an internship without experience?","Digital marketing","Write a campaign for a college event and track registrations.","Event campaign","Communication"],
["Arun","Which skills can I take into a new career?","Project management","Map a project you led, from the first decision to the final result.","Project case study","Teamwork"]
] as const;
const skills=["Creative thinking","Communication","Analytical thinking","Teamwork"];
const profiles=[[3,2,1,2],[2,1,3,2],[2,3,2,1],[1,2,2,3]];
const departments=[
["Engineering",120,78,42,[82,58,74],"Run a technical presentation workshop.","Practise explaining a design decision."],
["Business",96,54,28,[57,86,71],"Plan a spreadsheet lab for faculty.","Analyse a sample sales forecast."],
["Design",64,48,23,[72,81,54],"Model a group critique for faculty.","Run a team design review."]] as const;
export function Preview({person,index,choose}:{person:Person;index:number;choose:(n:number)=>void}){
const org="planner" in person;
const [dept,setDept]=useState(0);
const [added,add]=useState<number[]>([]);
const [name,question,career,task,project,strength]=examples[index]!;
const [,total,ready,interns,scores,workshop,practice]=departments[dept]!;
const selected=org?dept:index;
return <section className="journey-demo wl-container" id="preview">
<div className="journey-intro"><small>{org?"Campus platform preview · Sample data":"Sample career report · Fictional profiles"}</small>
<h2>{org?"Where do students need support?":"What could your strengths lead to?"}</h2>
<p>{org?"Compare departments to see which skills need practice before placements.":"Follow a learner from a question to a project. Switch profiles to see how each path changes."}</p></div>
<div className="journey-tabs">{(org?departments:examples).map(([label],i)=><button key={label} aria-pressed={selected===i} onClick={()=>org?setDept(i):choose(i)}>{!org&&<Portrait index={i} organization={false}/>}{label}</button>)}</div>
<div className="journey-sheet" key={selected} aria-live="polite">
<div><h3>{org?"Skill gaps by department":question}</h3>
{org&&<p>{total} students · {ready} placement-ready · {interns} in internships</p>}
{(org?["Data analysis","Communication","Teamwork"]:skills).map((s,i)=>{
const n=org?scores[i]!:profiles[index]![i]!;
return <div className="journey-meter" key={s}><span>{s}</span><b>{org?n+"%":["","Beginner","Proficient","Advanced"][n]}</b><div><i style={{width:(org?n:n*100/3)+"%",animationDelay:i*55+"ms"}}/></div></div>})}
{org&&<small>Share of students at Proficient or Advanced</small>}</div>
<div className="journey-path">
{(org?[[Compass,"Priority",practice],[Layers,"Faculty workshop",workshop],[BriefcaseBusiness,"Internship planning",total-interns+" students have no recorded internship. Check interest before planning places."] ] as const:[[Compass,"Career to explore",strength+" → "+career],[Layers,"Try a project",task],[BriefcaseBusiness,"Portfolio example",project]] as const).map(([Icon,title,copy])=><div key={title}><Icon size={19}/><div><b>{title}</b><p>{copy}</p></div></div>)}
{org?<Link href={enquiryFor(person)}>Request a walkthrough <ArrowRight size={16}/></Link>:<button aria-pressed={added.includes(index)} onClick={()=>add(added.includes(index)?added.filter(n=>n!==index):[...added,index])}>{added.includes(index)?<Check size={16}/>:<Plus size={16}/>} {added.includes(index)?"Added to":"Add to"} sample portfolio</button>}
</div></div>
{org&&<details className="journey-map"><summary>Compare skills across departments</summary>
<table><caption>Students at Proficient or Advanced · Sample data</caption><thead><tr><th>Department</th>{skillNames.map(skill => <th key={skill}>{skill}</th>)}</tr></thead>
<tbody>{departments.map(([title,,,,values],i)=><tr key={title}><th><button aria-pressed={i===dept} onClick={()=>setDept(i)}>{title}</button></th>{values.map((n,j)=><td key={j} data-skill={skillNames[j]} style={{backgroundColor:`rgba(48,116,254,${(n-40)/150})`}}>{n}%</td>)}</tr>)}</tbody></table></details>}
{!org&&added.length>0&&<div className="journey-work"><b>Sample portfolio</b>{added.map(n=><button key={n} onClick={()=>choose(n)}>{examples[n]![4]}</button>)}</div>}
</section>
}
