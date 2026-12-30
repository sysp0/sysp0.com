import Image from "next/image";
import { LayerStack } from "@/components/brand/LayerStack";
import { NoteBoard } from "@/components/brand/NoteBoard";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PathBar } from "@/components/layout/PathBar";
import { CdLink } from "@/components/ui/CdLink";
import { LabRow, LogRow, monthName } from "@/components/ui/Entries";
import { Shell } from "@/components/ui/Shell";
import { SiteLink } from "@/components/ui/SiteLink";
import { getLab, getLog } from "@/lib/content";
import { getNow, getSite, getSysMe } from "@/lib/site";
import { localePath, type Locale } from "@/lib/i18n";

export function HomePage({ locale }: { locale: Locale }) {
  const site = getSite(locale);
  const { layers } = getSysMe(locale);
  const to = (path: string) => localePath(locale, path);
  const { hero, map, layersStrip } = site.home;
  const lab = getLab().slice(0, site.home.lab.show);
  const log = getLog(locale).slice(0, site.home.log.show);
  const now = getNow(locale);
  const [line1, line2] = hero.title.split("\n");
  const [beforeP0, afterP0] = line1.split("P0");
  const nav = Object.fromEntries(site.nav.map((item) => [item.path, item]));

  // The whole card opens its page; links inside it stay clickable above that.
  const cardHead = (path: string) => (
    <div className="map-head">
      <SiteLink href={to(path)} className="map-link">
        <code dir="ltr">{path}</code>
      </SiteLink>
      <h3>{nav[path].title}</h3>
      <p>{nav[path].description}</p>
    </div>
  );

  return (
    <>
      <Header locale={locale} path="/" />
      <main className="flex flex-1 flex-col">
        <section className="sysp0-frame pt-6 pb-20 sm:pt-9 lg:pb-28">
          <div className="flex items-center justify-between gap-3 border-b border-line pb-4 sm:pb-5" dir="ltr">
            <PathBar path={to("/")} />
            <p dir="auto" className="text-xs font-medium text-muted sm:text-sm">{hero.eyebrow}</p>
          </div>
          <div className="home-hero">
            <div className="flex min-w-0 flex-col items-start">
              <h1 className="display display-hero">
                <span className="block">{beforeP0}<bdi className="p0">P0</bdi>{afterP0}</span>
                <span className="block">{line2}</span>
              </h1>
              <div className="lead mt-7 space-y-3 sm:mt-9">
                {hero.intro.split("\n\n").map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
              <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
                {hero.ctas.map((cta) => <CdLink key={cta.href} href={to(cta.href)} variant={cta.variant} command={locale === "en" ? `cd ${cta.href}` : undefined}>{cta.label}</CdLink>)}
              </div>
              {now && (
                <p className="mt-10 max-w-[60ch] text-[15px] leading-7 text-muted">
                  <strong className="font-bold text-ink">{site.ui.now}</strong> {now.text} <span className="whitespace-nowrap">({site.ui.updated} {monthName(now.updated, locale)})</span>
                </p>
              )}
            </div>
            <LayerStack locale={locale} />
          </div>
        </section>

        <section className="sysp0-frame pb-24 lg:pb-32" aria-labelledby="map">
          <div data-reveal className="mb-9 lg:mb-12">
            <h2 id="map" className="display display-section">{map.title}</h2>
          </div>
          <ul className="map-grid">
            <li data-reveal className="map-card map-me">
              {cardHead("/me")}
              <Image src={site.me.photo.src} alt={site.me.photo.alt} width={site.me.photo.width} height={site.me.photo.height} sizes="(min-width: 1024px) 380px, 90vw" />
            </li>
            <li data-reveal className="map-card map-sys" style={{ "--delay": 1 } as React.CSSProperties}>
              {cardHead("/sys/me")}
              <ol aria-label={layersStrip.eyebrow}>
                {layers.map((layer) => (
                  <li key={layer.id}>
                    <SiteLink href={`${to("/sys/me")}#${layer.id}`}>
                      <bdi className="map-tag">{layer.tag}</bdi>
                      <span className="map-layer"><strong>{layer.name}</strong><bdi>{layer.period}</bdi></span>
                      <span className="map-change">{layer.whatChanged}</span>
                    </SiteLink>
                  </li>
                ))}
              </ol>
            </li>
            <li data-reveal className="map-card map-lab">
              {cardHead("/lab")}
              {lab.length ? <ul>{lab.map((entry) => <LabRow key={entry.slug} entry={entry} locale={locale} />)}</ul> : <Shell command="ls /lab">total 0 · {site.home.lab.empty}</Shell>}
            </li>
            <li data-reveal className="map-card map-log" style={{ "--delay": 1 } as React.CSSProperties}>
              {cardHead("/log")}
              {log.length ? <ul>{log.map((entry, i) => <LogRow key={entry.slug} entry={entry} locale={locale} cover={i === 0} />)}</ul> : <Shell command="ls /log">total 0 · {site.home.log.empty}</Shell>}
            </li>
            <li data-reveal className="map-card map-skills">
              {cardHead("/skills")}
              <NoteBoard />
            </li>
          </ul>
        </section>
      </main>
      <Footer locale={locale} />
    </>
  );
}
