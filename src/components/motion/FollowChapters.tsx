"use client";

import { useEffect } from "react";

/** Tells the stack on /sys/me which chapter is being read: `--at` is the number of the layer on top. */
export function FollowChapters() {
  useEffect(() => {
    const journey = document.querySelector<HTMLElement>(".journey");
    if (!journey) return;
    const chapters = [...journey.querySelectorAll<HTMLElement>(".chapter")];
    const links = [...journey.querySelectorAll<HTMLElement>(".journey-map a")];
    // The chapter that crosses a line a little below the middle of the window is the one being read.
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const at = chapters.indexOf(entry.target as HTMLElement);
        journey.style.setProperty("--at", String(at));
        links.forEach((link, i) => (i === at ? link.setAttribute("aria-current", "step") : link.removeAttribute("aria-current")));
      }
    }, { rootMargin: "-58% 0px -42% 0px" });
    chapters.forEach((chapter) => observer.observe(chapter));
    return () => observer.disconnect();
  }, []);

  return null;
}
