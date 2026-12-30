import { BlockGlyph } from "@/components/brand/BlockGlyph";
import { SiteLink as Link } from "@/components/ui/SiteLink";
import type { LabEntry, LogEntry } from "@/lib/content";
import { localePath, type Locale } from "@/lib/i18n";

// Lab entries are English with a Persian summary; log entries use the selected language.
export function EnTag() {
  return <span className="rounded-md bg-line px-1.5 py-0.5 font-mono text-[11px] text-muted">EN</span>;
}

export function Sample() {
  return <span className="rounded-md bg-line px-2 py-0.5 font-mono text-[11px] text-muted uppercase">sample</span>;
}

export function StatusBadge({ status }: { status: string }) {
  return (
    <span className="rounded-full bg-badge px-3 py-0.5 font-mono text-[13px] whitespace-nowrap text-orange-ink">
      {status}
    </span>
  );
}

function LabBadges({ entry, locale }: { entry: LabEntry; locale: Locale }) {
  return (
    <span className="flex items-center gap-2">
      {locale === "fa" && <EnTag />}
      {entry.placeholder && <Sample />}
      <StatusBadge status={entry.status} />
    </span>
  );
}

/** One line in the home page's /lab card. */
export function LabRow({ entry, locale = "en" }: { entry: LabEntry; locale?: Locale }) {
  return (
    <li>
      <Link href={`/lab/${entry.slug}`} className="entry-row group">
        <BlockGlyph name={entry.slug} className="entry-glyph" />
        <span className="min-w-0 flex-1">
          <span className="block font-mono font-bold wrap-anywhere text-carbon group-hover:text-orange-ink">{entry.title}</span>
          <span className="block text-[15px] leading-6 text-muted">{locale === "fa" ? entry.summaryFa : entry.summary}</span>
        </span>
        <span className="hidden sm:block"><LabBadges entry={entry} locale={locale} /></span>
      </Link>
    </li>
  );
}

/** One experiment on the /lab page. */
export function LabCard({ entry, locale = "en" }: { entry: LabEntry; locale?: Locale }) {
  return (
    <li data-reveal>
      <Link href={`/lab/${entry.slug}`} className="lab-card group">
        <span className="lab-card-art"><BlockGlyph name={entry.slug} /></span>
        <span className="flex flex-1 flex-col gap-3 p-6 sm:p-7">
          <span className="flex items-start justify-between gap-3">
            <span className="min-w-0 font-mono text-lg font-bold wrap-anywhere text-carbon group-hover:text-orange-ink">{entry.title}</span>
            <LabBadges entry={entry} locale={locale} />
          </span>
          <span className="text-base leading-7 text-muted">{locale === "fa" ? entry.summaryFa : entry.summary}</span>
          <span className="mt-auto flex flex-wrap gap-2 pt-3">
            {entry.tags.map((tag) => <span key={tag} className="chip">{tag}</span>)}
          </span>
        </span>
      </Link>
    </li>
  );
}

export function EntryDate({ date, locale }: { date: string; locale: Locale }) {
  return (
    <time dateTime={date} className="text-sm text-muted">
      {new Intl.DateTimeFormat(locale === "fa" ? "fa-IR" : "en", { dateStyle: "medium", timeZone: "UTC" }).format(new Date(`${date}T00:00:00Z`))}
    </time>
  );
}

/** "2026-10" as a month with a name: October 2026, or its Persian month. Together, the Persian ones come out as «۱۴۰۵ مهر». */
export function monthName(month: string, locale: Locale) {
  const part = (options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(locale === "fa" ? "fa-IR" : "en", { ...options, timeZone: "UTC" }).format(new Date(`${month}-15T00:00:00Z`));
  return `${part({ month: "long" })} ${part({ year: "numeric" })}`;
}

/** A post in the home page's /log card. The newest one shows its cover. */
export function LogRow({ entry, locale = "en", cover = false }: { entry: LogEntry; locale?: Locale; cover?: boolean }) {
  return (
    <li>
      <Link href={localePath(locale, `/log/${entry.slug}`)} className={`group ${cover ? "log-cover" : "entry-row"}`}>
        {cover && entry.image && (
          // eslint-disable-next-line @next/next/no-img-element -- static export, and the cover is already a small WebP
          <img src={entry.image.replace("https://sysp0.com", "")} alt="" width={1200} height={800} loading="lazy" />
        )}
        <span className="flex min-w-0 flex-col gap-1.5">
          <EntryDate date={entry.date} locale={locale} />
          <span className="font-display text-xl leading-snug font-bold text-balance text-carbon group-hover:text-orange-ink">{entry.title}</span>
          {entry.placeholder && <Sample />}
        </span>
      </Link>
    </li>
  );
}
