import { z } from "zod";
import siteEn from "../../content/site.json";
import siteFa from "../../content/fa/site.json";
import skillsEn from "../../content/skills.json";
import skillsFa from "../../content/fa/skills.json";
import sysMeEn from "../../content/sys-me.json";
import sysMeFa from "../../content/fa/sys-me.json";
import type { Locale } from "./i18n";

const Cta = z.object({
  label: z.string(),
  href: z.string(),
  variant: z.enum(["primary", "secondary"]),
});

const Section = z.object({ title: z.string(), subtitle: z.string(), linkLabel: z.string(), show: z.number(), empty: z.string() });

/** A text with one part between two bars: that part stands on the orange block. */
const OneMarked = z.string().regex(/^[^|]*\|[^|]+\|[^|]*$/, "mark one part with |bars|");

// One schema for both languages: a key missing from content/fa/*.json breaks the build.
const SiteSchema = z.object({
  nav: z.array(z.object({ path: z.string(), label: z.string(), title: z.string(), description: z.string() })),
  ui: z.object({
    built: z.string(),
    forTheTeam: z.string(),
    forMe: z.string(),
    acrossEveryStage: z.string(),
    updated: z.string(),
    english: z.string(),
    switchTo: z.string(),
    switchLabel: z.string(),
    homeLabel: z.string(),
    navigationLabel: z.string(),
    footerLabel: z.string(),
    contactLabel: z.string(),
    now: z.string(),
  }),
  home: z.object({
    hero: z.object({ eyebrow: z.string(), title: z.string(), intro: z.string(), ctas: z.array(Cta) }),
    now: z.object({ text: z.string(), updated: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, "use YYYY-MM") }),
    map: z.object({ eyebrow: z.string(), title: z.string(), body: z.string() }),
    layersStrip: z.object({
      title: z.string(),
      eyebrow: z.string(),
      body: z.string(),
      cta: z.object({ label: z.string(), href: z.string() }),
    }),
    lab: Section,
    log: Section,
  }),
  me: z.object({
    title: z.string(),
    body: z.string(),
    links: z.record(z.string(), z.string()),
    photo: z.object({ src: z.string(), alt: z.string(), width: z.number(), height: z.number() }),
    sections: z.array(z.object({ label: z.string(), text: z.string() })),
  }),
  lab: z.object({ subtitle: z.string(), intro: z.string(), code: z.string(), demo: z.string(), status: z.record(z.string(), z.string()) }),
  log: z.object({
    title: z.string(), subtitle: z.string(), intro: z.string(), topics: z.string(),
    allPosts: z.string(), latest: z.string(), articles: z.string(), minuteRead: z.string(), readPost: z.string(),
    categories: z.array(z.object({ id: z.enum(["data", "infrastructure", "ai", "career"]), label: z.string() })),
    emptyCategory: z.string(), backToBlog: z.string(), tagTitle: z.string(), tagIntro: z.string(),
    tagPosts: z.string(), allTags: z.string(), tagsIntro: z.string(),
  }),
  notFound: z.object({ title: z.string(), body: z.string() }),
  footer: z.object({ tagline: z.string(), copyright: z.string(), contacts: z.array(z.object({ label: z.string(), href: z.string() })) }),
  meta: z.object({
    description: z.string(),
    me: z.string(),
    sysMe: z.string(),
    lab: z.string(),
    skills: z.string(),
  }),
});

const Architecture = z.object({
  title: z.string(),
  intro: z.string(),
  stages: z.array(z.object({ name: z.string(), description: z.string(), items: z.array(z.string()) })),
  crossCutting: z.object({ description: z.string(), items: z.array(z.string()) }),
});

const CompanyId = z.enum(["zharf-pouyan", "utravs"]);

