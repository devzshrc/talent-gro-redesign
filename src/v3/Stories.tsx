import { useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { learners } from "../learnerStories";
import { pages } from "../articles";
import { CampusGallery } from "../CampusGallery";
import { photos } from "../photos";
import { SiteLink as Link } from "../SiteLink";
import {
  type Person,
  services,
  aboutService,
  enquiryFor,
  people,
} from "../discovery";
import { comparisons } from "../StoryExamples";
import { ObjectArt } from "./Campus";

function Voices({ pair }: { pair: boolean }) {
  const [index, set] = useState(0);
  const reviews = pair
    ? [learners[index]!, learners[(index + 1) % learners.length]!]
    : [learners[index]!];
  return (
    <div className="tg-voices">
      <div>
        <span className="tg-kicker">Learner stories</span>
        <div className="tg-controls">
          {[-1, 1].map((n) => (
            <button
              key={n}
              aria-label={n === 1 ? "Next story" : "Previous story"}
              onClick={() =>
                set((index + n + learners.length) % learners.length)
              }
            >
              {n === 1 ? <ArrowRight /> : <ArrowLeft />}
            </button>
          ))}
        </div>
        <Link href="/reviews">
          All reviews <ArrowUpRight size={16} />
        </Link>
      </div>
      <div aria-live="polite">
        {reviews.map((review) => (
          <blockquote key={review.name}>
            “{review.quote.trim()}”
            <cite>
              {review.name} · {review.program}
            </cite>
          </blockquote>
        ))}
      </div>
    </div>
  );
}

export function Stories({
  person,
  pair = false,
}: {
  person: Person;
  pair?: boolean;
}) {
  const org = "planner" in person;
  const [question, ...choices] = comparisons[person.id];
  const list = services(person);
  const [choice, set] = useState(0);
  const item = list.find((s) => s.href === choices[choice]![1])!;
  return (
    <div className="tg-stories">
      <div className="tg-choice">
        <div>
          <span className="tg-kicker">Compare options</span>
          <h2>{question}</h2>
          <div className="tg-steps">
            {choices.map(([label], i) => (
              <button
                key={label}
                aria-pressed={i === choice}
                onClick={() => set(i)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <div className="tg-result" aria-live="polite">
          <div key={choice}>
            <h3>{item.name}</h3>
            <p>{item.details}</p>
            <Link href={aboutService(person, item.href)}>
              View details <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </div>
      {org && (
        <div className="tg-plan">
          <span className="tg-kicker">For colleges and universities</span>
          <h2>Plan a campus program</h2>
          <ol>
            {[
              "Identify the skills students need.",
              "Agree on course content and dates.",
              "Run the program and review the results.",
            ].map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ol>
          <Link href={enquiryFor(people[4])}>
            Discuss a campus program <ArrowUpRight size={16} />
          </Link>
        </div>
      )}
      <div className="tg-network">
        <span className="tg-kicker">Collaborations</span>
        <h2>Schools and campuses</h2>
        <Link className="tg-institutions" href="/collaborations">
          {photos.slice(0, 10).map((p) => (
            <img loading="lazy" key={p.src} src={p.src} alt={p.alt} />
          ))}
        </Link>
        <Link href="/collaborations">
          See all collaborations <ArrowUpRight size={16} />
        </Link>
        {org && (
          <div className="tg-stats">
            {[
              ["2023", "Year founded"],
              ["14", "Internship fields"],
              ["3", "Internship formats"],
              ["3", "Learning platforms"],
            ].map(([v, t]) => (
              <div key={t}>
                <strong>{v}</strong>
                {t}
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="tg-programs">
        <span className="tg-kicker">
          {org ? "Institution programs" : "Through your school or college"}
        </span>
        <h2>Learning on campus</h2>
        {(
          [
            [people[3], "/faculty-development"],
            [people[4], "/universities"],
            [people[4], "/internship"],
          ] as const
        ).map(([audience, href], index) => {
          const program = services(audience).find((s) => s.href === href)!;
          return (
            <Link href={aboutService(audience, href)} key={href}>
              <ObjectArt kind={[1, 2, 5][index]!} />
              <strong>{program.name}</strong>
              <span>{program.details}</span>
              <ArrowUpRight size={20} />
            </Link>
          );
        })}
      </div>
      <CampusGallery />
      <Voices pair={pair} />
      <div>
        <span className="tg-kicker">Resources</span>
        <h2>Guides and articles</h2>
        <div className="tg-articles">
          {(org ? [2, 3, 5] : [0, 1, 4]).map((i, j) => {
            const page = pages[i]!;
            return (
              <Link key={i} href={page.path}>
                <ObjectArt kind={[4, 2, 0][j]!} />
                <span>{page.title}</span>
                <ArrowUpRight size={19} />
              </Link>
            );
          })}
        </div>
      </div>
      <div className="tg-faq">
        <h2>Common questions</h2>
        {list.map((s) => (
          <details key={s.href} name="tg-faq">
            <summary>
              {s.goal}
              <Plus size={19} />
            </summary>
            <p>{s.details}</p>
            <Link href={aboutService(person, s.href)}>
              {s.name} <ArrowRight size={16} />
            </Link>
          </details>
        ))}
      </div>
    </div>
  );
}
