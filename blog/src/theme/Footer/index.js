import React from 'react';
import sites from '../../sites';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {Logo} from '../../../../src/components/brand/Logo';

// The same markup as src/components/layout/Footer.tsx; both use src/styles/chrome.css.
export default function Footer() {
  const {i18n: {currentLocale: locale}} = useDocusaurusContext();
  const {footer, nav, ui} = sites[locale];
  return <footer className="sysp0-footer" dir="ltr"><div className="sysp0-frame">
    <p className="sysp0-footer-line">There is always another <span>P0</span>.</p>
    <div className="sysp0-footer-row">
      <Logo tone="dark" />
      <nav aria-label={ui.footerLabel}>{nav.map(({path}) => <a key={path} href={`${locale === 'fa' ? '/fa' : ''}${path}`}>{path}</a>)}</nav>
      <nav aria-label={ui.contactLabel}>{footer.contacts.map(({label, href}) => <a key={href} href={href} rel="me noreferrer">{label}</a>)}</nav>
      <p>{footer.copyright}</p>
    </div>
  </div></footer>;
}
