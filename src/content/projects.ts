import { asset } from "@/lib/asset";
/**
 * Projects, as listed on the company's existing website.
 * Photographs are the company's own, recovered from that site at their original
 * (small) size. Captions describe only what is visible in the picture: the exact
 * scope of work at each property has not been confirmed and is not claimed here.
 */
export type Photo = {
  src: string;
  w: number;
  h: number;
  alt: string;
  caption: string;
};

export type Project = {
  slug: string;
  name: string;
  place: string;
  group: string;
  type: string;
  /** One line for index pages. */
  summary: string;
  /** Public, general facts about the building. */
  about: string[];
  /** What the archive photographs show. */
  stonework: string;
  photos: Photo[];
};

const photo = (
  name: string,
  w: number,
  h: number,
  alt: string,
  caption: string,
): Photo => ({
  src: asset(`/projects/${name}.webp`),
  w,
  h,
  alt,
  caption,
});

export const projects: Project[] = [
  {
    slug: "oberoi-amarvilas-agra",
    name: "The Oberoi Amarvilas",
    place: "Agra",
    group: "Oberoi Group",
    type: "Hotel",
    summary:
      "A patterned stone lobby and terraces, 600 metres from the Taj Mahal.",
    about: [
      "Amarvilas stands about 600 metres from the Taj Mahal, and its terraces, pools and pavilions are laid out in the Mughal manner to face it.",
      "A hotel in that position invites the obvious comparison. The floors had to hold up to it.",
    ],
    stonework:
      "The archive photographs show the circular lobby, its floor set out in a radiating pattern of red and cream stone under the dome, and the stepped terrace beyond.",
    photos: [
      photo(
        "amarvilas-lobby",
        1114,
        789,
        "Circular hotel lobby with a domed ceiling, a chandelier and a floor patterned in red and cream stone",
        "The lobby floor, laid to the curve of the room.",
      ),
      photo(
        "amarvilas-terrace",
        800,
        505,
        "White marble staircase and balustrades rising from a floor of diamond-patterned stone",
        "Stair and balustrade above a diamond-pattern floor.",
      ),
      photo(
        "amarvilas-exterior",
        454,
        341,
        "The hotel at dusk, its arcades lit and reflected in terraced pools",
        "The terraces at dusk.",
      ),
    ],
  },
  {
    slug: "oberoi-udaivilas-udaipur",
    name: "The Oberoi Udaivilas",
    place: "Udaipur",
    group: "Oberoi Group",
    type: "Hotel",
    summary:
      "Polished dark green floors with white inlay, in a palace of domes on Lake Pichola.",
    about: [
      "Udaivilas is built as a sequence of courtyards, domes and pavilions on the shore of Lake Pichola, in the tradition of the palaces of Mewar.",
    ],
    stonework:
      "The archive photographs show floors of polished dark green stone, cut with white diamonds and a white geometric panel, running through the public rooms. A dark polished floor forgives nothing: every joint and every change of level shows in the reflection.",
    photos: [
      photo(
        "udaivilas-floor-1",
        800,
        638,
        "Polished dark green stone floor with a white geometric inlaid panel, reflecting the room",
        "Dark floor, white inlay. The reflection is the test of the levels.",
      ),
      photo(
        "udaivilas-floor-2",
        800,
        558,
        "Long gallery with a polished dark floor set with small white diamonds",
        "The gallery floor, set with white diamonds.",
      ),
      photo(
        "udaivilas-exterior",
        454,
        341,
        "Aerial view of the hotel's domes and courtyards among trees",
        "Domes and courtyards from above.",
      ),
    ],
  },
  {
    slug: "oberoi-rajvilas-jaipur",
    name: "The Oberoi Rajvilas",
    place: "Jaipur",
    group: "Oberoi Group",
    type: "Hotel",
    summary:
      "White marble bathrooms, fitted around sunken baths and private courtyards.",
    about: [
      "Rajvilas is laid out like a Rajasthani fort set in gardens, with guests housed in villas and tents around courtyards.",
    ],
    stonework:
      "The archive photographs are of the bathrooms: white marble with a grey vein, carried across floor, wall and bath surround so that the veining reads as one surface. Bathroom work is small in area and unforgiving, because the stone meets glass, metal and water at every edge.",
    photos: [
      photo(
        "rajvilas-bath-1",
        800,
        650,
        "Sunken bath lined in white veined marble, seen from above",
        "A sunken bath in white marble.",
      ),
      photo(
        "rajvilas-bath-2",
        501,
        395,
        "Marble-lined bathroom with a glass wall onto a planted courtyard and a bath strewn with petals",
        "Bathroom opening onto a private courtyard.",
      ),
      photo(
        "rajvilas-court",
        589,
        800,
        "A lit courtyard seen through a tall arch, with a polished stone floor",
        "Courtyard, through the arch.",
      ),
    ],
  },
  {
    slug: "the-imperial-new-delhi",
    name: "The Imperial",
    place: "New Delhi",
    group: "Independent",
    type: "Hotel",
    summary:
      "An inlaid star medallion in the foyer of a 1930s landmark on Janpath.",
    about: [
      "The Imperial opened on Janpath in the 1930s, part of the new capital laid out by Edwin Lutyens, and mixes colonial and Art Deco detail.",
      "The company names The Imperial, with the Oberoi Group, among its longest-standing clients.",
    ],
    stonework:
      "The archive photographs show the foyer floor: an octagonal medallion with an eight-point star at its centre, bordered in dark green, set into pale marble. A second photograph shows a circular inlaid motif in a corridor.",
    photos: [
      photo(
        "imperial-foyer",
        600,
        449,
        "Hotel foyer with an octagonal inlaid floor medallion containing an eight-point star",
        "The foyer medallion.",
      ),
      photo(
        "imperial-lobby",
        640,
        480,
        "Corridor with a pale marble floor inlaid with a dark circular motif and border",
        "Inlaid roundel and border in a corridor.",
      ),
      photo(
        "imperial-room",
        480,
        313,
        "Guest room with colonial furniture and a patterned stone floor",
        "A guest room.",
      ),
    ],
  },
  {
    slug: "trident-gurgaon",
    name: "Trident, Gurgaon",
    place: "Gurgaon",
    group: "Oberoi Group",
    type: "Hotel",
    summary:
      "A business hotel planned around courtyards, walkways and reflecting pools.",
    about: [
      "The Trident sits in seven acres of gardens and is planned as a low building of domes, long walkways, inner courtyards and reflecting pools. When the company's archive was assembled it traded as the Trident Hilton.",
    ],
    stonework:
      "One photograph survives in the archive: a hall floored in white stone, edged with a black and white chequered band.",
    photos: [
      photo(
        "trident-lobby",
        640,
        480,
        "Bright hall with a white stone floor and a border of black and white chequers",
        "White floor with a chequered border.",
      ),
    ],
  },
  {
    slug: "gd-goenka-world-school",
    name: "G D Goenka World School",
    place: "Gurgaon",
    group: "G D Goenka",
    type: "School",
    summary:
      "A zigzag forecourt in red and yellow stone, and chequered floors inside.",
    about: ["A residential school campus on the Sohna road, south of Gurgaon."],
    stonework:
      "The archive photographs show the forecourt, paved in a zigzag of red, yellow and cream stone, an interior hall laid in a cream and beige chequer, and the entrance steps.",
    photos: [
      photo(
        "goenka-forecourt",
        581,
        480,
        "School forecourt paved in a zigzag pattern of red, yellow and cream stone",
        "The forecourt.",
      ),
      photo(
        "goenka-hall",
        640,
        480,
        "Interior hall with a chequered floor in cream and beige stone",
        "Chequered floor in a hall.",
      ),
      photo(
        "goenka-entrance",
        635,
        469,
        "Carved timber entrance doors above stone steps",
        "The entrance.",
      ),
    ],
  },
];

