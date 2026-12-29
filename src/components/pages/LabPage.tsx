import { getSite } from "@/lib/site";
import { localePath, type Locale } from "@/lib/i18n";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHead } from "@/components/layout/PageHead";
import { LabCard } from "@/components/ui/Entries";
import { Shell } from "@/components/ui/Shell";
import { getLab } from "@/lib/content";

export function LabPage({ locale }: { locale: Locale }) {
  const site = getSite(locale);
  const entries = getLab();
  return (
    <>
      <Header locale={locale} path="/lab" active="/lab" />
      <main className="sysp0-frame flex-1 pt-6 pb-24 sm:pt-9 lg:pb-32">
        <PageHead path={localePath(locale, "/lab")} title={site.lab.subtitle}>
          <p className="lead">{site.lab.intro}</p>
        </PageHead>
        {entries.length ? (
          <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:mt-16 lg:grid-cols-3">
            {entries.map((entry) => <LabCard key={entry.slug} entry={entry} locale={locale} />)}
          </ul>
        ) : (
          <div data-reveal className="mt-12 max-w-2xl">
            <Shell command="ls /lab">
              total 0 · {site.home.lab.empty}
              <span className="caret text-orange">_</span>
            </Shell>
          </div>
        )}
      </main>
      <Footer locale={locale} />
    </>
  );
}
