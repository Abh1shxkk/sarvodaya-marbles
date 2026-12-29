/**
 * Business facts. Every value here is taken from the company's existing website
 * or a public directory listing; see docs/RESEARCH.md for the source of each.
 * Do not add a phone number, address or account that has not been confirmed.
 */
export const site = {
  name: "Sarvodaya",
  descriptor: "The Stone Company",
  founded: 1989,
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.sarvodayamarbles.com",
  description:
    "Sarvodaya sources natural stone and lays it by hand. Marble, granite, sandstone, slate and quartzite from India and abroad; inlay, mosaic and patterned floors for hotels and private houses. New Delhi, since 1989.",
  address: {
    label: "Warehouse and showroom",
    lines: [
      "D 167, Okhla Industrial Area, Phase I",
      "New Delhi 110020",
      "India",
    ],
    street: "D 167, Okhla Industrial Area, Phase I",
    locality: "New Delhi",
    postalCode: "110020",
    country: "IN",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=D-167+Okhla+Industrial+Area+Phase+I+New+Delhi+110020",
  },
  phone: { display: "+91 11 2681 5440", href: "tel:+911126815440" },
  /** Confirmed by the owner (29 Dec 2026) as the number the business uses on WhatsApp. */
  whatsapp: { display: "+91 11 2681 5440", href: "https://wa.me/911126815440" },
  emails: [
    { name: "Sandeep Seth", address: "sseth@sarvodayamarbles.com" },
    { name: "Sandeep Gupta", address: "sgupta@sarvodayamarbles.com" },
  ],
  partners: ["Sandeep Seth", "Sandeep Gupta"],
} as const;

export const nav = [
  { href: "/materials", label: "Stone" },
  { href: "/craft", label: "Craft" },
  { href: "/projects", label: "Projects" },
  { href: "/about", label: "About" },
] as const;

export const enquiryTopics = [
  { value: "sourcing", label: "Sourcing stone" },
  { value: "selection", label: "Choosing a material" },
  { value: "hospitality", label: "A hotel or commercial project" },
  { value: "residence", label: "A private house" },
  { value: "custom", label: "Inlay, mosaic or a patterned floor" },
  { value: "installation", label: "Installation or fabrication" },
  { value: "restoration", label: "Restoration or maintenance" },
  { value: "general", label: "Something else" },
] as const;

export type EnquiryTopic = (typeof enquiryTopics)[number]["value"];
