"use client";

import { useState } from "react";

const COPY = ["M11 9h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-8a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2z", "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"];
const DONE = ["M20 6 9 17l-5-5"];

/** Commands to run, and the usual two squares that copy them all. For a moment after that they are a tick. */
export function CommandBlock({ commands, copy, copied }: { commands: string[]; copy: string; copied: string }) {
  const [done, setDone] = useState(false);
  return (
    <div className="command-block">
      <pre dir="ltr" tabIndex={0}>
        {commands.map((command) => {
          const [program, ...rest] = command.split(" ");
          return <code key={command}><b>{program}</b> {rest.join(" ")}</code>;
        })}
      </pre>
      <button
        type="button"
        aria-label={copy}
        title={copy}
        onClick={async () => {
          await navigator.clipboard.writeText(commands.join("\n"));
          setDone(true);
          setTimeout(() => setDone(false), 2000);
        }}
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={done ? 2.4 : 1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {(done ? DONE : COPY).map((d) => <path key={d} d={d} />)}
        </svg>
      </button>
      <span className="sr-only" aria-live="polite">{done ? copied : ""}</span>
    </div>
  );
}
