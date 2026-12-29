import { asset } from "@/lib/asset";
/**
 * Decorative stonework from the company's catalogue (2004 website).
 * Codes are the catalogue's own. Sizes are the source photographs' pixel sizes
 * after processing (see scripts/build-assets.mjs).
 */
import sizes from "./craft-sizes.json";

export type Piece = {
  code: string;
  image: string;
  w: number;
  h: number;
  alt: string;
};

/** Pixel sizes are written by the asset script after trimming each plate. */
const piece = (kind: string, n: number, code: string, alt: string): Piece => {
  const [w, h] = (sizes as Record<string, number[]>)[`${kind}/${n}`];
  return { code, image: asset(`/craft/${kind}/${n}.webp`), w, h, alt };
};

export const inlayTableTops: Piece[] = [
  piece(
    "inlay",
    1,
    "PT 011",
    "Black marble table top inlaid with a dense field of flowers and birds",
  ),
  piece(
    "inlay",
    2,
    "PT 017",
    "Black marble table top with an octagonal cartouche and scrolling vines",
  ),
  piece(
    "inlay",
    3,
    "PT 019",
    "Black marble table top with a formal border and interlaced strapwork",
  ),
  piece(
    "inlay",
    4,
    "PT 021",
    "Black marble table top with gold-coloured arabesques",
  ),
];

export const inlayPanels: Piece[] = [
  piece(
    "inlay",
    8,
    "WP 005",
    "Wall panel: a peacock on a flowering branch, inlaid in black marble",
  ),
  piece(
    "inlay",
    9,
    "WP 006",
    "Wall panel: a bluebird among fruit and leaves, inlaid in black marble",
  ),
  piece(
    "inlay",
    10,
    "WP 007",
    "Wall panel: a cockatoo on a fruiting branch, inlaid in black marble",
  ),
  piece(
    "inlay",
    5,
    "MT 021",
    "Green marble tile with a sixteen-point geometric rosette",
  ),
  piece("inlay", 6, "MT 032", "Tile of interlocking blue and white stars"),
  piece("inlay", 7, "MT 009", "Beige marble tile with a dark star medallion"),
];

export const inlayBorders: Piece[] = [
  ["PB 007", 11, "Black border with a running floral vine"],
  ["PB 009", 12, "Border of linked green scrolls"],
  ["PB 011", 13, "Border of red and green roundels"],
  ["PB 018", 14, "White border with blue and red flowers"],
  ["PB 019", 15, "Border of repeating tulips"],
  ["PB 020", 16, "Border of pale green palmettes"],
  ["PB 023", 17, "White border with small blue flowers"],
  ["PB 025", 18, "Yellow border with dark diamonds"],
  ["PB 032", 19, "White border with a fine leaf motif"],
  ["PB 027", 20, "White border with blue and red florets"],
  ["PB 035", 21, "White border with a narrow vine between dark rules"],
  ["PB 036", 22, "Grey-green border of fleur-de-lis"],
].map(([code, n, alt]) =>
  piece("inlay", n as number, code as string, alt as string),
);

export const mosaicMedallions: Piece[] = [
  ["MM 023", 1, "radiating petals in terracotta, cream and gold"],
  ["MM 002", 2, "scrolling arabesques on a cream ground"],
  ["MM 054", 4, "an eight-petal flower in rose and gold"],
  ["MM 072", 5, "concentric bands of black, white and tan"],
  ["MM 063", 6, "a small central star inside a blue-green ring"],
  ["MM 071", 7, "a twelve-point compass star in black and red"],
  ["MM 064", 8, "red and tan concentric rings"],
  ["MM 065", 9, "a ring of black and white checks around tan petals"],
  ["MM 066", 10, "an eight-point compass star on white"],
  ["MM 067", 11, "black and cream concentric rings"],
  ["MM 068", 12, "a black star on a red field"],
  ["MM 069", 13, "a red and white pinwheel"],
  ["MM 070", 14, "interlaced petals in grey, tan and red"],
].map(([code, n, alt]) =>
  piece(
    "mosaic",
    n as number,
    code as string,
    `Mosaic floor medallion: ${alt}`,
  ),
);

export const mosaicBorders: Piece[] = [
  ["MB 006", 15, "arches and fans in gold and red"],
  ["MB 009", 16, "a Greek key in black and gold"],
  ["MB 002", 17, "blue rings on a gold ground"],
  ["MB 005", 18, "a red wave scroll"],
].map(([code, n, alt]) =>
  piece("mosaic", n as number, code as string, `Mosaic border: ${alt}`),
);

export const tumbled: Piece[] = [
  ["MS 007", 1, "grey slate in small squares"],
  ["MS 010", 2, "pale green slate in small squares"],
  ["MS 012", 3, "rust and copper slate in small squares"],
  ["MS 015", 4, "mixed green slate in small squares"],
  ["TM 001", 5, "mixed coloured marbles"],
  ["TM 014", 6, "brown veined marble"],
  ["TM 015", 7, "green veined marble"],
  ["TM 023", 8, "mixed stone in a basket-weave"],
  ["TM 025", 9, "pink sandstone"],
  ["TM 032", 10, "yellow sandstone"],
  ["TM 036", 11, "pink pebble pieces"],
  ["TM 037", 12, "grey pebble pieces"],
].map(([code, n, alt]) =>
  piece("tumble", n as number, code as string, `Tumbled stone sheet: ${alt}`),
);

/** The floor types the company lists as its speciality. */
export const floorTypes = [
  "Geometric flooring patterns",
  "Pietra dura inlay in coloured and semi-precious stone",
  "Mosaic",
  "Motifs and floor medallions",
  "Tumbled stone",
  "Borders",
  "Stone parquet",
];

/** How a floor is made, as the company describes its own process. */
export const method = [
  {
    title: "Every dimension is drawn first",
    body: "The technical department sets out each stone on a CAD drawing of the room. Cuts are placed where they belong, so that no pattern ends in a sliver at a wall or a doorway.",
  },
  {
    title: "A mock-up is laid before the floor is",
    body: "Complex designs are built at full size in the sampling department. The architect approves the pattern, the stone and the finish there, and the technical problems surface there too.",
  },
  {
    title: "The stone is cut on site, by hand",
    body: "Factory-cut tile is quick to lay, and it leaves thick joints and small differences in level. We cut each piece to its neighbour with hand tools, in the room where it will stay.",
  },
  {
    title: "The floor is polished after it is laid",
    body: "Grinding and polishing the finished floor as one surface is what brings the joints down to a hairline and the levels to true. It takes longer and costs more. We do it on every job.",
  },
];
