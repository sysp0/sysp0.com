import { Space_Grotesk, Vazirmatn } from "next/font/google";

// Replaces Inter and Space Grotesk on Persian pages (see html[lang="fa"] in globals.css).
export const vazirmatn = Vazirmatn({ variable: "--font-vazirmatn", subsets: ["arabic", "latin"] });

// The closing line of the footer stays in English on Persian pages, so it keeps the English display font. It is far down the page: no preload.
export const spaceGroteskLine = Space_Grotesk({ variable: "--font-space-grotesk", subsets: ["latin"], weight: "700", preload: false });
