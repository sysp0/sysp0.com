import type { Metadata } from "next";
import { NotFoundPage } from "@/components/pages/NotFoundPage";

export const metadata: Metadata = { title: "404 · SYSP0", robots: { index: false } };

/** Becomes out/fa/404.html, which the host serves for every missing address under /fa. */
export default function Page() {
  return <NotFoundPage locale="fa" />;
}
