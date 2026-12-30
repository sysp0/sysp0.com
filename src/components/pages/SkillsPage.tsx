import Link from "next/link";
import { NoteBoard } from "@/components/brand/NoteBoard";
import { SkillGlyph } from "@/components/brand/SkillGlyph";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PathBar } from "@/components/layout/PathBar";
import { Chat } from "@/components/ui/Chat";
import { CommandBlock } from "@/components/ui/CommandBlock";
import { localePath, type Locale } from "@/lib/i18n";
import { getSkills, quote, REPO } from "@/lib/site";

/** The bars of a voice message, tall where somebody speaks up. */
const VOICE = [6, 10, 16, 22, 14, 8, 12, 20, 26, 18, 10, 7, 13, 24, 28, 20, 12, 8, 6, 11, 18, 25, 16, 9, 7, 14, 21, 12, 8, 5];

export function SkillsPage({ locale }: { locale: Locale }) {
  const { title, lead, actions, chat, story, list, hear, start, facts } = getSkills(locale);
  const [before, marked, after] = title.split("|");
  return (
    <>
      <Header locale={locale} path="/skills" active="/skills" />
      <main className="sysp0-frame flex-1 pt-6 pb-24 sm:pt-9 lg:pb-32">
        <header className="skills-hero">
          <PathBar path={localePath(locale, "/skills")} />
          <div className="skills-hero-text">
            <h1 className="display display-page">{before}<bdi className="p0">{marked}</bdi>{after}</h1>
            <p className="lead">{lead}</p>
            <p className="flex flex-wrap items-center gap-x-8 gap-y-3">
              <a href="#start" className="cd-link cd-link-primary">{actions.start}</a>
              <a href={REPO} className="cd-link cd-link-secondary">{actions.code}</a>
            </p>
          </div>
          <figure>
            <Chat turns={chat.days} you={chat.you} brain={chat.brain} label={chat.label} className="chat-live" />
            <figcaption>{chat.note} <a href={`${REPO}-example${locale === "fa" ? "/blob/main/README.fa.md" : ""}`} className="link">{chat.look}</a></figcaption>
          </figure>
        </header>

        <section data-reveal className="panel panel-lilac skills-story" aria-labelledby="story">
          <NoteBoard className="note-board" />
          <div>
            <h2 id="story" className="display display-section">{story.title}</h2>
            {story.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        </section>

        <section className="skills-section" aria-labelledby="skills">
          <h2 id="skills" className="display display-section">{list.title}</h2>
          <p className="lead">{list.intro}</p>
          <div className="skills-grid">
            {list.groups.map((group) => (
              <section key={group.name} id={group.name} data-reveal className={`panel skill-group skill-group-${group.name}`} aria-labelledby={`${group.name}-title`}>
                <h3 id={`${group.name}-title`}>{group.title}</h3>
                <ul>
                  {group.skills.map((skill) => (
                    <li key={skill.name}>
                      <Link href={localePath(locale, `/skills/${skill.name}`)} className="skill-row">
                        <SkillGlyph name={skill.name} group={group.name} />
                        <span>
                          <b>{skill.title}</b>
                          <span>{quote(locale, skill.say)}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </section>

        <section data-reveal className="panel panel-dark hear" aria-labelledby="hear">
          <div>
            <h2 id="hear" className="display display-section">{hear.title}</h2>
            <p className="hear-body">{hear.body}</p>
          </div>
          <figure className="hear-voice">
            <figcaption>
              <span aria-hidden="true" className="hear-play"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" /></svg></span>
              <svg aria-hidden="true" className="hear-wave" viewBox={`0 0 ${VOICE.length * 7} 32`} preserveAspectRatio="none">
                {VOICE.map((height, i) => <rect key={i} x={i * 7 + 1.5} y={16 - height / 2} width="4" height={height} rx="2" />)}
              </svg>
              <span>{hear.from}</span>
            </figcaption>
            <blockquote>{hear.parts.map((part, i) => <span key={part.said}><mark className={`hear-${i}`}>{part.said}</mark> </span>)}</blockquote>
          </figure>
          <dl>
            {hear.parts.map((part, i) => (
              <div key={part.kind} className={`hear-${i}`}><dt>{part.kind}</dt><dd>{part.text}</dd></div>
            ))}
          </dl>
        </section>

        <section id="start" className="skills-section" aria-labelledby="start-title">
          <h2 id="start-title" className="display display-section">{start.title}</h2>
          <p className="lead">{start.intro}</p>
          <div className="skills-ways">
            {start.ways.map((way) => (
              <section key={way.title} data-reveal className="panel way">
                <h3>{way.title}</h3>
                <p>{way.text}</p>
                <p className="way-foot">{way.foot}</p>
                <CommandBlock commands={way.commands} copy={start.copy} copied={start.copied} />
              </section>
            ))}
          </div>
        </section>

        <div className="skills-facts">
          {facts.map((fact, i) => (
            <section key={fact.title} data-reveal className={`panel ${i ? "panel-lilac" : "panel-peach"}`}>
              <h2>{fact.title}</h2>
              <p>{fact.body}</p>
            </section>
          ))}
        </div>
      </main>
      <Footer locale={locale} />
    </>
  );
}
