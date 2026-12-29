import { asset } from "@/lib/asset";
/**
 * The stone library.
 * Names and swatches come from the company's own catalogue (2004 website).
 * The descriptive text is general knowledge about each rock type, not a
 * specification of Sarvodaya's stock. Availability must be confirmed on enquiry.
 */

export type Finish = "natural" | "polished";

export type FamilySlug =
  "marble" | "granite" | "sandstone" | "limestone" | "slate" | "quartzite";

export type Stone = {
  id: string;
  name: string;
  family: FamilySlug;
  finish?: Finish;
  /** The id of the same stone in the other finish, where the catalogue shows both. */
  pair?: string;
  image: string;
};

export type Family = {
  slug: FamilySlug;
  name: string;
  rock: string;
  oneLine: string;
  intro: string[];
  /** General guidance for the rock type. */
  facts: { label: string; value: string }[];
  uses: Application[];
  care: string;
};

export type Application =
  "floors" | "walls" | "wet-areas" | "kitchens" | "exteriors" | "decorative";

export const applications: { value: Application; label: string }[] = [
  { value: "floors", label: "Interior floors" },
  { value: "walls", label: "Walls and cladding" },
  { value: "wet-areas", label: "Bathrooms" },
  { value: "kitchens", label: "Kitchen counters" },
  { value: "exteriors", label: "Terraces and paving" },
  { value: "decorative", label: "Inlay and pattern" },
];

