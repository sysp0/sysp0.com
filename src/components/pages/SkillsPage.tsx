import { NoteBoard } from "@/components/brand/NoteBoard";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PageHead } from "@/components/layout/PageHead";
import { CommandBlock } from "@/components/ui/CommandBlock";
import { localePath, type Locale } from "@/lib/i18n";
import { getSkills } from "@/lib/site";

const REPO = "https://github.com/sysp0/ganjnameh";

export function SkillsPage({ locale }: { locale: Locale }) {
  const { title, lead, install, links, talk, demo, inside, privacy, start } = getSkills(locale);
  const [before, today, after] = title.split("|");
  return (
    <>
      <Header locale={locale} path="/skills" active="/skills" />
      <main className="sysp0-frame flex-1 pt-6 pb-24 sm:pt-9 lg:pb-32">
        <PageHead path={localePath(locale, "/skills")} title={<>{before}<bdi className="p0">{today}</bdi>{after}</>} aside={<NoteBoard className="note-board" />}>
          {lead.map((paragraph) => <p key={paragraph} className="lead">{paragraph}</p>)}
          <CommandBlock {...install} />
          <p className="flex flex-wrap gap-x-8 gap-y-1">
            {links.map((link) => <a key={link.href} href={link.href} className="cd-link cd-link-secondary">{link.label}</a>)}
          </p>
        </PageHead>

        <section className="mt-24 lg:mt-36" aria-labelledby="talk">
          <h2 id="talk" className="display display-section">{talk.title}</h2>
          <dl className="mt-8 lg:mt-12">
            {talk.rows.map((row) => (
              <div key={row.say} data-reveal className="talk-row">
                <dt>{row.say}</dt>
                <dd>{row.happens}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section data-reveal className="demo" aria-labelledby="demo">
          <div className="max-w-[34ch] lg:max-w-none">
            <h2 id="demo" className="display display-section">{demo.title}</h2>
            <p className="lead mt-5">{demo.body}</p>
          </div>
          <div className="demo-story">
            <article className="demo-note">
              <time dateTime={demo.note.date}>{demo.note.when}</time>
              <p>{demo.note.text}</p>
              <p className="demo-mark">{demo.note.mark}</p>
            </article>
            <article className="demo-board">
              <h3>{demo.board.title}</h3>
              <p>{demo.board.text}</p>
              <p className="demo-source">{demo.board.source}</p>
            </article>
          </div>
        </section>

        <section className="mt-24 lg:mt-36" aria-labelledby="inside">
          <h2 id="inside" className="display display-section">{inside.title}</h2>
          <div className="mt-8 lg:mt-12">
            {inside.groups.map((group) => (
              <div key={group.name} data-reveal className="grid gap-x-12 gap-y-4 border-t border-line py-8 md:grid-cols-[220px_minmax(0,1fr)] lg:py-10">
                <h3 className="pt-0.5 text-lg font-bold text-orange-ink">{group.title}</h3>
                <ul className="grid gap-x-12 gap-y-6 lg:grid-cols-2">
                  {group.skills.map((skill) => (
                    <li key={skill.name}>
                      <a href={`${REPO}/blob/main/skills/${group.name}/${skill.name}/SKILL.md`} dir="ltr" className="link font-mono font-bold text-carbon">{skill.name}</a>
                      <p className="mt-1.5 text-base leading-7 text-muted">{skill.about}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section data-reveal className="mt-16 grid gap-x-12 gap-y-4 border-t border-line pt-10 md:grid-cols-[220px_minmax(0,1fr)]" aria-labelledby="privacy">
          <h2 id="privacy" className="pt-1 text-lg font-bold text-orange-ink">{privacy.title}</h2>
          <div className="space-y-4">{privacy.body.map((paragraph) => <p key={paragraph} className="statement">{paragraph}</p>)}</div>
        </section>

        <section data-reveal className="mt-24 lg:mt-36" aria-labelledby="start">
          <h2 id="start" className="display display-section">{start.title}</h2>
          <ol className="start-steps">
            {start.steps.map((step, i) => (
              <li key={step}><p>{step}</p>{i === 0 && <CommandBlock {...install} />}</li>
            ))}
          </ol>
        </section>
      </main>
      <Footer locale={locale} />
    </>
  );
}
