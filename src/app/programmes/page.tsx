import Link from "next/link";
import { site } from "@/config/site";
import { PageHero, Section, FocusGrid } from "@/components/Sections";
import { Reveal } from "@/components/motion";
export const metadata = { title: "Programmes" };

export default function Programmes() {
  return (
    <>
      <PageHero title="What we" script="do" lead="Four areas of focus, and a patient start with one or two modest pilots." />
      <Section tone="pink">
        <Reveal>
          <p className="chip">Coming up</p>
          <h2 className="display">{site.visit.title}</h2>
          <p className="lead">{site.visit.date} · {site.visit.place}</p>
          <p className="lead">Our first outreach programme: a day with the children, with a talk, activities and some festive cheer before Christmas.</p>
          <div className="row"><Link className="btn" href={site.visit.href}>Read about the visit</Link></div>
        </Reveal>
      </Section>
      <Section><FocusGrid /></Section>
      <Section tone="blue">
        <Reveal>
          <h2 className="display">First a seed, <span className="script">then a bloom.</span></h2>
          <p className="lead">Nothing has launched yet; we will report what happens.</p>
        </Reveal>
      </Section>
    </>
  );
}
