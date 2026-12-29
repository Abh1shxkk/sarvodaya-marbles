import { Bodoni_Moda, Hanken_Grotesk } from "next/font/google";

export const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
  display: "swap",
});

// Bodoni Moda: a didone with optical sizing. Left to itself the optical-size axis
// thins the hairlines to almost nothing at headline sizes, where they break up on
// screen, so globals.css pins the axis to a text cut and the letters stay solid.
export const display = Bodoni_Moda({
  variable: "--font-display",
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  display: "swap",
});
