import { PageHero, Section } from "@/components/Sections";
import { Reveal } from "@/components/motion";
import { GlowCard } from "@/components/Fx";
import { site } from "@/config/site";
export const metadata = { title: site.visit.title };

export default function TeshieVisit() {
  return (
    <>
      <PageHero title="Teshie Children’s Home" script="Visit" lead={`${site.visit.date} · ${site.visit.place}`} />
      <Section>
        <div className="focus">
          <GlowCard dir={-48} className="tile pink">
            <h3 className="display">When</h3>
            <p>{site.visit.date}</p>
          </GlowCard>
          <GlowCard dir={48} delay={0.1} className="tile blue">
            <h3 className="display">Where</h3>
            <p>{site.visit.place}</p>
          </GlowCard>
        </div>
      </Section>
      <Section>
        <Reveal>
          <h2 className="display">About <span className="script">the visit</span></h2>
          <p className="lead">Bloom &amp; Rise Foundation’s first outreach programme. Our team is spending the day with the children at Teshie Children’s Home, sharing a talk, activities and some festive cheer before Christmas.</p>
        </Reveal>
      </Section>
      <Section tone="blue">
        <Reveal>
          <h2 className="display">Led <span className="script">by</span></h2>
          <p className="lead">Awurama S. Nti, Head of Outreach &amp; Community Engagement</p>
          <p className="lead">Abigail Darko, Co-Head of Outreach &amp; Community Engagement</p>
        </Reveal>
      </Section>
      <Section tone="pink">
        <Reveal>
          <h2 className="display">Keeping children <span className="script">safe</span></h2>
          <p className="lead">Our child-safety rules are in place for every activity with children. We don’t share children’s names, faces or personal details online.</p>
        </Reveal>
      </Section>
      <Section>
        <Reveal>
          <h2 className="display">How you <span className="script">can help</span></h2>
          <p className="lead">Support the visit through our donation drive.</p>
          {/* TODO: no donation link exists on the site yet. Replace this placeholder with the real link (e.g. a .btn anchor). */}
          <p className="small note"><strong>[Placeholder: donation link to be added here]</strong></p>
        </Reveal>
      </Section>
      <Section tone="dark">
        <Reveal>
          <h2 className="display">After <span className="script">the visit</span></h2>
          <p className="lead">Photos and a short recap will be shared here.</p>
        </Reveal>
      </Section>
    </>
  );
}
