import media from "./media.json";

export type Img = {
  src: string;
  w: number;
  h: number;
  blur: string;
  alt: string;
  /** Focal point for object-position when cropped. */ pos: string;
};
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

export type OccasionId = "birthdays" | "holiday" | "corporate" | "schools" | "milestones" | "festivals";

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
    cover: img(
      "roster",
      1,
      "Michael Jackson tribute cover art: performer in a white suit and fedora on a moonlit street",
    ),
    hero: img("mj", 1, "Michael Jackson tribute artist on stage in a crystal jacket under blue lights"),
    gallery: gallery(
      "mj",
      [22, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21],
      "Michael Jackson tribute performer",
    ),
    videos: [
      video("mj-thriller-dinner", 720, 1280, "Thriller at a dinner party"),
      video("mj-red-jacket-crowd", 720, 1280, "Working the room in the red jacket"),
      video("mj-parade-stage", 1280, 720, "Halloween parade main stage"),
      video("mj-performance-montage", 720, 1280, "Moonwalks on every kind of stage"),
    ],
    seoTitle: "Michael Jackson Impersonator for Hire",
    seoDescription: "Book a Michael Jackson tribute artist for birthdays, Sweet 16s, corporate events and festivals.",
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
    gallery: gallery("santa", [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23], "Santa Claus performer"),
    videos: [video("santa-storefront-promo", 1280, 720, "Santa at a storefront holiday promo")],
    seoTitle: "Santa Claus for Hire — Home Visits & Holiday Parties",
    seoDescription:
      "Book Santa Claus for home visits, office holiday parties, schools and tree lightings. Elf helpers available.",
  },
  {
    slug: "superhero-appearances",
    name: "Superhero Appearances",
    short: "Superheroes",
    kicker: "Superhero parties",
    headline: "Your little hero's favorite heroes, live.",
    intro:
      "Superhero party appearances in movie-quality suits — Spider-Man, the Hulk and more — with performers who know exactly how to make a five-year-old's day.",
    body: [
      "Our heroes arrive in character and keep the energy high from the first power pose to the last photo. Kids get hero moments, parents get the pictures, and the birthday kid gets the best seat in the house.",
      "Perfect for backyard and pool parties, party venues, daycares and community events. Tell us who your guest of honor is a fan of and we'll match the hero.",
    ],
    highlights: [
      { title: "Movie-quality suits", text: "Spider-Man in the classic and black suits, the Hulk and more." },
      { title: "Hero moments", text: "Poses, games and a birthday moment the guest of honor won't forget." },
      { title: "Photo-ready", text: "Plenty of time for pictures with every kid at the party." },
    ],
    formats: [
      "Birthday party appearance",
      "Photo meet & greet",
      "Daycare & school visit",
      "Community event walk-around",
    ],
    occasions: ["birthdays", "schools", "festivals"],
    card: img("spider", 1, "Spider-Man crouching with the birthday boy at a backyard party"),
    cover: img("roster", 4, "Superhero cover art: Spider-Man swinging between city skyscrapers"),
    hero: img("spider", 5, "Spider-Man standing tall in full costume"),
    gallery: gallery("spider", [7, 1, 2, 3, 4, 5, 6, 8, 9], "Superhero party performer"),
    videos: [
      video("superhero-hulk-party", 720, 1280, "The Hulk at a party venue"),
      video("superhero-hulk-street", 720, 900, "The Hulk makes an entrance"),
    ],
    seoTitle: "Superhero Party Characters for Hire — Spider-Man, Hulk & More",
    seoDescription:
      "Book superhero party characters like Spider-Man and the Hulk for kids' birthday parties, daycares and community events.",
  },
  {
    slug: "clowns",
    name: "Clowns",
    short: "Clowns",
    kicker: "Kids' entertainment",
    headline: "The party starts the second they walk in.",
    intro:
      "Professional party clowns who bring the games, the gags, the balloon twisting and the big laughs — from toddlers' birthdays to family festivals.",
    body: [
      "Our clowns play backyards, party rooms, libraries, schools and festival grounds. Every visit is built around the kids: a big entrance, interactive games and magic, music and dancing, and a parade of balloon creations to take home.",
      "Book one clown for a birthday or a team for a festival. Add face painting or balloon décor and the whole party is covered.",
    ],
    highlights: [
      { title: "Interactive shows", text: "Games, gags, music and dancing that pull every kid in." },
      { title: "Balloon creations", text: "Swords, animals and balloon hats for every guest." },
      { title: "Party-ready", text: "Arrive in full costume and run the party so you can enjoy it." },
    ],
    formats: ["Birthday party show", "Walk-around entertainment", "Balloon twisting", "Festival & community events"],
    occasions: ["birthdays", "schools", "festivals"],
    card: img("variety", 1, "Two clowns in colorful costumes with balloon swords"),
    cover: img("roster", 5, "Clowns cover art: face painting, juggling and balloon art at an outdoor party"),
    hero: img("variety", 5, "Smiling clown with a green wig and red nose"),
    gallery: gallery("variety", [1, 4, 5, 12, 17, 7, 8, 9, 25, 19, 26, 14, 22, 23, 24], "Party clown"),
    videos: [video("party-clown-entrance", 478, 850, "Clown party entrance")],
    seoTitle: "Clowns for Hire — Birthday Party Clowns",
    seoDescription:
      "Book a professional party clown for kids' birthday parties, schools, libraries and festivals. Games, balloon twisting and big laughs.",
  },
  {
    slug: "jugglers",
    name: "Jugglers",
    short: "Jugglers",
    kicker: "Variety shows",
    headline: "Clubs in the air, jaws on the floor.",
    intro:
      "Juggling, unicycle and circus-skills shows that hold a room of kids spellbound — and impress the grown-ups just as much.",
    body: [
      "Our jugglers perform at libraries, schools, camps, banquets and festivals. Expect clubs, rings and balancing acts, unicycle tricks and German wheel stunts, with plenty of volunteers pulled from the audience.",
      "Shows scale from an intimate library hour to a festival stage, and work indoors or out.",
    ],
    highlights: [
      { title: "Shows that hold a crowd", text: "Fast, funny juggling and balance acts for all ages." },
      { title: "Circus skills", text: "Unicycles, German wheel and balancing stunts." },
      { title: "Audience participation", text: "Kids help with the tricks and become part of the show." },
    ],
    formats: ["Juggling show", "Unicycle & circus skills", "Library & school programs", "Festival stage or strolling"],
    occasions: ["schools", "festivals", "birthdays", "corporate"],
    card: img("variety", 40, "Juggler performing in a banquet hall"),
    cover: img(
      "roster",
      7,
      "Jugglers cover art: two jugglers keeping clubs and balls in the air at an outdoor festival",
    ),
    hero: img("variety", 41, "Juggler performing for children in a library"),
    gallery: gallery("variety", [40, 41, 42, 39], "Juggler"),
    videos: [
      video("party-banquet-juggling", 720, 1280, "Club juggling at a banquet"),
      video("party-camp-juggling", 720, 1280, "Juggling show for campers"),
      video("party-library-juggling", 720, 1280, "Library juggling show"),
      video("party-german-wheel", 720, 1280, "German wheel stunts"),
      video("jugglers-chair-balance", 720, 1280, "Chair balancing outdoors"),
      video("jugglers-gym-show", 720, 1280, "Juggling show in the gym"),
      video("jugglers-hall-clubs", 720, 1280, "Clubs in the banquet hall"),
      video("jugglers-camp-circle", 720, 1280, "Camp juggling show"),
      video("party-festival-juggling", 960, 720, "Festival juggling"),
    ],
    seoTitle: "Jugglers for Hire — Juggling & Circus Shows",
    seoDescription:
      "Book a juggler for libraries, schools, camps, birthday parties and festivals. Juggling, unicycle and circus-skills shows.",
  },
  {
    slug: "face-painters-balloon-twisters",
    name: "Face Painters & Balloon Twisters",
    short: "Face Painters & Balloons",
    kicker: "Art for every guest",
    headline: "Every kid leaves as a masterpiece.",
    intro:
      "Face painters and balloon twisters who keep the line moving and every guest smiling — from cheek art and full designs to take-home balloon creations and décor.",
    body: [
      "Our face painters turn a line of kids into a gallery of butterflies, superheroes, tigers and sugar skulls, with designs for all ages. Our balloon twisters make everything from swords and animals to full-size sculptures.",
      "Need décor too? Our balloon artists build columns, walls, centerpieces and character sculptures that set the scene before the party even starts.",
    ],
    highlights: [
      { title: "Face painting for all ages", text: "From quick cheek art to full sugar-skull designs." },
      { title: "Balloon twisting", text: "Animals, swords, hats and characters to take home." },
      { title: "Balloon décor", text: "Columns, walls, centerpieces and sculptures." },
    ],
    formats: ["Face painting", "Balloon twisting", "Balloon décor", "Festival & event booths"],
    occasions: ["birthdays", "schools", "festivals", "corporate"],
    card: img("variety", 2, "Smiling boy with a Spider-Man face painting"),
    cover: img(
      "roster",
      8,
      "Face painters and balloon twisters cover art: a balloon dog and a butterfly face painting at a party",
    ),
    hero: img("variety", 34, "Boy with a red fox face painting"),
    gallery: gallery(
      "variety",
      [2, 3, 6, 34, 11, 13, 20, 15, 37, 21, 18, 38, 35, 36, 28, 10, 16, 27, 29, 30, 31, 32, 33],
      "Face painting and balloon art",
    ),
    videos: [],
    seoTitle: "Face Painters & Balloon Twisters for Hire",
    seoDescription:
      "Book face painters and balloon twisters for kids' parties, schools, festivals and corporate events. Balloon décor available.",
  },
  {
    slug: "magicians",
    name: "Magicians",
    short: "Magicians",
    kicker: "Magic & illusion",
    headline: "The trick they'll still be trying to figure out.",
    intro:
      "Close-up and stage magicians who leave guests of every age asking \u201chow did they do that?\u201d \u2014 from birthday-party magic shows to strolling sleight of hand at corporate events.",
    body: [
      "For kids, our magicians build a show around the birthday child: comedy, audience volunteers and a big finish that gets the whole room cheering. For grown-up crowds, it's close-up card magic and mind reading performed right in guests' hands.",
      "Book a stage show, strolling close-up magic during cocktail hour, or both.",
    ],
    highlights: [
      { title: "Kids' magic shows", text: "Comedy, volunteers and a birthday child who becomes the star." },
      { title: "Close-up magic", text: "Cards, coins and mind reading, inches from your guests' eyes." },
      { title: "Stage illusions", text: "A featured show for schools, festivals and company events." },
    ],
    formats: ["Birthday magic show", "Strolling close-up magic", "Stage show", "School & library programs"],
    occasions: ["birthdays", "corporate", "schools", "milestones", "festivals"],
    card: img("roster", 9, "Magician presenting a floating ace of spades under a spotlight"),
    cover: img("roster", 9, "Magicians cover art: a magician presenting a floating ace of spades under a spotlight"),
    hero: img("roster", 9, "Magician presenting a floating ace of spades under a spotlight"),
    gallery: [],
    videos: [],
    seoTitle: "Magicians for Hire — Kids' Magic Shows & Close-Up Magic",
    seoDescription:
      "Book a magician for kids' birthday parties, corporate events, schools and weddings. Stage shows and strolling close-up magic.",
  },
];

