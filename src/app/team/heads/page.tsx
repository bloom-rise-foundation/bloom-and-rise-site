import { PageHero, Section, TeamGrid } from "@/components/Sections";
import { PetalRing } from "@/components/Decor";
import { Reveal } from "@/components/ui";
import { heads, byDepartment } from "@/data/team";
export const metadata = { title: "Heads", robots: { index: true, follow: true, noimageindex: true } };

const tones = ["pink", "", "blue", ""] as const;
const depts = byDepartment(heads);

/** The small four-petal flower between department links (petals in the text colour, a pinhole of the band colour at its heart). */
function BandFlower() {
  return (
    <svg className="band-flower" viewBox="-10 -10 20 20" aria-hidden>
      <circle cx="0" cy="-4.6" r="4.4" /><circle cx="4.6" cy="0" r="4.4" /><circle cx="0" cy="4.6" r="4.4" /><circle cx="-4.6" cy="0" r="4.4" />
      <circle className="band-flower-eye" cx="0" cy="0" r="1.5" />
    </svg>
  );
}

export default function Heads() {
  return (
    <>
      <PageHero tone="rum" title="The heads behind " script="Bloom & Rise" lead="The students who lead our programmes, day to day, by department." />
      <Section>
        <h2 className="sr-only">Departments</h2>
        <nav className="dept-bands" aria-label="Jump to a department">
          {[depts.slice(0, 6), depts.slice(6)].filter((row) => row.length).map((row, r) => (
            <ul key={r} className={`dept-band ${r ? "wine" : "pink"}`}>
              {row.map((d, i) => (
                <li key={d.id}>
                  {i > 0 && <BandFlower />}
                  <a href={`#${d.id}`}>{d.name}</a>
                </li>
              ))}
            </ul>
          ))}
        </nav>
      </Section>
      {depts.map((d, i) => (
        <Section key={d.id} id={d.id} tone={tones[i % tones.length]}>
          <div className="dept">
            <div className="dept-head">
              <Reveal>
                <h2 className="display">Department of <span className="script">{d.name}</span></h2>
              </Reveal>
              <div className="dept-art" aria-hidden><PetalRing /></div>
            </div>
            <TeamGrid members={d.members} />
          </div>
        </Section>
      ))}
    </>
  );
}
