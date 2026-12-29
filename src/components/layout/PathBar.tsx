// Shows the current URL as a path, e.g. sysp0.com/sys/me, typed out like a shell. The last segment is orange.
export function PathBar({ path }: { path: string }) {
  const segments = path.split("/").filter(Boolean);
  const last = segments.pop();
  const before = ["sysp0.com", ...segments].join("/");
  const chars = before.length + 1 + (last?.length ?? 0);
  return (
    <p dir="ltr" className="sysp0-path">
      <bdi className="typed" style={{ "--chars": chars } as React.CSSProperties}>
        {before}<span>/{last}</span>
      </bdi>
      <span className="caret" aria-hidden="true">_</span>
    </p>
  );
}
