import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { localePath, type LabPath, type Locale, type PairedPath, type SkillPath } from "@/lib/i18n";
import { getSite } from "@/lib/site";
import { NavLink } from "./NavLink";

type Props = {
  locale?: Locale;
  /** The page's English path, when it also exists in Persian. The language switch goes to its counterpart. */
  path?: PairedPath | SkillPath | LabPath | `/log/${string}`;
  active?: Exclude<PairedPath, "/">;
};

// Styles: src/styles/chrome.css, shared with blog/src/theme/Navbar.
export function Header({ locale = "en", path, active }: Props) {
  const { ui, nav } = getSite(locale);
  const chooseLanguage = locale === "fa" ? "انتخاب زبان" : "Choose language";
  return (
    <header className="sysp0-header">
      <div className="sysp0-frame sysp0-header-inner">
        <Link href={localePath(locale, "/")} aria-label={ui.homeLabel} className="sysp0-brand">
          <Logo />
        </Link>
        <nav dir={locale === "fa" ? "rtl" : "ltr"} aria-label={ui.navigationLabel} className="sysp0-nav">
          {nav.map((item) => (
            <NavLink key={item.path} href={localePath(locale, item.path)} aria-current={item.path === active ? "page" : undefined}>
              <span className="sysp0-nav-title">{item.title}</span>
              <span dir="ltr" className="sysp0-nav-path">{item.label}</span>
            </NavLink>
          ))}
        </nav>
        <details className="sysp0-language">
          <summary dir="ltr" aria-label={chooseLanguage} title={chooseLanguage}>
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              <circle cx="12" cy="12" r="9" /><ellipse cx="12" cy="12" rx="4" ry="9" /><path d="M3 12h18" />
            </svg>
            <span lang="en">{locale === "fa" ? "Fa" : "En"}</span>
          </summary>
          <div className="language-options" dir="rtl">
            {(["en", "fa"] as const).map((language) => (
              <a key={language} href={localePath(language, path ?? "/")} hrefLang={language} lang={language} aria-current={language === locale ? "true" : undefined}>
                <span>{language === "fa" ? "فارسی | Farsi" : "انگلیسی | English"}</span>
                <span aria-hidden="true">{language === locale ? "✓" : ""}</span>
              </a>
            ))}
          </div>
        </details>
      </div>
    </header>
  );
}
