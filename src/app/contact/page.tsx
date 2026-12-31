import { PageHero, Section } from "@/components/Sections";
import { SocialLinks } from "@/components/Chrome";
import { Reveal } from "@/components/ui";
import CopyEmail from "@/components/CopyEmail";
import Address from "@/components/Address";
import { site, emails, mailto } from "@/config/site";
export const metadata = { title: "Contact" };

export default function Contact() {
  return (
    <>
      <PageHero tone="blue" title="Want to " script="connect?" lead="Let’s create impact together: we would love to hear from you." />
      <Section>
        <Reveal>
          <h2 className="sr-only">Ways to reach us</h2>
          <a className="btn" href={`mailto:${site.email}`} aria-label={site.email}><Address email={site.email} /></a>
          <div><CopyEmail email={site.email} /></div>
          <h2 className="display follow">Or a specific team</h2>
          <ul className="mails" role="list">
            <li><span>Partnerships</span><a href={mailto(emails.partnerships, "Partnership enquiry")} aria-label={emails.partnerships}><Address email={emails.partnerships} /></a></li>
            <li><span>Volunteering</span><a href={mailto(emails.volunteers, "Volunteering")} aria-label={emails.volunteers}><Address email={emails.volunteers} /></a></li>
            <li><span>Media</span><a href={mailto(emails.media, "Media enquiry")} aria-label={emails.media}><Address email={emails.media} /></a></li>
          </ul>
          <h2 className="display follow">Or find us here</h2>
          <SocialLinks />
        </Reveal>
      </Section>
      <Section tone="blue" close>
        <Reveal>
          <h2 className="display">Please <span className="script">note</span></h2>
          <p className="lead">We cannot give medical advice, counselling or crisis support. In an emergency, contact your local emergency services. Please send no sensitive personal details by email.</p>
        </Reveal>
      </Section>
    </>
  );
}
