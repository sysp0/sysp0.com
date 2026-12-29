import { SiteLink } from "@/components/ui/SiteLink";
import { Logo } from "@/components/brand/Logo";
import { localePath, type Locale } from "@/lib/i18n";
import { getSite } from "@/lib/site";

// Styles: src/styles/chrome.css, shared with blog/src/theme/Footer.
export function Footer({ locale = "en" }: { locale?: Locale }) {
  const { footer, nav, ui } = getSite(locale);
  return (
    <footer className="sysp0-footer" dir="ltr">
      <div className="sysp0-frame">
        <p className="sysp0-footer-line">There is always another <span>P0</span>.</p>
        <div className="sysp0-footer-row">
          <Logo tone="dark" />
          <nav aria-label={ui.footerLabel}>
            {nav.map(({ path }) => <SiteLink key={path} href={localePath(locale, path)}>{path}</SiteLink>)}
          </nav>
          <nav aria-label={ui.contactLabel}>
            {footer.contacts.map(({ label, href }) => <a key={href} href={href} rel="me noreferrer">{label}</a>)}
          </nav>
          <p>{footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
