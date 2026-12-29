"use client";

import Link from "next/link";

// Next.js reuses the current route without resetting its scroll position.
export function NavLink({
  href,
  children,
  "aria-current": current,
}: {
  href: string;
  children: React.ReactNode;
  "aria-current"?: "page";
}) {
  if (/^\/(?:fa\/)?log(?:\/|$)/.test(href)) {
    return <a href={href} aria-current={current}>{children}</a>;
  }
  return (
    <Link
      href={href}
      aria-current={current}
      onNavigate={() => {
        if (window.location.pathname === href) {
          window.scrollTo({ top: 0, behavior: "instant" });
        }
      }}
    >
      {children}
    </Link>
  );
}