export const families: Family[] = [
  {
    slug: "marble",
    name: "Marble",
    rock: "Metamorphic",
    oneLine:
      "Recrystallised limestone. Takes the deepest polish and shows every vein.",
    intro: [
      "Marble begins as limestone. Heat and pressure recrystallise its calcite, and the minerals caught up in that change become the veining people choose it for.",
      "It takes a high polish, and it is soft. Acids in food and in many cleaning products etch the surface, which is why we steer marble towards floors, walls and bathrooms and away from kitchen counters.",
    ],
    facts: [
      { label: "Formed by", value: "Heat and pressure acting on limestone" },
      {
        label: "Hardness",
        value: "Moderate. Scratches more readily than granite",
      },
      { label: "Reacts to acid", value: "Yes. Etches on contact" },
      { label: "Finishes", value: "Polished, honed" },
    ],
    uses: ["floors", "walls", "wet-areas", "decorative"],
    care: "Seal with an impregnating sealer and clean with neutral products. Looked after this way, a marble floor will outlast the building around it.",
  },
  {
    slug: "granite",
    name: "Granite",
    rock: "Igneous",
    oneLine:
      "Crystallised from molten rock. Hard, dense and indifferent to acid.",
    intro: [
      "Granite forms when molten rock cools slowly under pressure. The trade also sells a few close relatives under the same name, such as syenite and diorite, and they behave in much the same way.",
      "It is hard, and the acids found in food and cleaning products do not attack it. That makes granite the stone we recommend first for kitchen counters and floors that take heavy traffic.",
    ],
    facts: [
      { label: "Formed by", value: "Slow crystallisation of molten rock" },
      { label: "Hardness", value: "High. Resists scratching and wear" },
      { label: "Reacts to acid", value: "No" },
      { label: "Finishes", value: "Polished, honed, flamed" },
    ],
    uses: ["floors", "kitchens", "walls", "exteriors"],
    care: "Granite is still porous. An impregnating sealer keeps oil and colour from staining it.",
  },
  {
    slug: "sandstone",
    name: "Sandstone",
    rock: "Sedimentary",
    oneLine:
      "Grains of sand, bound and banded. The building stone of Rajasthan and Agra.",
    intro: [
      "Sandstone is sand laid down in beds and cemented over time. The bedding shows as bands and ripples of colour, most plainly in the Teak and Rainbow stones.",
      "The catalogue shows most sandstones twice: split along the bed with a natural, riven face, and polished flat. The same stone reads very differently in each.",
    ],
    facts: [
      { label: "Formed by", value: "Sand deposited in layers and cemented" },
      { label: "Hardness", value: "Moderate. Varies with the stone" },
      { label: "Surface", value: "Riven along the bed, or polished" },
      { label: "Finishes", value: "Natural, honed, polished" },
    ],
    uses: ["exteriors", "walls", "floors"],
    care: "Sandstone is absorbent. Seal it where it will meet water or oil, and expect outdoor stone to weather.",
  },
  {
    slug: "limestone",
    name: "Limestone",
    rock: "Sedimentary",
    oneLine: "Fine-grained and even. Kota and Jaisalmer stone belong here.",
    intro: [
      "Limestone is fine-grained and even in colour, which makes it a quiet ground for a large floor. Kota stone, in blue and brown, has paved Indian buildings for generations. Jaisalmer stone is the yellow of the desert city it is named after.",
      "Each of the five limestones in the catalogue is shown both natural and polished.",
    ],
    facts: [
      { label: "Formed by", value: "Calcium carbonate deposited in water" },
      { label: "Hardness", value: "Moderate" },
      { label: "Reacts to acid", value: "Yes" },
      { label: "Finishes", value: "Natural, honed, polished" },
    ],
    uses: ["floors", "exteriors", "walls"],
    care: "Treat it as you would marble: a neutral cleaner, and a sealer where spills are likely.",
  },
  {
    slug: "slate",
    name: "Slate",
    rock: "Metamorphic",
    oneLine:
      "Splits into thin, textured sheets. Colour that runs from silver to rust.",
    intro: [
      "Slate cleaves into thin sheets, and the cleft face is the finish: slightly uneven, never slippery. The colour comes from the minerals in each bed, so one quarry can yield silver, green and rust.",
      "We export slate for floors, wall cladding and roofing.",
    ],
    facts: [
      { label: "Formed by", value: "Pressure acting on shale and mudstone" },
      { label: "Surface", value: "Naturally cleft" },
      { label: "Slip", value: "Textured underfoot" },
      { label: "Finishes", value: "Natural cleft, honed" },
    ],
    uses: ["exteriors", "floors", "walls", "wet-areas"],
    care: "Sealing deepens the colour and makes slate easier to keep clean. Leave it unsealed for a drier, chalkier look.",
  },
  {
    slug: "quartzite",
    name: "Quartzite",
    rock: "Metamorphic",
    oneLine:
      "Sandstone, recrystallised. Harder than marble, with a mineral sparkle.",
    intro: [
      "Quartzite is sandstone that heat and pressure have fused into something much harder. Many of these stones carry mica, which gives the surface a slight glitter in raking light.",
      "The catalogue pairs most quartzites, natural and polished.",
    ],
    facts: [
      { label: "Formed by", value: "Heat and pressure acting on sandstone" },
      { label: "Hardness", value: "High" },
      { label: "Surface", value: "Natural cleft, or polished" },
      { label: "Finishes", value: "Natural, polished" },
    ],
    uses: ["floors", "exteriors", "walls", "wet-areas"],
    care: "Hard-wearing and low in maintenance. Seal the natural face outdoors.",
  },
];

const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/**
 * A catalogue row: [name, finish?]. Order matches the image numbering in /public/stone/<family>/.
 * A "polished" entry directly after its natural counterpart is paired with it.
 */
type Row = [string, Finish?];

