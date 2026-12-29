"use client";

import { useState } from "react";

/** Commands to run, with one word to copy them all. */
export function CommandBlock({ commands, copy, copied }: { commands: string[]; copy: string; copied: string }) {
  const [done, setDone] = useState(false);
  return (
    <div className="command-block">
      <pre dir="ltr" tabIndex={0}>{commands.map((command) => <code key={command}>{command}</code>)}</pre>
      <button
        type="button"
        onClick={async () => {
          await navigator.clipboard.writeText(commands.join("\n"));
          setDone(true);
          setTimeout(() => setDone(false), 2000);
        }}
      >
        <span aria-live="polite">{done ? copied : copy}</span>
      </button>
    </div>
  );
}
