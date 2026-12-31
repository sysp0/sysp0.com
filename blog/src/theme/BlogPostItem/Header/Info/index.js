import React from 'react';
import {useBlogPost} from '@docusaurus/plugin-content-blog/client';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import sites from '../../../../sites';

/** The date and the reading time, in the words and the digits of the list of posts. */
export default function BlogPostItemHeaderInfo() {
  const {metadata: {date, readingTime}} = useBlogPost();
  const {i18n: {currentLocale: locale}} = useDocusaurusContext();
  const language = locale === 'fa' ? 'fa-IR' : 'en';
  return <div className="sysp0-entry-meta">
    <time dateTime={date}>{new Intl.DateTimeFormat(language, {dateStyle: 'medium', timeZone: 'UTC'}).format(new Date(date))}</time>
    <span>{new Intl.NumberFormat(language).format(Math.max(1, Math.ceil(readingTime ?? 1)))} {sites[locale].log.minuteRead}</span>
  </div>;
}