const catalogue: Record<FamilySlug, Row[]> = {
  marble: [["Bidasar Brown"], ["Bidasar Green"], ["Udaipur Green"]],
  granite: [
    ["Black Galaxy"],
    ["Chima Pink"],
    ["Forest Green"],
    ["Hasan Green"],
    ["Jet Black"],
    ["Jhansi Red"],
    ["Kashmere White"],
    ["Marigold"],
    ["Mukalsar Green"],
    ["Multicolour"],
    ["Multicolour Rawsilk"],
    ["Paradiso Dark"],
    ["Paradiso Light"],
    ["Platinum White"],
    ["Raniwara Yellow"],
    ["Red Multicolour"],
    ["Rosy Pink"],
    ["Sapphire Blue"],
    ["Sapphire Brown"],
    ["Seaweed Green"],
    ["Shivakasi"],
    ["Silver Grey"],
    ["Tropical Green"],
    ["Vizag Blue"],
    ["Zirawal White"],
  ],
  quartzite: [
    ["Copper Multicolour", "natural"],
    ["Copper Multicolour", "polished"],
    ["Copper Red", "natural"],
    ["Copper Red", "polished"],
    ["Golden", "natural"],
    ["Golden", "polished"],
    ["Green Mica", "natural"],
    ["Green Mica", "polished"],
    ["Green Weed", "natural"],
    ["Green Weed", "polished"],
    ["Himachal Black", "natural"],
    ["Himachal Black", "polished"],
    ["Silver Grey", "natural"],
    ["Silver Grey", "polished"],
  ],
  limestone: [
    ["Jaisalmer Yellow", "natural"],
    ["Jaisalmer Yellow", "polished"],
    ["Kota Blue", "natural"],
    ["Kota Blue", "polished"],
    ["Kota Brown", "natural"],
    ["Kota Brown", "polished"],
    ["Lime Black", "natural"],
    ["Lime Black", "polished"],
    ["Lime Pink", "natural"],
    ["Lime Pink", "polished"],
  ],
  sandstone: [
    ["Chocolate Mandana", "natural"],
    ["Chocolate Mandana", "polished"],
    ["Dholpur Beige", "natural"],
    ["Dholpur Beige", "polished"],
    ["Dholpur Pink", "natural"],
    ["Dholpur Pink", "polished"],
    ["Fossil Multicolour"],
    ["Green Mint", "natural"],
    ["Green Mint", "polished"],
    ["Jaisalmer"],
    ["Panther Yellow"],
    ["Rainbow"],
    ["Red Agra", "natural"],
    ["Red Agra", "polished"],
    ["Sparkle Brown", "natural"],
    ["Sparkle Brown", "polished"],
    ["Teak"],
    ["Teak 2"],
    ["Yellow Musk", "natural"],
    ["Yellow Musk", "polished"],
  ],
  slate: [
    ["Brown Rose"],
    ["Deoli Green"],
    ["Jak"],
    ["Copper"],
    ["Sparkle Green 2"],
    ["Silver Shine"],
    ["Silver Gray"],
    ["Sparkle Green"],
    ["Silver"],
    ["Panther"],
    ["Golden Multicolour"],
    ["Ocean Green"],
    ["Multi Pink 2"],
    ["Himachal Black Roofing"],
    ["Multi Classic"],
    ["Mhjow"],
    ["Jak Multicolour"],
    ["Kund Multicolour"],
    ["Multi Pink"],
    ["Rajared"],
  ],
};

export const stones: Stone[] = (Object.keys(catalogue) as FamilySlug[]).flatMap(
  (family) =>
    catalogue[family].map(([name, finish], i) => {
      const id = `${family}-${slug(name)}${finish === "polished" ? "-polished" : ""}`;
      const pair =
        finish === "natural"
          ? `${family}-${slug(name)}-polished`
          : finish === "polished"
            ? `${family}-${slug(name)}`
            : undefined;
      return {
        id,
        name,
        family,
        finish,
        pair,
        image: asset(`/stone/${family}/${i + 1}.webp`),
      };
    }),
);

export const stoneById = new Map(stones.map((s) => [s.id, s]));
export const familyBySlug = new Map(families.map((f) => [f.slug, f]));
export const stonesIn = (family: FamilySlug) =>
  stones.filter((s) => s.family === family);

/** One entry per stone for places that should not show both finishes. */
export const distinctStones = stones.filter((s) => s.finish !== "polished");

/**
 * Imported stone named on the company's website. No catalogue photographs exist for these.
 * Spellings follow the usual trade names (the old site reads "Satvario", "Greek Thosas").
 */
export const imported = {
  origins: ["Italy", "Spain", "Turkey", "Egypt", "Brazil"],
  stones: [
    "Onyx",
    "Statuario",
    "Perlato Sicilia",
    "Botticino",
    "Crema Marfil",
    "Travertine",
    "Thassos",
    "Blue Pearl",
    "Paradiso",
    "Grey William",
  ],
};
