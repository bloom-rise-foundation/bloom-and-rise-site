import { PageHero, Section } from "@/components/Sections";
import { Reveal } from "@/components/ui";
import Countdown from "@/components/Countdown";
import { site } from "@/config/site";
import { daysUntil } from "@/lib/days";
export const metadata = { title: "Programmes" };

// rebuilt every hour so the count served in the HTML is never more than an hour behind; the browser corrects it on load
export const revalidate = 3600;

export default function Programmes() {
  const { event } = site;
  return (
    <>
      <PageHero tone="blue" title="Future Programs " script="& Events" lead="Our first event took place at Teshie Children’s Home on 23rd December." />
      <Section tone="dark">
        <h2 className="sr-only">Countdown to the event</h2>
        <Countdown date={event.date} dateLabel={event.dateLabel} initial={daysUntil(event.date)} />
      </Section>
      <Section tone="blue" close>
        <Reveal>
          <h2 className="display">Can’t wait to <span className="script">see you there,</span></h2>
          <p className="lead">Join us as we bring hope and joy to {event.place}.</p>
        </Reveal>
      </Section>
    </>
  );
}
