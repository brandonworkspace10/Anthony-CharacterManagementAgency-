import media from "./media.json";

export type Img = { src: string; w: number; h: number; blur: string; alt: string; /** Focal point for object-position when cropped. */ pos: string };
export type Video = { src: string; poster: string; w: number; h: number; title: string };

type Cat = keyof typeof media;

export function img(cat: Cat, num: number, alt: string): Img {
  // Files are named "NN-<hash>.webp" so a replaced photo never reuses a cached URL.
  const prefix = `/media/${cat}/${String(num).padStart(2, "0")}`;
  const found = media[cat].find((m) => m.src === `${prefix}.webp` || m.src.startsWith(`${prefix}-`));
  if (!found) throw new Error(`Missing media ${prefix}`);
  return { ...found, alt };
}

function gallery(cat: Cat, order: number[], alt: string): Img[] {
  return order.map((n, i) => img(cat, n, `${alt} — photo ${i + 1}`));
}

function video(name: string, w: number, h: number, title: string): Video {
  return { src: `/media/video/${name}.mp4`, poster: `/media/video/${name}.jpg`, w, h, title };
}

export type OccasionId =
  | "birthdays"
  | "holiday"
  | "corporate"
  | "schools"
  | "milestones"
  | "festivals"
  | "productions";

export const occasions: {
  id: OccasionId;
  label: string;
  /** Reads after "I'm planning …" in the hero finder. */
  phrase: string;
  blurb: string;
  image: Img;
}[] = [
  {
    id: "birthdays",
    phrase: "a kids' birthday",
    label: "Kids' birthday parties",
    blurb: "The guest of honor meets their hero — and every kid goes home with a story.",
    image: img("covers", 1, "Illustration of Spider-Man swinging between city skyscrapers"),
  },
  {
    id: "holiday",
    phrase: "a holiday party",
    label: "Holiday parties",
    blurb: "Home visits, photo nights and office parties with a Santa worth the wait.",
    image: img("covers", 2, "Illustration of Santa greeting children at a festive holiday party"),
  },
  {
    id: "corporate",
    phrase: "a company event",
    label: "Corporate & company events",
    blurb: "Headline acts and roaming entertainers that make the company party the one people remember.",
    image: img("covers", 3, "Illustration of a Michael Jackson tribute performer in a white suit and fedora"),
  },
  {
    id: "schools",
    phrase: "a school or library visit",
    label: "Schools, libraries & camps",
    blurb: "Juggling shows, balloon art and face painting built for big, excited audiences.",
    image: img("variety", 41, "Juggler performing for children in a library"),
  },
  {
    id: "milestones",
    phrase: "a wedding or milestone",
    label: "Weddings & milestone birthdays",
    blurb: "Sweet 16s, 50ths, anniversaries and receptions — the surprise that gets everyone dancing.",
    image: img("covers", 4, "Illustration of an Elvis tribute performer in a jeweled white jumpsuit"),
  },
  {
    id: "festivals",
    phrase: "a festival or fair",
    label: "Festivals & community events",
    blurb: "Stage-ready performers and walk-around characters for crowds of every size.",
    image: img("covers", 5, "Illustration of a juggler, face painter and balloon art at an outdoor festival"),
  },
  {
    id: "productions",
    phrase: "a shoot or production",
    label: "Film, video & content",
    blurb: "Actors and on-camera talent for shoots, commercials, podcasts and staged pranks.",
    image: img("actors", 5, "Actor on a rooftop film set at night"),
  },
];

export type Act = {
  slug: string;
  name: string;
  short: string;
  kicker: string;
  headline: string;
  intro: string;
  body: string[];
  highlights: { title: string; text: string }[];
  formats: string[];
  occasions: OccasionId[];
  card: Img;
  /** Front-page cover art from the original site, shown on the roster cards. */
  cover: Img;
  hero: Img;
  gallery: Img[];
  videos: Video[];
  seoTitle: string;
  seoDescription: string;
};

