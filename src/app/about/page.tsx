import { PageHero, Section, Steps, TileGrid } from "@/components/Sections";
import { Reveal } from "@/components/ui";
import { site } from "@/config/site";
export const metadata = { title: "About" };

const tones = ["pink", "blue", "beet", "rum"];

export default function About() {
  return (
    <>
      <PageHero
        tone="blue"
        title="Our"
        script="purpose"
        lead="Bloom & Rise Foundation intends to break the silence on stigmatized topics, expand hands-on science and tech mentorship, and partnering with local shelters, we help young people build confidence and shape their own futures."
      />
      <Section>
        <h2 className="sr-only">What we are here to do</h2>
        <TileGrid arch items={site.purpose.map((v, i) => ({ ...v, tone: tones[i % tones.length] }))} />
      </Section>
      <Section tone="pink" close>
        <Reveal><h2 className="display">How we’ll <span className="script">begin</span></h2></Reveal>
        <Steps items={site.begin} />
      </Section>
    </>
  );
}