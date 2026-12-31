import { PageHero, Section } from "@/components/Sections";
import { Reveal } from "@/components/ui";
import Countdown from "@/components/Countdown";
import { site } from "@/config/site";
import { events } from "@/data/events";
import Placeholder from "@/components/Placeholder";
import Image from "next/image";
import Link from "next/link";
import { daysUntil } from "@/lib/days";
export const metadata = { title: "Programmes" };

// rebuilt every hour so the count served in the HTML is never more than an hour behind; the browser corrects it on load
export const revalidate = 3600;

export default function Programmes() {
  const { event } = site;
  const days = daysUntil(event.date);
  return (
    <>
      <PageHero tone="blue" title="Future Programs " script="& Events" lead="Our first event took place at Teshie Children’s Home on 23rd December." />
      <Section tone="dark" close>
        <h2 className="sr-only">Countdown to the event</h2>
        <Countdown date={event.date} dateLabel={event.dateLabel} initial={days} />
      </Section>
      <Section>
        <Reveal>
          <h2 className="display">Past <span className="script">programmes</span></h2>
        </Reveal>
        <ul className="past" role="list">
          {events.map((e, i) => (
            <li key={e.slug}>
              <Link className="past-card" href={`/programmes/${e.slug}`}>
                <span className="past-thumb" data-live>
                  <span className="past-print back-l" aria-hidden><Peek src={e.media[1]?.card} i={i + 1} /></span>
                  <span className="past-print back-r" aria-hidden><Peek src={e.media[6]?.card} i={i + 3} /></span>
                  <span className="past-print">
                    <span className="past-shot">{e.thumb ? <Image src={e.thumb} alt="" fill unoptimized /> : <Placeholder i={i} label="Photo" />}</span>
                  </span>
                </span>
                <span className="past-body">
                  <h3 className="display">{e.name}</h3>
                  <p>{e.text}</p>
                  <p className="small">{e.place} · <span className="nb">{e.dateLabel}</span></p>
                  <span className="past-cue">See the gallery</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      {/* only while an event is coming up */}
      {days >= 0 && <Section tone="blue" close>
        <Reveal>
          <h2 className="display">Can’t wait to <span className="script">see you there,</span></h2>
          <p className="lead">Join us as we bring hope and joy to {event.place}.</p>
        </Reveal>
      </Section>}
    </>
  );
}

/** the corner of another photo, peeking out from behind the main one */
function Peek({ src, i }: { src?: string; i: number }) {
  return src ? <span className="past-shot"><Image src={src} alt="" fill unoptimized /></span> : <Placeholder i={i} />;
}
