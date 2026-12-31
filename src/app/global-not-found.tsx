import type { Metadata } from "next";
import "./globals.css";
import { RootDocument } from "@/components/layout/RootDocument";
import { NotFoundPage } from "@/components/pages/NotFoundPage";
import { inter, spaceGrotesk } from "@/lib/fonts/latin";
import { jetbrainsMono } from "@/lib/fonts/mono";

export const metadata: Metadata = { title: "404 · SYSP0" };

/** out/404.html. Under /fa the host serves out/fa/404.html, the nearest one: src/app/(fa)/fa/404. */
export default function GlobalNotFound() {
  return (
    <RootDocument locale="en" fontClass={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}>
      <NotFoundPage locale="en" />
    </RootDocument>
  );
}
