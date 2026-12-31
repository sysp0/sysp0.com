import { StackDrawing } from "@/components/brand/LayerStack";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MissingPath } from "@/components/layout/MissingPath";
import { SiteLink } from "@/components/ui/SiteLink";
import { localePath, type Locale } from "@/lib/i18n";
import { getSite } from "@/lib/site";

export function NotFoundPage({ locale }: { locale: Locale }) {
  const { nav, notFound } = getSite(locale);
  return (
    <>
      <Header locale={locale} />
      <main className="sysp0-frame flex-1 pt-6 pb-24 sm:pt-9 lg:pb-32">
        <div className="page-head page-head-split">
          <p dir="ltr" className="sysp0-path">sysp0.com<span><MissingPath /></span></p>
          <div className="page-head-text">
            <h1 className="display display-page">{notFound.title}</h1>
            <p className="lead">{notFound.body}</p>
            <ul className="border-t border-line">
              {nav.map((item) => (
                <li key={item.path} className="border-b border-line">
                  <SiteLink href={localePath(locale, item.path)} className={`contact-row ${locale === "fa" ? "flex-row-reverse justify-between" : ""}`}><span dir="ltr">{item.path}</span><span className="font-sans">{item.title}</span></SiteLink>
                </li>
              ))}
            </ul>
          </div>
          <StackDrawing missing={2} />
        </div>
      </main>
      <Footer locale={locale} />
    </>
  );
}
