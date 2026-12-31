import Link from "next/link";
import { BlockGlyph } from "@/components/brand/BlockGlyph";
import { Prose } from "@/components/content/Prose";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { PageHead } from "@/components/layout/PageHead";
import { EntryDate, StatusBadge } from "@/components/ui/Entries";
import type { LabEntry } from "@/lib/content";
import { localePath, type Locale } from "@/lib/i18n";
import { getSite } from "@/lib/site";

export function LabEntryPage({ locale, entry }: { locale: Locale; entry: LabEntry }) {
  const { lab, home } = getSite(locale);
  const fa = locale === "fa";
  return (
    <>
      <Header locale={locale} path={`/lab/${entry.slug}`} active="/lab" />
      <main className="sysp0-frame flex-1 pt-6 pb-24 sm:pt-9 lg:pb-32">
        <PageHead
          path={localePath(locale, `/lab/${entry.slug}`)}
          title={<bdi lang="en" dir="ltr" className="lab-title">{entry.title}</bdi>}
          aside={<span className="lab-card-art rounded-[28px]"><BlockGlyph name={entry.slug} /></span>}
        >
          <p className="lead">{fa ? entry.summaryFa : entry.summary}</p>
          <div className="flex flex-wrap items-center gap-3">
            <StatusBadge status={entry.status} locale={locale} />
            <EntryDate date={entry.date} locale={locale} />
            {entry.tags.map((tag) => <span key={tag} className="chip">{tag}</span>)}
          </div>
        </PageHead>
        <div className="mt-12 border-t border-line pt-6 lg:mt-16">
          <Prose source={fa ? entry.bodyFa : entry.body} />
        </div>
        <div className="mt-12 flex flex-wrap gap-x-8 gap-y-2">
          {entry.repo && <a href={entry.repo} target="_blank" rel="noreferrer" className="cd-link cd-link-secondary">{lab.code}</a>}
          {entry.demo && <a href={entry.demo} target="_blank" rel="noreferrer" className="cd-link cd-link-secondary">{lab.demo}</a>}
          <Link href={localePath(locale, "/lab")} className="cd-link cd-link-secondary">{home.lab.linkLabel}</Link>
        </div>
      </main>
      <Footer locale={locale} />
    </>
  );
}
