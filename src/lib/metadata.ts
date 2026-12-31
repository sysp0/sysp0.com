import type { Metadata, Viewport } from "next";
import { SITE_URL, localePath, pairedAlternates, type Locale, type PairedPath } from "./i18n";
import type { LabEntry } from "./content";
import { getSite, getSkill, getSkills } from "./site";

const icons: Metadata["icons"] = { icon: "/favicon.svg" };

export function rootMetadata(locale: Locale): Metadata {
  const { meta } = getSite(locale);
  const url = `${SITE_URL}${localePath(locale, "/")}`;
  return {
    metadataBase: new URL(SITE_URL),
    title: "SYSP0: Start at P0. Build the system.",
    description: meta.description,
    openGraph: {
      title: "SYSP0",
      description: "Start at P0. Build the system.",
      url,
      siteName: "SYSP0",
      type: "website",
      locale: locale === "fa" ? "fa_IR" : "en_US",
      images: [{ url: "/og.png", width: 1200, height: 630, alt: "SYSP0: Start at P0. Build the system." }],
    },
    twitter: { card: "summary_large_image" },
    icons,
    manifest: "/site.webmanifest",
  };
}

export const rootViewport: Viewport = { themeColor: "#191970" };

const DESCRIPTION_KEY = { "/me": "me", "/sys/me": "sysMe", "/lab": "lab", "/skills": "skills" } as const;

/** Title, description, canonical and hreflang links for a page that exists in both languages. */
export function pairedMetadata(locale: Locale, path: PairedPath): Metadata {
  const alternates = pairedAlternates(locale, path);
  if (path === "/") return { alternates };
  return {
    title: `${path} · SYSP0`,
    description: path === "/log" ? getSite(locale).log.intro : getSite(locale).meta[DESCRIPTION_KEY[path]],
    alternates,
  };
}

/** The plugin's page is shared as a link of its own, so it carries its own title and picture. */
export function skillsMetadata(locale: Locale): Metadata {
  const title = getSkills(locale).metaTitle;
  const paired = pairedMetadata(locale, "/skills");
  const description = getSite(locale).meta.skills;
  return {
    ...paired,
    title,
    openGraph: {
      title, description, url: `${SITE_URL}${localePath(locale, "/skills")}`, siteName: "SYSP0", type: "website",
      locale: locale === "fa" ? "fa_IR" : "en_US",
      images: [{ url: "/skills-og.png", width: 1200, height: 630, alt: title }],
    },
  };
}

export const labMetadata = (locale: Locale, entry: LabEntry): Metadata => ({
  title: `/lab/${entry.slug} · SYSP0`,
  description: locale === "fa" ? entry.summaryFa : entry.summary,
  alternates: pairedAlternates(locale, `/lab/${entry.slug}`),
});

export function skillMetadata(locale: Locale, name: string): Metadata {
  const { skill } = getSkill(locale, name);
  const path = `/skills/${name}` as const;
  const title = locale === "fa" ? `${skill.title} · گنج‌نامه` : `${skill.title} · Ganjnameh`;
  return {
    title,
    description: skill.about,
    alternates: pairedAlternates(locale, path),
    openGraph: {
      title, description: skill.about, url: `${SITE_URL}${localePath(locale, path)}`, siteName: "SYSP0", type: "website",
      locale: locale === "fa" ? "fa_IR" : "en_US",
      images: [{ url: "/skills-og.png", width: 1200, height: 630, alt: title }],
    },
  };
}
