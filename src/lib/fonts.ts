import localFont from "next/font/local";

export const anek = localFont({
  src: "../fonts/anek-latin.woff2",
  weight: "100 800",
  variable: "--font-anek",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "75% 125%" }],
});

/** Contains only the letters of සිතිජ. */
export const sinhala = localFont({ src: "../fonts/sinhala-name.woff2", weight: "100 900", variable: "--font-sinhala", display: "swap", preload: false });