export const projectBySlug = new Map(projects.map((p) => [p.slug, p]));

/**
 * The full client list published on the existing website, in the names used there.
 * Entries with a slug have photographs in the archive.
 */
export const clientList: {
  name: string;
  place: string;
  group?: string;
  slug?: string;
}[] = [
  {
    name: "The Oberoi Rajvilas",
    place: "Jaipur",
    group: "Oberoi Group",
    slug: "oberoi-rajvilas-jaipur",
  },
  {
    name: "The Oberoi Amarvilas",
    place: "Agra",
    group: "Oberoi Group",
    slug: "oberoi-amarvilas-agra",
  },
  {
    name: "The Oberoi Udaivilas",
    place: "Udaipur",
    group: "Oberoi Group",
    slug: "oberoi-udaivilas-udaipur",
  },
  { name: "Trident", place: "Udaipur", group: "Oberoi Group" },
  {
    name: "Trident",
    place: "Gurgaon",
    group: "Oberoi Group",
    slug: "trident-gurgaon",
  },
  { name: "The Imperial", place: "New Delhi", slug: "the-imperial-new-delhi" },
  {
    name: "The Maurya Sheraton & Towers",
    place: "New Delhi",
    group: "Welcomgroup",
  },
  { name: "Windsor Manor", place: "Bangalore", group: "Welcomgroup" },
  { name: "The Mughal Sheraton", place: "Agra", group: "Welcomgroup" },
  { name: "The Park", place: "New Delhi" },
  { name: "Park Royal", place: "New Delhi" },
  {
    name: "G D Goenka World School",
    place: "Gurgaon",
    slug: "gd-goenka-world-school",
  },
];
