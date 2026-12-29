import type { Metadata } from "next";
import "./globals.css";
import { StackDrawing } from "@/components/brand/LayerStack";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { MissingPath } from "@/components/layout/MissingPath";
import { RootDocument } from "@/components/layout/RootDocument";
import { SiteLink } from "@/components/ui/SiteLink";
import { inter, spaceGrotesk } from "@/lib/fonts/latin";
import { jetbrainsMono } from "@/lib/fonts/mono";
import { getSite } from "@/lib/site";

export const metadata: Metadata = { title: "404 · SYSP0" };

export default function GlobalNotFound() {
  const { nav, notFound } = getSite("en");
  return (
    <RootDocument
      locale="en"
      fontClass={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <Header />
      <main className="sysp0-frame flex-1 pt-6 pb-24 sm:pt-9 lg:pb-32">
        <div className="page-head page-head-split">
          <p dir="ltr" className="sysp0-path">sysp0.com<span><MissingPath /></span></p>
          <div className="page-head-text">
            <h1 className="display display-page">{notFound.title}</h1>
            <p className="lead">{notFound.body}</p>
            <ul className="border-t border-line">
              {nav.map((item) => (
                <li key={item.path} className="border-b border-line">
                  <SiteLink href={item.path} className="contact-row"><span>{item.path}</span><span>{item.title}</span></SiteLink>
                </li>
              ))}
            </ul>
          </div>
          <StackDrawing missing={2} />
        </div>
      </main>
      <Footer />
    </RootDocument>
  );
}
