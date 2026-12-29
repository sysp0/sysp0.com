import { Symbol } from "./Symbol";
import { Wordmark } from "./Wordmark";

// The blog's header and footer render this component too, so its styles live in src/styles/chrome.css.
export function Logo({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <span dir="ltr" role="img" className="sysp0-logo" aria-label="SYSP0">
      <Symbol tone={tone} />
      <Wordmark tone={tone} className="sysp0-wordmark" />
    </span>
  );
}
