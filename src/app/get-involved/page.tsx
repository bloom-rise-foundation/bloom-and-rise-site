import { PageHero, Section, Steps } from "@/components/Sections";
import { Reveal } from "@/components/ui";
import { site, emails, partnerHref } from "@/config/site";
export const metadata = { title: "Get involved" };

export default function GetInvolved() {
  return (
    <>
      <PageHero tone="pink" title="Grow with " script="us" lead="Every step forward is a step together. We can’t wait to begin." />
      <Section><h2 className="sr-only">Three ways to start</h2><Steps items={site.joinSteps} /></Section>
      <Section id="partner" tone="pink" close>
        <Reveal>
          <h2 className="display">Partner <span className="script">with us</span></h2>
          <p className="lead">Schools, health professionals, community groups and child-welfare organisations: we’d value your guidance on content, safeguarding, venues and referrals.</p>
          <div className="row"><a className="btn" href={partnerHref}>Email {emails.partnerships}</a></div>
          <p className="small note">Donations are not yet open. We will not collect funds until the legal requirements are clear.</p>
        </Reveal>
      </Section>
    </>
  );
}