const Layer = z.object({
  id: z.string(),
  tag: z.string(),
  name: z.string(),
  /** The name again, for somebody who has never heard it. */
  plain: z.string(),
  period: z.string(),
  company: CompanyId,
  team: z.string().optional(),
  role: z.string(),
  whatChanged: OneMarked,
  built: z.array(z.string()),
  forTheTeam: z.array(z.string()),
  forMe: z.array(z.string()),
  stack: z.array(z.string()),
  badge: z.string().optional(),
  architecture: Architecture.optional(),
});

const SysMeSchema = z.object({
  title: z.string(),
  intro: z.string(),
  companies: z.record(CompanyId, z.object({ name: z.string(), about: z.string() })),
  layers: z.array(Layer),
  ghost: z.object({ tag: z.string(), name: z.string(), text: z.string() }),
});

// The pages of the plugin.
const Skill = z.object({
  name: z.string(), title: z.string(), about: z.string(), say: z.string(),
  says: z.array(z.string()).min(1), steps: z.array(z.string()).min(1),
  example: z.object({ ask: z.string(), reply: z.string() }), limit: z.string(),
});
const SkillsSchema = z.object({
  metaTitle: z.string(),
  title: OneMarked,
  lead: z.string(),
  actions: z.object({ start: z.string(), code: z.string() }),
  chat: z.object({
    label: z.string(), you: z.string(), brain: z.string(),
    days: z.array(z.object({ when: z.string(), ask: z.string(), reply: z.string() })),
    note: z.string(), look: z.string(),
  }),
  story: z.object({ title: z.string(), body: z.array(z.string()) }),
  list: z.object({
    title: z.string(), intro: z.string(),
    groups: z.array(z.object({ name: z.string(), title: z.string(), skills: z.array(Skill) })),
  }),
  hear: z.object({
    title: z.string(), body: z.string(), from: z.string(),
    parts: z.array(z.object({ said: z.string(), kind: z.string(), text: z.string() })),
  }),
  start: z.object({
    title: z.string(), intro: z.string(), copy: z.string(), copied: z.string(),
    ways: z.array(z.object({ title: z.string(), text: z.string(), commands: z.array(z.string()), foot: z.string() })),
  }),
  facts: z.array(z.object({ title: z.string(), body: z.string() })),
  page: z.object({ all: z.string(), says: z.string(), steps: z.string(), limit: z.string(), source: z.string(), next: z.string() }),
});

export type Site = z.infer<typeof SiteSchema>;
export type SysMe = z.infer<typeof SysMeSchema>;
export type Layer = z.infer<typeof Layer>;
export type Architecture = z.infer<typeof Architecture>;

const sites = { en: SiteSchema.parse(siteEn), fa: SiteSchema.parse(siteFa) };
const sysMes = { en: SysMeSchema.parse(sysMeEn), fa: SysMeSchema.parse(sysMeFa) };

const skills = { en: SkillsSchema.parse(skillsEn), fa: SkillsSchema.parse(skillsFa) };

export const getSite = (locale: Locale): Site => sites[locale];
/** The plugin's repository; the example brain is the same address with -example. */
export const REPO = "https://github.com/sysp0/ganjnameh";
export const getSkills = (locale: Locale) => skills[locale];
export const skillNames = skills.en.list.groups.flatMap((group) => group.skills.map((skill) => skill.name));

/** One skill, its group, and the one after it; the last leads back to the first. */
export function getSkill(locale: Locale, name: string) {
  const { groups } = skills[locale].list;
  const group = groups.find((one) => one.skills.some((skill) => skill.name === name))!;
  const all = groups.flatMap((one) => one.skills);
  const at = all.findIndex((skill) => skill.name === name);
  return { skill: all[at], group, next: all[(at + 1) % all.length] };
}

/** What somebody says, in the quotation marks of the language. */
export const quote = (locale: Locale, words: string) => (locale === "fa" ? `«${words}»` : `“${words}”`);
export const getSysMe = (locale: Locale): SysMe => sysMes[locale];

/** The "currently learning" line. Null when the text is empty, so the line is hidden. */
export function getNow(locale: Locale) {
  const { now } = sites[locale].home;
  return now.text.trim() ? now : null;
}
