import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { PageHead } from "@/components/layout/PageHead";
import { Prose } from "@/components/content/Prose";
import { BlockGlyph } from "@/components/brand/BlockGlyph";
import { EntryDate, StatusBadge } from "@/components/ui/Entries";
import { getLab } from "@/lib/content";

export const dynamicParams = false;

export function generateStaticParams() {
  return getLab().map((e) => ({ slug: e.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const entry = getLab().find((e) => e.slug === slug);
  return entry ? { title: `/lab/${slug} · SYSP0`, description: entry.summary } : {};
}

export default async function LabEntryPage({ params }: Props) {
  const { slug } = await params;
  const entry = getLab().find((e) => e.slug === slug);
  if (!entry) notFound();

  return (
    <>
      <Header active="/lab" />
      <main className="sysp0-frame flex-1 pt-6 pb-24 sm:pt-9 lg:pb-32">
        <PageHead
          path={`/lab/${entry.slug}`}
          title={<span className="font-mono tracking-tight wrap-anywhere">{entry.title}</span>}
          aside={<span className="lab-card-art rounded-[28px]"><BlockGlyph name={entry.slug} /></span>}
        >
          <p className="lead">{entry.summary}</p>
          <div className="flex flex-wrap items-center gap-3">
            <StatusBadge status={entry.status} />
            <EntryDate date={entry.date} locale="en" />
            {entry.tags.map((t) => <span key={t} className="chip">{t}</span>)}
          </div>
        </PageHead>
        <div className="mt-12 border-t border-line pt-6 lg:mt-16">
          <Prose source={entry.body} />
        </div>
        <div className="mt-12 flex flex-wrap gap-x-8 gap-y-2 font-mono">
          {entry.repo && <a href={entry.repo} target="_blank" rel="noreferrer" className="cd-link cd-link-secondary">repo</a>}
          {entry.demo && <a href={entry.demo} target="_blank" rel="noreferrer" className="cd-link cd-link-secondary">demo</a>}
          <Link href="/lab" className="cd-link cd-link-secondary">cd /lab</Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
