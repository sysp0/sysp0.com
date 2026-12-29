import Link from "next/link";
import { NoteBoard } from "@/components/brand/NoteBoard";
import { SkillGlyph } from "@/components/brand/SkillGlyph";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PathBar } from "@/components/layout/PathBar";
import { CommandBlock } from "@/components/ui/CommandBlock";
import { localePath, type Locale } from "@/lib/i18n";
import { getSkills, quote } from "@/lib/site";

export function SkillsPage({ locale }: { locale: Locale }) {
  const { title, lead, links, story, install, list, hear, privacy } = getSkills(locale);
  const [before, today, after] = title.split("|");
  return (
    <>
      <Header locale={locale} path="/skills" active="/skills" />
      <main className="sysp0-frame flex-1 pt-6 pb-24 sm:pt-9 lg:pb-32">
        <header className="skills-head">
          <PathBar path={localePath(locale, "/skills")} />
          <div className="skills-head-text">
            <h1 className="display display-page">{before}<bdi className="p0">{today}</bdi>{after}</h1>
            {lead.map((paragraph) => <p key={paragraph} className="lead">{paragraph}</p>)}
            <p className="flex flex-wrap gap-x-8 gap-y-1">
              {links.map((link) => <a key={link.href} href={link.href} className="cd-link cd-link-secondary">{link.label}</a>)}
            </p>
            <div className="skills-story">
              <NoteBoard className="note-board" />
              <div>
                <h2>{story.title}</h2>
                <p>{story.body}</p>
              </div>
            </div>
          </div>
          <div className="skills-install">
            {install.ways.map((way) => (
              <section key={way.title}>
                <h2>{way.title}</h2>
                <p>{way.text}</p>
                <CommandBlock commands={way.commands} copy={install.copy} copied={install.copied} />
                <p className="skills-foot">{way.foot}</p>
              </section>
            ))}
            <section>
              <h2>{install.works.title}</h2>
              <p>{install.works.text}</p>
            </section>
          </div>
        </header>

        <section className="mt-24 lg:mt-36" aria-labelledby="skills">
          <h2 id="skills" className="display display-section">{list.title}</h2>
          <p className="lead mt-4">{list.intro}</p>
          <div className="mt-10 lg:mt-14">
            {list.groups.map((group, i) => (
              <section key={group.name} id={group.name} className="skill-group" aria-labelledby={`${group.name}-title`}>
                <div className="skill-group-head">
                  <h3 id={`${group.name}-title`}><span aria-hidden="true">{(i + 1).toLocaleString(locale === "fa" ? "fa-IR" : "en-US", { minimumIntegerDigits: 2 })}</span>{group.title}</h3>
                  <p>{group.about}</p>
                  <p className="skill-group-start">{list.startWith} <b>{quote(locale, group.start)}</b></p>
                </div>
                <ul>
                  {group.skills.map((skill) => (
                    <li key={skill.name}>
                      <Link href={localePath(locale, `/skills/${skill.name}`)} className="skill-row">
                        <SkillGlyph name={skill.name} group={group.name} />
                        <span className="skill-row-text">
                          <span className="skill-row-title">{skill.title} <bdi dir="ltr">{skill.name}</bdi></span>
                          <span className="skill-row-about">{skill.about}</span>
                        </span>
                        <span className="skill-row-say">{quote(locale, skill.says[0])}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </section>

        <section data-reveal className="hear" aria-labelledby="hear">
          <div>
            <h2 id="hear" className="display display-section">{hear.title}</h2>
            {hear.body.map((paragraph) => <p key={paragraph} className="lead mt-5">{paragraph}</p>)}
          </div>
          <div className="hear-demo">
            <figure>
              <figcaption>{hear.from}</figcaption>
              <blockquote>{hear.message}</blockquote>
            </figure>
            <h3>{hear.partsTitle}</h3>
            <dl>
              {hear.parts.map((part) => (
                <div key={part.kind}><dt>{part.kind}</dt><dd>{part.text}</dd></div>
              ))}
            </dl>
          </div>
        </section>

        <section data-reveal className="mt-24 grid gap-x-12 gap-y-4 border-t border-line pt-10 md:grid-cols-[260px_minmax(0,1fr)] lg:mt-36" aria-labelledby="privacy">
          <h2 id="privacy" className="pt-1 text-xl font-bold text-carbon">{privacy.title}</h2>
          <div className="space-y-4">{privacy.body.map((paragraph) => <p key={paragraph} className="statement">{paragraph}</p>)}</div>
        </section>
      </main>
      <Footer locale={locale} />
    </>
  );
}
