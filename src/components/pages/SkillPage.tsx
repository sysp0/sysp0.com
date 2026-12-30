import Link from "next/link";
import { SkillGlyph } from "@/components/brand/SkillGlyph";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PageHead } from "@/components/layout/PageHead";
import { Chat } from "@/components/ui/Chat";
import { localePath, type Locale } from "@/lib/i18n";
import { getSkill, getSkills, quote, REPO } from "@/lib/site";

/** One thing Ganjnameh can do: Sara using it, what you say, what happens next and one thing to know. */
export function SkillPage({ locale, name }: { locale: Locale; name: string }) {
  const { list, chat, page } = getSkills(locale);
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
            <Chat turns={[skill.example]} you={chat.you} brain={chat.brain} label={chat.label} className="chat-wide" />
            <div className="skill-parts">
              <section className="panel panel-peach" aria-labelledby="says">
                <h2 id="says">{page.says}</h2>
                <ul className="skill-says">{skill.says.map((phrase) => <li key={phrase}>{quote(locale, phrase)}</li>)}</ul>
              </section>
              <section className="panel" aria-labelledby="steps">
                <h2 id="steps">{page.steps}</h2>
                <ol className="skill-steps">{skill.steps.map((step) => <li key={step}>{step}</li>)}</ol>
              </section>
              <section className="panel panel-lilac skill-limit" aria-labelledby="limit">
                <h2 id="limit">{page.limit}</h2>
                <p>{skill.limit}</p>
              </section>
            </div>
            <p className="skill-end">
              <a href={`${REPO}/blob/main/skills/${group.name}/${name}/SKILL.md`} className="cd-link cd-link-secondary">{page.source}</a>
              <Link href={localePath(locale, "/skills")} className="skill-all cd-link cd-link-secondary">{page.all}</Link>
              <span>{page.next}: <Link href={to(next.name)} className="cd-link cd-link-secondary">{next.title}</Link></span>
            </p>
          </article>
        </div>
      </main>
      <Footer locale={locale} />
    </>
  );
}
