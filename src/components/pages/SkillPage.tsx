import Link from "next/link";
import { SkillGlyph } from "@/components/brand/SkillGlyph";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PageHead } from "@/components/layout/PageHead";
import { localePath, type Locale } from "@/lib/i18n";
import { getSkill, getSkills, quote } from "@/lib/site";

const REPO = "https://github.com/sysp0/ganjnameh";

/** One skill: what you say, what happens, one example and where it stops. */
export function SkillPage({ locale, name }: { locale: Locale; name: string }) {
  const { list, page } = getSkills(locale);
  const { skill, group, next } = getSkill(locale, name);
  const to = (skillName: string) => localePath(locale, `/skills/${skillName}`);
  return (
    <>
      <Header locale={locale} path={`/skills/${name}`} active="/skills" />
      <main className="sysp0-frame flex-1 pt-6 pb-24 sm:pt-9 lg:pb-32">
        <div className="skill-page">
          <nav className="skill-nav" aria-label={list.title}>
            <Link href={localePath(locale, "/skills")}>{page.all}</Link>
            {list.groups.map((other) => (
              <div key={other.name}>
                <h2>{other.title}</h2>
                <ul>
                  {other.skills.map((one) => (
                    <li key={one.name}><Link href={to(one.name)} aria-current={one.name === name ? "page" : undefined}>{one.title}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
          <article>
            <PageHead path={to(name)} title={skill.title} aside={<SkillGlyph name={name} group={group.name} className="skill-tile-large" />}>
              <p className="lead">{skill.about}</p>
            </PageHead>

            <section className="skill-part" aria-labelledby="says">
              <h2 id="says">{page.says}</h2>
              <ul className="skill-part-body skill-says">{skill.says.map((phrase) => <li key={phrase}>{quote(locale, phrase)}</li>)}</ul>
            </section>
            <section className="skill-part" aria-labelledby="steps">
              <h2 id="steps">{page.steps}</h2>
              <ol className="skill-part-body skill-steps">{skill.steps.map((step) => <li key={step}>{step}</li>)}</ol>
            </section>
            <section className="skill-part" aria-labelledby="example">
              <h2 id="example">{page.example}</h2>
              <div className="skill-part-body skill-chat">
                <p className="skill-chat-you"><b>{page.you}</b>{skill.example.ask}</p>
                <p className="skill-chat-brain"><b>{page.brain}</b>{skill.example.reply}</p>
                <p className="skill-chat-note">{page.exampleNote}</p>
              </div>
            </section>
            <section className="skill-part" aria-labelledby="limit">
              <h2 id="limit">{page.limit}</h2>
              <p className="skill-part-body statement">{skill.limit}</p>
            </section>
            <p className="skill-end">
              <a href={`${REPO}/blob/main/skills/${group.name}/${name}/SKILL.md`} className="cd-link cd-link-secondary">{page.source}</a>
              <Link href={localePath(locale, "/skills")} className="skill-all cd-link cd-link-secondary">{page.all}</Link>
              <span>{page.next} <Link href={to(next.name)} className="cd-link cd-link-secondary">{next.title}</Link></span>
            </p>
          </article>
        </div>
      </main>
      <Footer locale={locale} />
    </>
  );
}
