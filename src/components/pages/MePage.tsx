import { MeScene } from "@/components/brand/MeScene";
import { Portrait } from "@/components/brand/Portrait";
import { getSite } from "@/lib/site";
import { localePath, type Locale } from "@/lib/i18n";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHead } from "@/components/layout/PageHead";
import { CdLink } from "@/components/ui/CdLink";

export function MePage({ locale }: { locale: Locale }) {
  const { me, home } = getSite(locale);
  const links = Object.entries(me.links)
    .filter(([, href]) => href && href !== "TODO")
    .map(([key, href]) => ({
      key,
      href: key === "email" ? `mailto:${href}` : href,
      text: href.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, ""),
    }));

  return (
    <>
      <Header locale={locale} path="/me" active="/me" />
      <main className="sysp0-frame flex-1 pt-6 pb-24 sm:pt-9 lg:pb-32">
        <PageHead
          path={localePath(locale, "/me")}
          title={me.title}
          aside={
            <Portrait photo={me.photo} preload sizes="(min-width: 1024px) 420px, 90vw" />
          }
        >
          <p className="lead">{me.body}</p>
          <ul className="mt-2 flex flex-col border-t border-line">
            {links.map((link) => (
              <li key={link.key} className="border-b border-line">
                <a href={link.href} target={link.key === "email" ? undefined : "_blank"} rel="me noreferrer" dir="ltr" className="contact-row">
                  <span>{link.key}</span>
                  <span>{link.text}</span>
                </a>
              </li>
            ))}
          </ul>
        </PageHead>

        <div className="me-story">
          {me.sections.map((section, i) => (
            <section key={section.label} data-reveal className="panel">
              <div>
                <h2>{section.label}</h2>
                <p>{section.text}</p>
              </div>
              <MeScene index={i} locale={locale} />
            </section>
          ))}
        </div>
        <div className="mt-10 lg:mt-14">
          <CdLink href={localePath(locale, "/sys/me")}>{home.layersStrip.cta.label}</CdLink>
        </div>
      </main>
      <Footer locale={locale} />
    </>
  );
}