export function getAct(slug: string) {
  return acts.find((a) => a.slug === slug);
}

export function actsFor(occasion: OccasionId) {
  return acts.filter((a) => a.occasions.includes(occasion));
}

/** Anthony's "Cover Photo" picks from the shared folder, plus the MJ studio portrait he asked to keep. */
export const heroWall: Img[][] = [
  [
    img("mj", 1, "Michael Jackson tribute artist on stage in a crystal jacket"),
    img("variety", 2, "Child with Spider-Man face paint"),
    img("santa", 6, "Santa Claus beside the North Pole mailbox"),
    img("variety", 12, "Two clowns at a party"),
    img("elvis", 1, "Elvis tribute at a birthday party"),
    img("variety", 40, "Juggler in a banquet hall"),
  ],
  [
    img("spider", 7, "Spider-Man with a young fan"),
    img("mj", 6, "Michael Jackson tribute in a black and gold jacket"),
    img("variety", 6, "Balloon monkeys"),
    img("santa", 9, "Santa Claus on a holiday stage"),
    img("variety", 4, "Clown with kids at a birthday party"),
    img("mj", 17, "Two Michael Jackson tribute artists on stage"),
  ],
  [
    img("santa", 12, "Santa Claus with a child by the tree"),
    img("variety", 1, "Two clowns with balloon swords"),
    img("mj", 8, "Michael Jackson tribute in the red jacket on stage"),
    img("variety", 37, "Two kids with mustache face paint"),
    img("mj", 10, "Michael Jackson tribute concert on an outdoor stage"),
    img("variety", 17, "Clown surrounded by kids and balloons"),
  ],
];