export const acts: Act[] = [
  {
    slug: "michael-jackson-tribute",
    name: "Michael Jackson Tribute",
    short: "MJ Tribute",
    kicker: "Tribute artists",
    headline: "The King of Pop, live in your room.",
    intro:
      "High-energy Michael Jackson tribute performers who bring the moonwalk, the moves and the wardrobe of every era — from the red Thriller jacket to the white Smooth Criminal suit.",
    body: [
      "Our MJ tribute artists perform everywhere from theater stages and street festivals to living-room birthday parties. They read the room: a full-throttle stage show for a corporate crowd, a dance-along for a room full of kids, a show-stopping entrance for a Sweet 16.",
      "Book a featured performance, a surprise appearance, or a dance-party set where guests learn the moonwalk from the man in the glove.",
    ],
    highlights: [
      { title: "Every era of the wardrobe", text: "Thriller, Bad, Dangerous, Smooth Criminal and Billie Jean looks." },
      { title: "Stage show or party set", text: "Scaled to your venue — from a ballroom stage to your backyard." },
      { title: "Crowd participation", text: "Moonwalk lessons and dance-alongs that pull everyone in." },
    ],
    formats: ["Featured stage show", "Surprise entrance", "Dance-party set", "Meet & greet + photos"],
    occasions: ["corporate", "milestones", "birthdays", "festivals"],
    card: img("mj", 3, "Two Michael Jackson tribute artists in Thriller and military jackets"),
    cover: img("roster", 1, "Michael Jackson tribute cover art: performer in a white suit and fedora on a moonlit street"),
    hero: img("mj", 1, "Michael Jackson tribute artist on stage in a crystal jacket under blue lights"),
    gallery: gallery("mj", [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21], "Michael Jackson tribute performer"),
    videos: [
      video("mj-thriller-dinner", 720, 1280, "Thriller at a dinner party"),
      video("mj-red-jacket-crowd", 720, 1280, "Working the room in the red jacket"),
      video("mj-parade-stage", 1280, 720, "Halloween parade main stage"),
    ],
    seoTitle: "Michael Jackson Impersonator for Hire",
    seoDescription:
      "Book a Michael Jackson tribute artist for birthdays, Sweet 16s, corporate events and festivals.",
  },
  {
    slug: "elvis-tribute",
    name: "Elvis Tribute",
    short: "Elvis",
    kicker: "Tribute artists",
    headline: "Thank you. Thank you very much.",
    intro:
      "Live-vocal Elvis tribute entertainment — the jumpsuits, the sideburns, the scarves and the songs your guests know every word to.",
    body: [
      "From the rock 'n' roll '50s to the Vegas jumpsuit years, our Elvis tribute artists sing the hits live and work the whole room. It's the classic choice for 50th and 60th birthdays, anniversaries, senior communities, themed weddings and company parties.",
      "And yes — the show ends the way it should: everyone up, dancing and singing along to Viva Las Vegas.",
    ],
    highlights: [
      { title: "Live vocals", text: "Real singing, real showmanship — not a lip-sync act." },
      { title: "Vegas-era wardrobe", text: "Rhinestone jumpsuits, capes and the signature shades." },
      { title: "A sing-along finale", text: "Every show ends with the whole room on its feet." },
    ],
    formats: ["Live tribute show", "Birthday serenade", "Wedding & anniversary set", "Themed party appearance"],
    occasions: ["milestones", "corporate", "festivals"],
    card: img("elvis", 1, "Elvis tribute artist in a white jumpsuit singing at a birthday party"),
    cover: img("roster", 2, "Elvis tribute cover art: performer in a jeweled white jumpsuit on stage"),
    hero: img("elvis", 3, "Elvis tribute artist in a fringed white jumpsuit and gold shades"),
    gallery: gallery("elvis", [1, 2, 3], "Elvis tribute performer"),
    videos: [
      video("elvis-viva-finale", 854, 480, "Viva Las Vegas finale"),
      video("elvis-living-room", 540, 960, "Live at a living-room party"),
    ],
    seoTitle: "Elvis Impersonator for Hire",
    seoDescription:
      "Book a live-singing Elvis tribute artist for milestone birthdays, anniversaries, weddings, senior communities and corporate events.",
  },
  {
    slug: "santa-claus",
    name: "Santa Claus Appearances",
    short: "Santa",
    kicker: "Holiday magic",
    headline: "The Santa they'll still talk about in July.",
    intro:
      "Storybook Santa visits for homes, offices, schools and holiday events — with elf helpers available to turn it into a full North Pole moment.",
    body: [
      "Our roster includes a range of Santas, so you can book the one who's right for your family and your event. Each one arrives in a full, high-quality suit and stays in character from the first ho-ho-ho to the last photo.",
      "Popular for Christmas Eve home visits, office holiday parties, photo nights, tree lightings, daycare and school visits. December books up first, so reach out early.",
    ],
    highlights: [
      { title: "Home visits", text: "A knock at the door that turns into the best night of the year." },
      { title: "Photos with Santa", text: "Ideal for holiday parties, schools and community events." },
      { title: "Elf helpers", text: "Add an elf for a bigger, livelier visit." },
    ],
    formats: ["Home visit", "Holiday party appearance", "Photo session", "Tree lighting & parade"],
    occasions: ["holiday", "corporate", "schools", "festivals"],
    card: img("santa", 1, "Santa Claus with two girls in holiday dresses by a fireplace"),
    cover: img("roster", 3, "Santa Claus cover art: Santa greeting children at a holiday party"),
    hero: img("santa", 3, "Santa Claus sharing a holiday card with a young girl"),
    gallery: gallery("santa", [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18], "Santa Claus performer"),
    videos: [],
    seoTitle: "Santa Claus for Hire — Home Visits & Holiday Parties",
    seoDescription:
      "Book Santa Claus for home visits, office holiday parties, schools and tree lightings. Elf helpers available.",
  },
  {
    slug: "spider-man",
    name: "Spider-Man Appearances",
    short: "Spider-Man",
    kicker: "Superhero parties",
    headline: "Your little hero's favorite web-slinger.",
    intro:
      "Superhero party appearances in movie-quality suits — the classic red-and-blue and the black suit — with a performer who knows exactly how to make a five-year-old's day.",
    body: [
      "Spider-Man arrives in character and keeps the energy high from the first web-shooter pose to the last photo. Kids get hero moments, parents get the pictures, and the birthday kid gets the best seat in the house.",
      "Perfect for backyard and pool parties, party venues, daycares and community events.",
    ],
    highlights: [
      { title: "Movie-quality suits", text: "Classic red-and-blue and black-suit looks." },
      { title: "Hero moments", text: "Poses, games and a birthday moment the guest of honor won't forget." },
      { title: "Photo-ready", text: "Plenty of time for pictures with every kid at the party." },
    ],
    formats: ["Birthday party appearance", "Photo meet & greet", "Daycare & school visit", "Community event walk-around"],
    occasions: ["birthdays", "schools", "festivals"],
    card: img("spider", 1, "Spider-Man crouching with the birthday boy at a backyard party"),
    cover: img("roster", 4, "Spider-Man cover art: Spider-Man swinging between city skyscrapers"),
    hero: img("spider", 5, "Spider-Man standing tall in full costume"),
    gallery: gallery("spider", [1, 2, 3, 4, 5, 6, 7, 8, 9], "Spider-Man party performer"),
    videos: [],
    seoTitle: "Spider-Man Party Character for Hire",
    seoDescription:
      "Book a Spider-Man party character for kids' birthday parties, daycares and community events.",
  },
  {
    slug: "party-entertainers",
    name: "Clowns, Jugglers, Face Painters & Balloon Artists",
    short: "Party Entertainers",
    kicker: "Variety & kids' entertainment",
    headline: "The party starts the second they walk in.",
    intro:
      "Clowns, jugglers, unicyclists, face painters and balloon artists — booked individually or as a team to keep every guest entertained from start to finish.",
    body: [
      "Our variety performers play libraries, schools, camps, backyards and festival grounds. Juggling and unicycle shows hold a room of kids spellbound, face painters turn lines into a gallery of butterflies, superheroes and sugar skulls, and balloon artists twist everything from swords to full-size sculptures.",
      "Need décor too? Our balloon artists build columns, walls, centerpieces and character sculptures that set the scene before the party even starts.",
    ],
    highlights: [
      { title: "Shows that hold a crowd", text: "Juggling, unicycle and clown shows for kids and families." },
      { title: "Face painting for all ages", text: "From cheek art to full sugar-skull designs." },
      { title: "Balloon twisting & décor", text: "Take-home creations plus columns, walls and sculptures." },
    ],
    formats: ["Clown show", "Juggling & unicycle show", "Face painting", "Balloon twisting", "Balloon décor"],
    occasions: ["birthdays", "schools", "festivals", "corporate"],
    card: img("variety", 1, "Two clowns in colorful costumes with balloon swords"),
    cover: img("roster", 5, "Party entertainers cover art: face painting, juggling and balloon art at an outdoor party"),
    hero: img("variety", 2, "Smiling boy with a Spider-Man face painting"),
    gallery: gallery(
      "variety",
      Array.from({ length: 40 }, (_, i) => i + 1),
      "Clowns, jugglers, face painting and balloon art",
    ),
    videos: [
      video("party-banquet-juggling", 720, 1280, "Club juggling at a banquet"),
      video("party-camp-juggling", 720, 1280, "Juggling show for campers"),
      video("party-library-juggling", 720, 1280, "Library juggling show"),
      video("party-german-wheel", 720, 1280, "German wheel stunts"),
      video("party-clown-entrance", 478, 850, "Clown party entrance"),
      video("party-festival-juggling", 960, 720, "Festival juggling"),
    ],
    seoTitle: "Clowns, Jugglers, Face Painters & Balloon Artists for Hire",
    seoDescription:
      "Book clowns, jugglers, face painters and balloon artists for kids' parties, schools, libraries, camps and festivals.",
  },
  {
    slug: "actors-pranksters",
    name: "Professional Actors & Pranksters",
    short: "Actors & Pranksters",
    kicker: "On-camera talent",
    headline: "Talent for the moments you can't script.",
    intro:
      "Professional actors, on-camera talent and creative performers for productions, content, brand activations and the kind of harmless surprise your guests will replay for years.",
    body: [
      "Our actors work on film sets, podcasts and branded content — and they bring that same polish to live events. Cast a character for a launch, a role for your shoot, or a staged prank that turns a party into a punchline.",
      "Tell us what you have in mind — one actor or a full cast — and we'll line up the talent and put together a clear quote.",
    ],
    highlights: [
      { title: "On-camera ready", text: "Experienced on sets, shoots and studio productions." },
      { title: "Staged pranks & surprises", text: "Harmless, rehearsed and built around your guest of honor." },
      { title: "Brand & event characters", text: "Talent for activations, launches and themed events." },
    ],
    formats: ["Film & video roles", "Commercial & content shoots", "Staged pranks", "Event characters"],
    occasions: ["productions", "corporate", "milestones"],
    card: img("actors", 5, "Actor performing on a rooftop film set at night"),
    cover: img("roster", 6, "Actors and pranksters cover art: a prankster signaling to keep quiet"),
    hero: img("actors", 2, "Actor on set beside a film camera and SUV"),
    gallery: gallery("actors", [7, 3, 2, 4, 5, 11, 6], "Actors and production"),
    videos: [],
    seoTitle: "Actors & Pranksters for Hire — On-Camera Talent",
    seoDescription:
      "Book professional actors, on-camera talent and staged pranks for productions, content shoots, brand activations and parties.",
  },
];

export function getAct(slug: string) {
  return acts.find((a) => a.slug === slug);
}

export function actsFor(occasion: OccasionId) {
  return acts.filter((a) => a.occasions.includes(occasion));
}

export const heroWall: Img[][] = [
  [
    img("mj", 12, "Michael Jackson tribute artists with the sequin glove and red Thriller jacket"),
    img("variety", 2, "Child with Spider-Man face paint"),
    img("santa", 1, "Santa with two girls by the fireplace"),
    img("elvis", 1, "Elvis tribute at a birthday party"),
  ],
  [
    img("spider", 1, "Spider-Man with the birthday boy"),
    img("variety", 1, "Two clowns with balloon swords"),
    img("mj", 5, "Kids dancing with a Michael Jackson tribute"),
    img("variety", 6, "Balloon monkeys"),
  ],
  [
    img("santa", 7, "Santa and an elf"),
    img("mj", 6, "Michael Jackson tribute in a gold-trimmed jacket"),
    img("variety", 3, "Girl with butterfly face paint"),
    img("spider", 2, "Spider-Man in the black suit"),
  ],
];
