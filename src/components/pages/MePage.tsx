import Image from "next/image";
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
            <div className="portrait">
              <Image src={me.photo.src} alt={me.photo.alt} width={me.photo.width} height={me.photo.height} preload sizes="(min-width: 1024px) 420px, 90vw" />
            </div>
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

        <dl className="mt-16 lg:mt-28">
          {me.sections.map((section) => (
            <div key={section.label} data-reveal className="grid gap-x-12 gap-y-3 border-t border-line py-8 md:grid-cols-[220px_minmax(0,1fr)] lg:py-11">
              <dt className="pt-1 font-bold text-orange-ink">{section.label}</dt>
              <dd className="statement">{section.text}</dd>
            </div>
          ))}
        </dl>
        <div className="border-t border-line pt-10">
          <CdLink href={localePath(locale, "/sys/me")}>{home.layersStrip.cta.label}</CdLink>
        </div>
      </main>
      <Footer locale={locale} />
    </>
  );
}
