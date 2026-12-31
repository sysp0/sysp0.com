import { Fragment } from "react";
import Link from "next/link";
import { getSite, getSysMe } from "@/lib/site";
import { localePath, type Locale } from "@/lib/i18n";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHead } from "@/components/layout/PageHead";
import { FollowChapters } from "@/components/motion/FollowChapters";
import { Chapter } from "@/components/sys/Chapter";
import { JourneyMap } from "@/components/sys/JourneyMap";

export function SysMePage({ locale }: { locale: Locale }) {
  const { title, intro, companies, layers, ghost } = getSysMe(locale);
  const { ui } = getSite(locale);
  return (
    <>
      <Header locale={locale} path="/sys/me" active="/sys/me" />
      <main className="sysp0-frame flex-1 pt-6 pb-24 sm:pt-9 lg:pb-32">
        <div className="journey" style={{ "--at": 0 } as React.CSSProperties}>
          <PageHead path={localePath(locale, "/sys/me")} title={title}>
            <p className="lead">{intro}</p>
          </PageHead>
          <JourneyMap layers={layers} label={title} />
          <ol className="chapters">
            {layers.map((layer, i) => <Chapter key={layer.id} layer={layer} index={i} companies={companies} ui={ui} />)}
          </ol>
          <div className="journey-end">
            <svg aria-hidden="true"><rect width="100%" height="100%" rx="28" /></svg>
            <p>
              {ghost.text.split("/lab").map((part, i) => (
                <Fragment key={part}>
                  {i > 0 && <Link href={localePath(locale, "/lab")} className="link"><code dir="ltr">/lab</code></Link>}
                  {part}
                </Fragment>
              ))}
            </p>
          </div>
        </div>
        <FollowChapters />
      </main>
      <Footer locale={locale} />
    </>
  );
}
