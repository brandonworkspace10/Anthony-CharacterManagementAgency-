import media from "./media.json";

export type Img = { src: string; w: number; h: number; blur: string; alt: string };
export type Video = { src: string; poster: string; w: number; h: number; title: string };

type Cat = keyof typeof media;

export function img(cat: Cat, num: number, alt: string): Img {
  const key = `/media/${cat}/${String(num).padStart(2, "0")}.webp`;
  const found = media[cat].find((m) => m.src === key);
  if (!found) throw new Error(`Missing media ${key}`);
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
    image: img("spider", 1, "Spider-Man posing with a family at a backyard birthday party"),
  },
  {
    id: "holiday",
    phrase: "a holiday party",
    label: "Holiday parties",
    blurb: "Home visits, photo nights and office parties with a Santa worth the wait.",
    image: img("santa", 9, "Santa Claus with two children beside a decorated Christmas tree"),
  },
  {
    id: "corporate",
    phrase: "a company event",
    label: "Corporate & company events",
    blurb: "Headline acts and roaming entertainers that make the company party the one people remember.",
    image: img("mj", 19, "Michael Jackson tribute artist in a gold military jacket"),
  },
  {
    id: "schools",
    phrase: "a school or library visit",
    label: "Schools, libraries & camps",
    blurb: "Juggling shows, balloon art and face painting built for big, excited audiences.",
    image: img("variety", 9, "Juggler performing for children in a library"),
  },
  {
    id: "milestones",
    phrase: "a wedding or milestone",
    label: "Weddings & milestone birthdays",
    blurb: "Sweet 16s, 50ths, anniversaries and receptions — the surprise that gets everyone dancing.",
    image: img("elvis", 2, "Elvis tribute artist singing at an outdoor birthday party"),
  },
  {
    id: "festivals",
    phrase: "a festival or fair",
    label: "Festivals & community events",
    blurb: "Stage-ready performers and walk-around characters for crowds of every size.",
    image: img("variety", 1, "Unicycle juggling act performing in a gym"),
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
    card: img("mj", 18, "Michael Jackson tribute artist performing on stage in a silver jacket"),
    hero: img("mj", 13, "Michael Jackson tribute artist striking a Billie Jean pose"),
    gallery: gallery("mj", [18, 19, 20, 15, 16, 17, 8, 4, 11, 2, 10, 6, 13, 1, 9, 5, 14, 3, 12, 7], "Michael Jackson tribute performer"),
    videos: [
      video("mj-07", 576, 1024, "Billie Jean on stage"),
      video("mj-01", 720, 1280, "Live theater performance"),
      video("mj-04", 636, 960, "Thriller at a private party"),
      video("mj-03", 720, 1280, "Dance-floor set"),
      video("mj-05", 720, 1090, "Smooth Criminal party appearance"),
      video("mj-02", 1280, 592, "Festival and stage highlights"),
      video("mj-06", 1280, 592, "Man in the Mirror, live"),
    ],
    seoTitle: "Michael Jackson Impersonator for Hire",
    seoDescription:
      "Book a Michael Jackson tribute artist for birthdays, Sweet 16s, corporate events and festivals in NJ, NY, PA and up and down the East Coast.",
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
    card: img("elvis", 7, "Elvis tribute artist in a white jumpsuit singing on stage"),
    hero: img("elvis", 8, "Elvis tribute artist singing into a microphone"),
    gallery: gallery("elvis", [1, 3, 6, 2, 4, 5, 7, 8], "Elvis tribute performer"),
    videos: [
      video("elvis-02", 854, 480, "Viva Las Vegas finale"),
      video("elvis-01", 540, 960, "Live performance"),
    ],
    seoTitle: "Elvis Impersonator for Hire",
    seoDescription:
      "Book a live-singing Elvis tribute artist for milestone birthdays, anniversaries, weddings, senior communities and corporate events on the East Coast.",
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
    card: img("santa", 9, "Santa Claus holding two young children by a white Christmas tree"),
    hero: img("santa", 2, "Santa Claus seated by a fireplace with two girls in holiday dresses"),
    gallery: gallery("santa", [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13], "Santa Claus performer"),
    videos: [],
    seoTitle: "Santa Claus for Hire — Home Visits & Holiday Parties",
    seoDescription:
      "Book Santa Claus for home visits, office holiday parties, schools and tree lightings in NJ, NY, PA and across the East Coast. Elf helpers available.",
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
    card: img("spider", 5, "Spider-Man crouching with a young boy at a backyard party"),
    hero: img("spider", 4, "Spider-Man crouching beside a birthday cake"),
    gallery: gallery("spider", [1, 8, 3, 10, 5, 12, 2, 9, 4, 11, 6, 7], "Spider-Man party performer"),
    videos: [],
    seoTitle: "Spider-Man Party Character for Hire",
    seoDescription:
      "Book a Spider-Man party character for kids' birthday parties, daycares and community events in NJ, NY, PA and up and down the East Coast.",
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
    card: img("variety", 25, "Two clowns in colorful costumes with balloon swords"),
    hero: img("variety", 23, "Smiling boy with a Spider-Man face painting"),
    gallery: gallery(
      "variety",
      [6, 11, 1, 13, 8, 4, 15, 2, 10, 5, 14, 7, 3, 12, 9, 16, 22, 17, 25, 19, 27, 21, 18, 24, 20, 26, 23, 28, 29, 30, 31, 32, 33, 34, 35],
      "Clowns, jugglers, face painting and balloon art",
    ),
    videos: [],
    seoTitle: "Clowns, Jugglers, Face Painters & Balloon Artists for Hire",
    seoDescription:
      "Book clowns, jugglers, face painters and balloon artists for kids' parties, schools, libraries, camps and festivals across the East Coast.",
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
    hero: img("actors", 2, "Actor on set beside a film camera and SUV"),
    gallery: gallery("actors", [7, 3, 2, 4, 5, 11, 6], "Actors and production"),
    videos: [],
    seoTitle: "Actors & Pranksters for Hire — On-Camera Talent",
    seoDescription:
      "Book professional actors, on-camera talent and staged pranks for productions, content shoots, brand activations and parties on the East Coast.",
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
    img("mj", 13, "Michael Jackson tribute artist"),
    img("variety", 23, "Child with Spider-Man face paint"),
    img("santa", 2, "Santa with two girls"),
    img("elvis", 7, "Elvis tribute on stage"),
  ],
  [
    img("spider", 5, "Spider-Man with a boy at a party"),
    img("variety", 10, "Two clowns"),
    img("mj", 5, "Kids dancing with Michael Jackson tribute"),
    img("variety", 15, "Balloon flower bouquet"),
  ],
  [
    img("santa", 9, "Santa with children"),
    img("mj", 19, "Michael Jackson tribute in gold jacket"),
    img("variety", 1, "Unicycle juggler"),
    img("spider", 4, "Spider-Man with birthday cake"),
  ],
];
