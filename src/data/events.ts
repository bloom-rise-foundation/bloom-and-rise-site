// Past programmes, shown on /programmes and /programmes/<slug>.
// To add photos or videos: put the files in public/events/<slug>/, point `src` at them (and `poster` for a video),
// and write `alt` text (add `w` and `h`, the pixel size, so the viewer frames it exactly). When replacing a file, give it a new -vN name (images are cached for 30 days).
// Every child shown needs guardian consent before the photo or video goes on the site.
export type Media = { kind: "photo" | "video"; label: string; src?: string; poster?: string; alt?: string; w?: number; h?: number };
export type PastEvent = { slug: string; name: string; place: string; dateLabel: string; text: string; thumb?: string; media: Media[] };

/** placeholder slots until the real files arrive; numbering follows position */
const slots = (n: number, videos: number[]): Media[] =>
  Array.from({ length: n }, (_, i) => {
    const kind = videos.includes(i + 1) ? "video" : "photo";
    return { kind, label: `${kind === "video" ? "Video" : "Photo"} ${String(i + 1).padStart(2, "0")}` };
  });

export const events: PastEvent[] = [
  {
    slug: "teshie-childrens-home",
    name: "Teshie Children’s Home",
    place: "1 Teshie Link Road, Accra",
    dateLabel: "23rd December 2026",
    text: "A short description of the day will go here.",
    media: slots(12, [4, 9]),
  },
];

export const getEvent = (slug: string) => events.find((e) => e.slug === slug);
export const isPlaceholder = (e: PastEvent) => !e.media.some((m) => m.src);
