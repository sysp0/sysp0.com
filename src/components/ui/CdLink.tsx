import Link from "next/link";

// The site's two actions: an orange block, like P0 in the headline, and a plain underlined link. No icon and no shadow: the words do the work.
export function CdLink({
  href,
  children,
  variant = "primary",
  command,
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  /** Shown on hover on English pages, e.g. cd /sys/me. */
  command?: string;
}) {
  return (
    <Link href={href} title={command} className={`cd-link cd-link-${variant}`}>
      {children}
    </Link>
  );
}
