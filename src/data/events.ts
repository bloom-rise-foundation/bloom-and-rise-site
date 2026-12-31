// Past programmes, shown on /programmes and /programmes/<slug>.
// To add photos or videos: put the files in public/events/<slug>/ and add a row with the size of the large file and a description.
// Files are resized beforehand and served straight from the CDN (no image processing per visit). Remove their location data first.
// When replacing a file, give it a new -vN name (images are cached for 30 days).
// Every child shown needs guardian consent before the photo or video goes on the site.
export type Media = { kind: "photo" | "video"; label: string; src?: string; poster?: string; card?: string; alt?: string; w?: number; h?: number };
export type PastEvent = { slug: string; name: string; place: string; dateLabel: string; text: string; thumb?: string; media: Media[] };

type Row = [kind: Media["kind"], file: string, w: number, h: number, alt: string];

/** files in public/events/<slug>/: <file>.webp (viewer, or a video's poster), <file>-sm.webp (card, 560x700), <file>.mp4 */
const gallery = (slug: string, rows: Row[]): Media[] =>
  rows.map(([kind, file, w, h, alt], i) => {
    const at = `/events/${slug}/${file}`;
    const video = kind === "video";
    return { kind, label: `${video ? "Video" : "Photo"} ${String(i + 1).padStart(2, "0")}`, src: `${at}.${video ? "mp4" : "webp"}`, poster: video ? `${at}.webp` : undefined, card: `${at}-sm.webp`, w, h, alt };
  });

const teshie: Row[] = [
  ["photo", "01-cake-box", 1200, 1600, "A team member holding the boxed cake for the day"],
  ["photo", "02-speaking", 1011, 960, "Two team members speaking to the children, one with a microphone"],
  ["photo", "03-poster", 960, 1280, "Two team members presenting a pink health poster"],
  ["video", "04-hands-up", 960, 720, "Children raising their hands during a session"],
  ["photo", "05-hands-up", 1600, 900, "Rows of children with their hands up as a team member speaks"],
  ["photo", "06-listening", 1280, 960, "Children listening as the team speaks"],
  ["photo", "07-posters", 1280, 960, "The team laying out hand-made posters"],
  ["photo", "08-gifts", 1280, 960, "The team handing out gifts to the children"],
  ["video", "09-cake", 960, 720, "The team sharing out cake and gifts"],
  ["photo", "10-cake-cutting", 1280, 960, "The children and the team cutting the cake together"],
  ["photo", "11-talking", 1280, 960, "Team members talking and smiling between sessions"],
  ["photo", "12-frame", 960, 1280, "Three team members posing in a Bloom & Rise photo frame"],
  ["photo", "13-cake-plate", 1280, 960, "A smiling team member holding a plate of cake"],
  ["video", "14-introductions", 960, 720, "The team standing in a row to introduce themselves"],
  ["photo", "15-team", 1600, 1200, "A team selfie before setting off"],
];

export const events: PastEvent[] = [
  {
    slug: "teshie-childrens-home",
    name: "Teshie Children’s Home",
    place: "1 Teshie Link Road, Accra",
    dateLabel: "23rd December 2026",
    text: "Our first event was truly fulfilling. The children were so joyful and attentive, and we are so grateful to have had the opportunity to be there, give back and make new memories.",
    thumb: "/events/teshie-childrens-home/thumb.webp",
    media: gallery("teshie-childrens-home", teshie),
  },
];

export const getEvent = (slug: string) => events.find((e) => e.slug === slug);
export const isPlaceholder = (e: PastEvent) => !e.media.some((m) => m.src);
