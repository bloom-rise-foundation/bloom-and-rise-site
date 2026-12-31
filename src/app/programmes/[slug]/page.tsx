import { notFound } from "next/navigation";
import Ring from "@/components/Ring";
import { EdgeDivider } from "@/components/Dividers";
import { events, getEvent, isPlaceholder } from "@/data/events";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => events.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const event = getEvent((await params).slug);
  if (!event) return {};
  // a gallery with nothing real in it yet stays out of search results
  return { title: event.name, description: event.text, ...(isPlaceholder(event) && { robots: { index: false } }) };
}

export default async function Gallery({ params }: Props) {
  const event = getEvent((await params).slug);
  if (!event) notFound();
  return <Ring event={event}><EdgeDivider variant="torn" side="bottom" /></Ring>;
}
